// @vitest-environment jsdom
// Precios de Synentor Facturación que vienen del Panel del programa (gerencia, 20/12/2026): la mezcla valida la tarifa
// pública, el Worker cae a la última buena o a la construcción y el navegador solo repinta cifras válidas.
import { describe, expect, it, vi } from 'vitest';
import { mezclaTarifaPublica, preciosBase, sumaPack, cifras } from '../src/lib/precios/facturacion';
import { atiendePreciosFacturacion, ORIGEN_TARIFA } from '../worker/tarifaFacturacion';
import { pintaPrecios, arrancaFacturacion } from '../src/scripts/facturacion';
import { TARIFA } from '../src/lib/precios/tarifa';
import type { Env } from '../worker/index';

const tarifa = (extra: Record<string, unknown> = {}, conceptos: unknown[] = []) => ({
  formato: 'tarifa/1',
  actualizada: '2026-12-20T12:00:00Z',
  moneda: 'EUR',
  impuestos: false,
  mesesAnual: 10,
  conceptos: [{ clave: 'autonomo', tipo: 'plan', orden: 1, precio_mensual: 24 }, ...conceptos],
  ...extra,
});

describe('mezclaTarifaPublica', () => {
  it('cambia los precios que trae y deja los demás como en la construcción', () => {
    const r = mezclaTarifaPublica(preciosBase(), tarifa({}, [
      { clave: 'pack_gestion', tipo: 'pack', orden: 2, precio_mensual: 70 },
      { clave: 'inventario', tipo: 'modulo', orden: 3, precio_mensual: 16, disponible: true },
      { clave: 'informes_avanzados', tipo: 'modulo', orden: 4, precio_mensual: 9, disponible: true },
      { clave: 'dominio_ad', tipo: 'extra', orden: 5, precio_mensual: 5 },
    ]));
    expect(r).not.toBeNull();
    expect(r!.precios.planes.autonomo).toBe(24);
    expect(r!.precios.planes.pyme).toBe(TARIFA.facturacion.planes.pyme.cuota);
    expect(r!.precios.packs.gestion).toBe(70);
    expect(r!.precios.modulos.inventario).toBe(16);
    expect(r!.precios.preparacion.informesAvanzados).toBe(false);
    expect(r!.actualizada).toBe('2026-12-20T12:00:00Z');
  });

  it.each([
    ['otro formato', { formato: 'tarifa/2' }],
    ['con impuestos', { impuestos: true }],
    ['otra moneda', { moneda: 'USD' }],
    ['sin conceptos', { conceptos: 'x' }],
  ])('rechaza una respuesta %s', (_n, extra) => {
    expect(mezclaTarifaPublica(preciosBase(), tarifa(extra))).toBeNull();
  });

  it('rechaza una tarifa sin ningún plan y salta los precios raros', () => {
    expect(mezclaTarifaPublica(preciosBase(), { ...tarifa(), conceptos: [{ clave: 'voz', tipo: 'modulo', precio_mensual: 9 }] })).toBeNull();
    const r = mezclaTarifaPublica(preciosBase(), tarifa({}, [
      { clave: 'voz', tipo: 'modulo', precio_mensual: -3 },
      { clave: 'escaner_ia', tipo: 'modulo', precio_mensual: '15' },
      { clave: 'contabilidad', tipo: 'modulo', precio_mensual: 1e9 },
    ]));
    expect(r!.precios.modulos.voz).toBe(TARIFA.facturacion.modulos.voz.cuota);
    expect(r!.precios.modulos.escaner).toBe(TARIFA.facturacion.modulos.escaner.cuota);
    expect(r!.precios.modulos.contabilidad).toBe(TARIFA.facturacion.modulos.contabilidad.cuota);
  });

  it('no cambia la base que recibe', () => {
    const base = preciosBase();
    mezclaTarifaPublica(base, tarifa());
    expect(base.planes.autonomo).toBe(TARIFA.facturacion.planes.autonomo.cuota);
  });
});

describe('Pack Gestión (gerencia, 20/12): cuesta menos que sus módulos por separado', () => {
  it('en la construcción', () => {
    const p = preciosBase();
    expect(p.packs.gestion).toBe(69);
    expect(p.packs.gestion).toBeLessThan(sumaPack(p, 'gestion'));
    expect(p.packs.ia).toBeLessThan(sumaPack(p, 'ia'));
    expect(p.packs.todo).toBeLessThan(sumaPack(p, 'todo'));
  });
});

function d1(fila: { json: string } | null) {
  const run = vi.fn(async () => ({}));
  const bind = vi.fn(() => ({ run }));
  const first = vi.fn(async () => fila);
  return { db: { prepare: vi.fn(() => ({ first, bind })) } as unknown as D1Database, run };
}

function entorno(db?: D1Database): Env {
  return { ASSETS: { fetch: vi.fn() } as unknown as Fetcher, PUBLIC_TURNSTILE_SITEKEY: '', CONSENTIMIENTOS: db } as Env;
}

const peticion = (metodo = 'GET') => new Request('https://synentor.com/api/facturacion/precios', { method: metodo });

describe('Worker /api/facturacion/precios', () => {
  it('con el programa respondiendo: sus precios, guarda la última buena y 5 min de caché', async () => {
    const { db, run } = d1(null);
    const pide = vi.fn(async () => Response.json(tarifa())) as unknown as typeof fetch;
    const r = await atiendePreciosFacturacion(peticion(), entorno(db), undefined, pide, undefined);
    expect(pide).toHaveBeenCalledWith(ORIGEN_TARIFA, expect.anything());
    expect(r.headers.get('X-Synentor-Tarifa')).toBe('programa');
    expect(r.headers.get('Cache-Control')).toBe('public, max-age=300');
    const cuerpo = (await r.json()) as { precios: { planes: { autonomo: number } } };
    expect(cuerpo.precios.planes.autonomo).toBe(24);
    expect(run).toHaveBeenCalledOnce();
  });

  it('con el programa caído: la última buena', async () => {
    const guardada = { formato: 'precios-facturacion/1', actualizada: 'x', precios: { ...preciosBase(), planes: { autonomo: 23, pyme: 35, empresa: 49 } } };
    const { db } = d1({ json: JSON.stringify(guardada) });
    const pide = vi.fn(async () => { throw new Error('caído'); }) as unknown as typeof fetch;
    const r = await atiendePreciosFacturacion(peticion(), entorno(db), undefined, pide, undefined);
    expect(r.status).toBe(200);
    expect(r.headers.get('X-Synentor-Tarifa')).toBe('ultima-buena');
    expect(r.headers.get('Cache-Control')).toBe('public, max-age=60');
    expect(((await r.json()) as typeof guardada).precios.planes.autonomo).toBe(23);
  });

  it('con respuesta inválida y sin base: los precios de la construcción, nunca un error', async () => {
    const pide = vi.fn(async () => Response.json({ formato: 'otra' })) as unknown as typeof fetch;
    const r = await atiendePreciosFacturacion(peticion(), entorno(undefined), undefined, pide, undefined);
    expect(r.status).toBe(200);
    expect(r.headers.get('X-Synentor-Tarifa')).toBe('construccion');
    expect(((await r.json()) as { precios: unknown }).precios).toEqual(preciosBase());
  });

  it('con la copia de los últimos minutos no llama al programa', async () => {
    const copia = new Response('{}');
    const cache = { match: vi.fn(async () => copia), put: vi.fn() } as unknown as Cache;
    const pide = vi.fn() as unknown as typeof fetch;
    const r = await atiendePreciosFacturacion(peticion(), entorno(undefined), undefined, pide, cache);
    expect(r).toBe(copia);
    expect(pide).not.toHaveBeenCalled();
  });

  it('solo GET y HEAD', async () => {
    const r = await atiendePreciosFacturacion(peticion('POST'), entorno(undefined), undefined, vi.fn() as unknown as typeof fetch, undefined);
    expect(r.status).toBe(405);
  });
});

describe('Navegador: repinta las cifras', () => {
  const html = () => {
    document.body.innerHTML = `<section id="tarifa" data-idioma="es">
      <span data-fact="plan.autonomo">22 €</span><span data-fact="n.mesesAnual">10</span>
      <span data-fact="desconocida">x</span><span data-fact-preparacion="informesAvanzados">En preparación</span></section>`;
    return document.getElementById('tarifa')!;
  };

  it('pone los precios nuevos y quita «En preparación» si el módulo ya está', () => {
    const raiz = html();
    const p = preciosBase();
    p.planes.autonomo = 24;
    p.preparacion.informesAvanzados = false;
    pintaPrecios(raiz, 'es', { formato: 'precios-facturacion/1', actualizada: null, precios: p });
    expect(raiz.querySelector('[data-fact="plan.autonomo"]')!.textContent).toMatch(/24/);
    expect(raiz.querySelector('[data-fact="n.mesesAnual"]')!.textContent).toBe('10');
    expect(raiz.querySelector('[data-fact="desconocida"]')!.textContent).toBe('x');
    expect((raiz.querySelector('[data-fact-preparacion]') as HTMLElement).hidden).toBe(true);
  });

  it('si el Worker falla o contesta otra cosa, la página se queda como se construyó', async () => {
    const raiz = html();
    expect(await arrancaFacturacion(document, vi.fn(async () => new Response('', { status: 500 })) as unknown as typeof fetch)).toBe(false);
    expect(await arrancaFacturacion(document, vi.fn(async () => Response.json({ formato: 'x' })) as unknown as typeof fetch)).toBe(false);
    expect(raiz.querySelector('[data-fact="plan.autonomo"]')!.textContent).toBe('22 €');
  });

  it('cifras() cubre todas las cifras que pinta la página', () => {
    const c = cifras(preciosBase());
    expect(c['pack.gestion']).toBe(69);
    expect(c['pack.gestion.anual']).toBe(690);
  });
});
