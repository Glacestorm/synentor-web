// /api/kyc/*: el buzón cifrado del KYC a distancia (docs/BUZON-KYC.md). Un cliente de una empresa que usa Synentor contesta su
// cuestionario en /ca/kyc/ o /es/kyc/; el navegador lo cifra y aquí solo se guardan los trozos cifrados hasta que la instalación
// de Synentor de esa empresa los recoge y los borra. La web no puede leerlos: no tiene la llave.
//
// Apagado sin la base BUZON o sin el secreto BUZON_INSTALACIONES (JSON {instalación: sha256 de su clave}): todo da 503.
//
// Lado de la instalación (Authorization: Bearer <instalación>.<clave>), /api/kyc/instalacion/enlaces/<sha256 del testigo>:
//   PUT crea · GET estado · GET …/trozos/<n> · DELETE borra. Cada instalación solo ve lo suyo.
// Lado del cliente, con el testigo del enlace y el código que recibió por otro camino, siempre en el CUERPO (las direcciones y
// las cabeceras pueden quedar en los registros de Cloudflare): POST abre · trozo/<n> · cierra.
// Los registros no llevan ni el testigo, ni el código, ni la huella del enlace, ni la IP.
import type { Env } from './index';
import { demasiadas, dentroDelLimite } from './limite';
import { origenPermitido } from '../src/lib/eventos';
import { huella, MAX_TROZOS, TROZO } from '../src/lib/buzon/sobre';

const HUELLA = /^[0-9a-f]{64}$/;
const LLAVE = /^[A-Za-z0-9_-]{87}$/;
const CODIGO = /^[2-9A-HJ-NP-Z]{8}$/;
const RUTA_INSTALACION = /^\/api\/kyc\/instalacion\/enlaces\/([0-9a-f]{64})(?:\/trozos\/(\d{1,2}))?$/;
const RUTA_TROZO = /^\/api\/kyc\/trozo\/(\d{1,2})$/;
const MAX_FORMULARIO = 400 * 1024;
const MAX_DIAS = 61;
/** Un sobre enviado que nadie recoge (la instalación, sin conexión) se guarda estos días más después de caducar el enlace. */
export const DIAS_SIN_RECOGER = 15;
const CLAVES = 64 + 8; // delante de cada trozo: el testigo y el código
const ETIQUETA = 16; // lo que añade AES-GCM

const json = (cuerpo: unknown, status = 200) => Response.json(cuerpo, { status, headers: { 'Cache-Control': 'no-store' } });
const error = (status: number, motivo: string) => json({ ok: false, error: motivo }, status);

/** El cuerpo, si no pasa del máximo; null si pasa. */
async function lee(request: Request, maximo: number): Promise<Uint8Array | null> {
  if (Number(request.headers.get('Content-Length') ?? '0') > maximo) return null;
  const u = new Uint8Array(await request.arrayBuffer());
  return u.length > maximo ? null : u;
}
function objeto(u: Uint8Array): Record<string, unknown> | null {
  try {
    const d: unknown = JSON.parse(new TextDecoder().decode(u));
    return d && typeof d === 'object' && !Array.isArray(d) ? (d as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Qué instalación llama, o null. Se comparan huellas enteras, sin parar en la primera letra distinta. */
async function instalacionDe(request: Request, secreto: string): Promise<string | null> {
  const m = /^Bearer ([a-z0-9-]{3,40})\.([A-Za-z0-9_-]{32,200})$/.exec(request.headers.get('Authorization') ?? '');
  const lista = objeto(new TextEncoder().encode(secreto));
  if (!m || !lista) return null;
  const buena = Object.hasOwn(lista, m[1]!) ? lista[m[1]!] : null;
  const suya = await huella(m[2]!);
  if (typeof buena !== 'string' || !HUELLA.test(buena)) return null;
  let distinto = 0;
  for (let i = 0; i < 64; i++) distinto |= buena.charCodeAt(i) ^ suya.charCodeAt(i);
  return distinto === 0 ? m[1]! : null;
}

export async function atiendeBuzon(request: Request, env: Env, url: URL, ahora = new Date()): Promise<Response> {
  if (!env.BUZON || !env.BUZON_INSTALACIONES) return error(503, 'apagado');
  try {
    return url.pathname.startsWith('/api/kyc/instalacion/')
      ? await instalacion(request, env, env.BUZON, env.BUZON_INSTALACIONES, url, ahora.toISOString())
      : await cliente(request, env, env.BUZON, url, ahora.toISOString());
  } catch {
    console.error('buzon: la base no ha contestado');
    return error(502, 'base');
  }
}

// ── El lado de la instalación ─────────────────────────────────────────────────────────────────────────────────────────
interface Fila { estado: string; caduca_el: string; abierto: number; efimera: string | null; trozos: number }

async function instalacion(request: Request, env: Env, base: D1Database, secreto: string, url: URL, ahora: string): Promise<Response> {
  const quien = await instalacionDe(request, secreto);
  // El límite solo cuenta los fallos: la instalación baja un sobre en muchas peticiones seguidas.
  if (!quien) return (await dentroDelLimite(request, env, 'kyc')) ? error(401, 'clave') : demasiadas();
  const m = RUTA_INSTALACION.exec(url.pathname);
  if (!m) return error(404, 'ruta');
  const id = m[1]!;

  if (m[2] === undefined && request.method === 'PUT') {
    const u = await lee(request, MAX_FORMULARIO);
    const d = u && objeto(u);
    const caduca = d && typeof d.caduca_el === 'string' ? new Date(d.caduca_el) : null;
    const falta = caduca ? caduca.getTime() - Date.parse(ahora) : NaN;
    if (
      !d || typeof d.codigo !== 'string' || !HUELLA.test(d.codigo) || !Number.isInteger(d.intentos) || Number(d.intentos) < 3 || Number(d.intentos) > 10 ||
      !(falta > 0 && falta <= MAX_DIAS * 86_400_000) || (d.idioma !== 'ca' && d.idioma !== 'es') || typeof d.empresa !== 'string' || !d.empresa.trim() ||
      d.empresa.length > 200 || typeof d.llave_publica !== 'string' || !LLAVE.test(d.llave_publica) || !d.formulario ||
      !Array.isArray((d.formulario as { secciones?: unknown }).secciones)
    ) return error(400, 'datos');
    const r = await base
      .prepare(
        'INSERT INTO enlaces (id, instalacion, codigo, intentos, caduca_el, idioma, empresa, formulario, llave_publica) ' +
          'VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9) ON CONFLICT (id) DO NOTHING',
      )
      .bind(id, quien, d.codigo, d.intentos, caduca!.toISOString(), d.idioma, d.empresa.trim(), JSON.stringify(d.formulario), d.llave_publica)
      .run();
    return r.meta.changes === 1 ? json({ ok: true }) : error(409, 'existe');
  }

  if (m[2] === undefined && request.method === 'DELETE') {
    await base.batch([
      base.prepare('DELETE FROM trozos WHERE enlace IN (SELECT id FROM enlaces WHERE id = ?1 AND instalacion = ?2)').bind(id, quien),
      base.prepare('DELETE FROM enlaces WHERE id = ?1 AND instalacion = ?2').bind(id, quien),
    ]);
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  }

  if (request.method !== 'GET') return error(405, 'metodo');
  const f = await base.prepare('SELECT estado, caduca_el, abierto, efimera, trozos FROM enlaces WHERE id = ?1 AND instalacion = ?2').bind(id, quien).first<Fila>();
  if (!f) return error(404, 'enlace');
  if (m[2] === undefined) {
    return json({ estado: f.estado === 'abierto' && f.caduca_el <= ahora ? 'caducado' : f.estado, abierto: f.abierto === 1, efimera: f.efimera, trozos: f.trozos });
  }
  if (f.estado !== 'enviado') return error(404, 'enlace');
  const t = await base.prepare('SELECT datos FROM trozos WHERE enlace = ?1 AND n = ?2').bind(id, Number(m[2])).first<{ datos: ArrayLike<number> }>();
  if (!t) return error(404, 'trozo');
  // D1 da los BLOB como una lista de números.
  return new Response(Uint8Array.from(t.datos), { headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store' } });
}

// ── El lado del cliente ───────────────────────────────────────────────────────────────────────────────────────────────
interface Abierto { id: string; estado: string; formulario: string; empresa: string; idioma: string; llave_publica: string; caduca_el: string }

/**
 * El enlace, si el testigo y el código valen. Un código equivocado gasta un intento en la misma orden que lo compara (así no
 * sirve probar muchos a la vez), y al último el enlace queda bloqueado. Por qué no vale no se dice nunca.
 */
async function comprueba(base: D1Database, testigo: unknown, codigo: unknown, ahora: string): Promise<Abierto | null> {
  if (typeof testigo !== 'string' || !HUELLA.test(testigo) || typeof codigo !== 'string' || !CODIGO.test(codigo)) return null;
  const [id, suCodigo] = [await huella(testigo), await huella(`${testigo}:${codigo}`)];
  await base
    .prepare(
      "UPDATE enlaces SET fallos = fallos + 1, estado = CASE WHEN fallos + 1 >= intentos THEN 'bloqueado' ELSE estado END " +
        "WHERE id = ?1 AND codigo <> ?2 AND estado = 'abierto'",
    )
    .bind(id, suCodigo)
    .run();
  return base
    .prepare(
      'SELECT id, estado, formulario, empresa, idioma, llave_publica, caduca_el FROM enlaces ' +
        "WHERE id = ?1 AND codigo = ?2 AND (estado = 'enviado' OR (estado = 'abierto' AND caduca_el > ?3))",
    )
    .bind(id, suCodigo, ahora)
    .first<Abierto>();
}

async function cliente(request: Request, env: Env, base: D1Database, url: URL, ahora: string): Promise<Response> {
  if (request.method !== 'POST') return error(405, 'metodo');
  if (!origenPermitido(request.headers.get('Origin'), request.headers.get('Referer'))) return error(403, 'origen');
  const abre = url.pathname === '/api/kyc/abre';
  if (!(await dentroDelLimite(request, env, abre ? 'kyc-abre' : 'kyc'))) return demasiadas();

  const trozo = RUTA_TROZO.exec(url.pathname);
  if (trozo) {
    const n = Number(trozo[1]);
    const u = await lee(request, CLAVES + TROZO + ETIQUETA);
    if (!u || n >= MAX_TROZOS || u.length <= CLAVES + ETIQUETA) return error(400, 'datos');
    const claves = new TextDecoder().decode(u.subarray(0, CLAVES));
    const e = await comprueba(base, claves.slice(0, 64), claves.slice(64), ahora);
    if (!e) return error(403, 'codigo');
    const r = await base
      .prepare(
        "INSERT INTO trozos (enlace, n, datos) SELECT id, ?2, ?3 FROM enlaces WHERE id = ?1 AND estado = 'abierto' " +
          'ON CONFLICT (enlace, n) DO UPDATE SET datos = excluded.datos',
      )
      .bind(e.id, n, u.slice(CLAVES).buffer)
      .run();
    return r.meta.changes === 1 ? json({ ok: true }) : error(409, 'enviado');
  }

  if (!abre && url.pathname !== '/api/kyc/cierra') return error(404, 'ruta');
  const u = await lee(request, 2048);
  const d = u && objeto(u);
  if (!d) return error(400, 'datos');
  const e = await comprueba(base, d.testigo, d.codigo, ahora);
  if (!e) return error(403, 'codigo');
  if (e.estado === 'enviado') return error(409, 'enviado');

  if (abre) {
    await base.prepare('UPDATE enlaces SET abierto = 1 WHERE id = ?1').bind(e.id).run();
    return json({ ok: true, enlace: e.id, empresa: e.empresa, idioma: e.idioma, llave_publica: e.llave_publica, caduca_el: e.caduca_el, formulario: JSON.parse(e.formulario) });
  }

  const total = d.total;
  if (typeof d.efimera !== 'string' || !LLAVE.test(d.efimera) || typeof total !== 'number' || !Number.isInteger(total) || total < 1 || total > MAX_TROZOS) {
    return error(400, 'datos');
  }
  // Solo queda «enviado» si están todos los trozos: se comprueba en la misma orden que lo apunta.
  const r = await base
    .prepare(
      "UPDATE enlaces SET estado = 'enviado', efimera = ?2, trozos = ?3 WHERE id = ?1 AND estado = 'abierto' " +
        'AND (SELECT count(*) FROM trozos WHERE enlace = ?1 AND n < ?3) = ?3',
    )
    .bind(e.id, d.efimera, total)
    .run();
  if (r.meta.changes !== 1) return error(409, 'faltan_trozos');
  await base.prepare('DELETE FROM trozos WHERE enlace = ?1 AND n >= ?2').bind(e.id, total).run();
  return json({ ok: true });
}

/** Cada día: fuera lo caducado. Un sobre enviado y sin recoger espera unos días más. */
export async function borraCaducados(env: Env, ahora: Date): Promise<void> {
  if (!env.BUZON) return;
  const limite = new Date(ahora.getTime() - DIAS_SIN_RECOGER * 86_400_000).toISOString();
  const caducos = "SELECT id FROM enlaces WHERE (estado <> 'enviado' AND caduca_el <= ?1) OR caduca_el <= ?2";
  await env.BUZON.batch([
    env.BUZON.prepare(`DELETE FROM trozos WHERE enlace IN (${caducos})`).bind(ahora.toISOString(), limite),
    env.BUZON.prepare(`DELETE FROM enlaces WHERE id IN (${caducos})`).bind(ahora.toISOString(), limite),
  ]);
}
