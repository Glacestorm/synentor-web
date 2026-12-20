// GET /api/facturacion/precios: los precios de Synentor Facturación que el navegador pinta sobre los de la construcción
// (gerencia, 20/12/2026: lo que cambie en su Panel sale solo en la web). Orden:
//   1. la copia de los últimos minutos (caché de Cloudflare, `FRESCA_SEGUNDOS`);
//   2. la tarifa pública del programa, validada (src/lib/precios/facturacion.ts), que se guarda como «última buena» (D1);
//   3. si el programa no responde o responde mal, la última buena;
//   4. si nunca hubo una, la de la construcción (TARIFA.facturacion).
// Nunca un error ni un hueco: siempre hay precios. Solo lectura y solo precios públicos.
import { mezclaTarifaPublica, preciosBase, type PreciosFact, type RespuestaPrecios } from '../src/lib/precios/facturacion';
import type { Env } from './index';

export const ORIGEN_TARIFA = 'https://facturacio.synentor.com/api/tarifa-publica';
export const FRESCA_SEGUNDOS = 300;
const ESPERA_MS = 4000;
const CLAVE_CACHE = 'https://synentor.com/__cache/facturacion-precios/1';

type Origen = 'programa' | 'ultima-buena' | 'construccion';

function responde(cuerpo: RespuestaPrecios, origen: Origen, segundos: number): Response {
  return Response.json(cuerpo, {
    headers: {
      'Cache-Control': `public, max-age=${segundos}`,
      'X-Synentor-Tarifa': origen,
    },
  });
}

async function leeUltimaBuena(env: Env): Promise<RespuestaPrecios | null> {
  try {
    const fila = await env.CONSENTIMIENTOS?.prepare('SELECT json FROM tarifa_facturacion WHERE id = 1').first<{ json: string }>();
    if (!fila) return null;
    const r = JSON.parse(fila.json) as RespuestaPrecios;
    return r?.formato === 'precios-facturacion/1' ? r : null;
  } catch {
    return null;
  }
}

async function guardaUltimaBuena(env: Env, r: RespuestaPrecios, ahora: Date): Promise<void> {
  try {
    await env.CONSENTIMIENTOS?.prepare(
      'INSERT INTO tarifa_facturacion (id, json, leida) VALUES (1, ?1, ?2) ON CONFLICT (id) DO UPDATE SET json = ?1, leida = ?2',
    )
      .bind(JSON.stringify(r), ahora.toISOString())
      .run();
  } catch {
    // Sin la base (vistas previas) no se guarda: la próxima vez se vuelve a pedir.
  }
}

/** Pide la tarifa al programa y la valida. `null` si no responde a tiempo o si la respuesta no vale. */
export async function pideAlPrograma(pide: typeof fetch, base: PreciosFact): Promise<RespuestaPrecios | null> {
  try {
    const r = await pide(ORIGEN_TARIFA, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(ESPERA_MS) });
    if (!r.ok) return null;
    const mezcla = mezclaTarifaPublica(base, await r.json());
    return mezcla ? { formato: 'precios-facturacion/1', ...mezcla } : null;
  } catch {
    return null;
  }
}

export async function atiendePreciosFacturacion(
  request: Request,
  env: Env,
  ctx: { waitUntil(p: Promise<unknown>): void } | undefined,
  pide: typeof fetch = fetch,
  cache: Cache | undefined = (globalThis as { caches?: { default?: Cache } }).caches?.default,
  ahora: Date = new Date(),
): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const guardada = await cache?.match(CLAVE_CACHE);
  if (guardada) return guardada;

  const base = preciosBase();
  let origen: Origen = 'programa';
  let cuerpo = await pideAlPrograma(pide, base);
  if (cuerpo) {
    const guardar = guardaUltimaBuena(env, cuerpo, ahora);
    if (ctx) ctx.waitUntil(guardar);
    else await guardar;
  } else {
    cuerpo = await leeUltimaBuena(env);
    origen = cuerpo ? 'ultima-buena' : 'construccion';
    cuerpo ??= { formato: 'precios-facturacion/1', actualizada: null, precios: base };
  }
  // Con el programa caído se vuelve a probar al minuto, no a los cinco.
  const respuesta = responde(cuerpo, origen, origen === 'programa' ? FRESCA_SEGUNDOS : 60);
  if (cache) {
    const poner = cache.put(CLAVE_CACHE, respuesta.clone());
    if (ctx) ctx.waitUntil(poner);
    else await poner.catch(() => undefined);
  }
  return respuesta;
}
