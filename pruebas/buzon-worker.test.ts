// El buzón cifrado del KYC a distancia en el Worker (worker/buzon.ts; docs/BUZON-KYC.md). Sensible: por aquí pasan documentos
// de identidad cifrados. El SQL se ejecuta de verdad (SQLite de Node). Testigos, claves y datos de mentira.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import worker, { type Env } from '../worker/index';
import { borraCaducados, DIAS_SIN_RECOGER } from '../worker/buzon';
import { abre, cierra, creaLlaves, huella, MAX_TROZOS, TROZO } from '../src/lib/buzon/sobre';
import { baseD1 } from './d1Falsa';

const WEB = 'https://synentor.com';
const TESTIGO = 'ab'.repeat(32);
const CODIGO = 'ABCD2345';
const CLAVE = 'c'.repeat(40);
const FORMULARIO = { plantilla: 'kyc_pf', version: 1, secciones: [{ id: 'f1', campos: [] }] };
const dentroDe = (dias: number) => new Date(Date.now() + dias * 86_400_000).toISOString();

let d1: ReturnType<typeof baseD1>;
let env: Env;
let id: string;
let llaves: Awaited<ReturnType<typeof creaLlaves>>;
const registro: string[] = [];

beforeEach(async () => {
  d1 = baseD1('migraciones-buzon/0001_buzon.sql');
  env = {
    ASSETS: { fetch: vi.fn() } as unknown as Fetcher, PUBLIC_TURNSTILE_SITEKEY: '', BUZON: d1.base,
    BUZON_INSTALACIONES: JSON.stringify({ 'inst-1': await huella(CLAVE), 'inst-2': await huella('d'.repeat(40)), 'inst-mala': 'no es una huella' }),
  };
  id = await huella(TESTIGO);
  llaves = await creaLlaves();
  registro.length = 0;
  for (const k of ['log', 'error', 'warn'] as const) vi.spyOn(console, k).mockImplementation((...a) => { registro.push(a.map(String).join(' ')); });
});
afterEach(() => vi.restoreAllMocks());

const llama = async (metodo: string, ruta: string, cabeceras: Record<string, string>, cuerpo?: BodyInit) => {
  const r = await worker.fetch(new Request(`${WEB}/api/kyc/${ruta}`, { method: metodo, headers: { 'CF-Connecting-IP': '203.0.113.9', ...cabeceras }, body: cuerpo }) as Parameters<typeof worker.fetch>[0], env);
  return r;
};
const inst = (metodo: string, ruta: string, cuerpo?: unknown, clave = `inst-1.${CLAVE}`) =>
  llama(metodo, `instalacion/enlaces/${ruta}`, { Authorization: `Bearer ${clave}` }, cuerpo === undefined ? undefined : JSON.stringify(cuerpo));
const ficha = async (p: Record<string, unknown> = {}) => ({
  codigo: await huella(`${TESTIGO}:${CODIGO}`), intentos: 3, caduca_el: dentroDe(10), idioma: 'ca', empresa: 'Empresa de prueba',
  formulario: FORMULARIO, llave_publica: llaves.publica, ...p,
});
const cli = (ruta: string, cuerpo: unknown, origen: Record<string, string> = { Origin: WEB }) => llama('POST', ruta, origen, JSON.stringify(cuerpo));
const entra = (p: Record<string, unknown> = {}) => cli('abre', { testigo: TESTIGO, codigo: CODIGO, ...p });
const sube = (n: number | string, datos: Uint8Array, claves = TESTIGO + CODIGO, origen: Record<string, string> = { Origin: WEB }) =>
  llama('POST', `trozo/${n}`, origen, new Blob([claves, datos as unknown as ArrayBuffer]));
const cierraEnvio = (p: Record<string, unknown> = {}) => cli('cierra', { testigo: TESTIGO, codigo: CODIGO, efimera: llaves.publica, total: 1, ...p });
const estado = async () => (await inst('GET', id)).json();
const DATOS = new Uint8Array(40).fill(7);

describe('apagado', () => {
  it('sin la base o sin las claves de las instalaciones, todo da 503', async () => {
    for (const falta of ['BUZON', 'BUZON_INSTALACIONES'] as const) {
      const guardado = env[falta];
      delete env[falta];
      for (const r of [await inst('PUT', id, await ficha()), await inst('GET', id), await entra(), await sube(0, DATOS), await cierraEnvio()]) {
        expect(r.status).toBe(503);
        expect(await r.json()).toEqual({ ok: false, error: 'apagado' });
      }
      Object.assign(env, { [falta]: guardado });
    }
    delete env.BUZON;
    await borraCaducados(env, new Date());
  });
});

describe('el camino entero', () => {
  it('un sobre de verdad: se publica, se abre con el código, se sube, se recoge, se descifra y se borra', async () => {
    expect((await inst('PUT', id, await ficha())).status).toBe(200);
    expect(await estado()).toEqual({ estado: 'abierto', abierto: false, efimera: null, trozos: 0 });

    const a = await (await entra()).json() as Record<string, string>;
    expect(a).toMatchObject({ ok: true, enlace: id, empresa: 'Empresa de prueba', idioma: 'ca', llave_publica: llaves.publica, formulario: FORMULARIO });
    expect(await estado()).toMatchObject({ estado: 'abierto', abierto: true });

    const datos = new Uint8Array(TROZO + 500).map((_, i) => i % 250);
    const carta = { respuestas: { f1: { nombre: 'Persona Inventada' } }, ficheros: [{ nombre: 'dni.pdf', tipo: 'application/pdf', datos }] };
    const s = await cierra(a.llave_publica!, a.enlace!, carta);
    expect(s.trozos).toHaveLength(2);
    for (const [i, t] of s.trozos.entries()) expect((await sube(i, t)).status).toBe(200);
    expect((await cierraEnvio({ efimera: s.efimera, total: 2 })).status).toBe(200);

    expect(await estado()).toEqual({ estado: 'enviado', abierto: true, efimera: s.efimera, trozos: 2 });
    const trozos = [];
    for (const i of [0, 1]) trozos.push(new Uint8Array(await (await inst('GET', `${id}/trozos/${i}`)).arrayBuffer()));
    expect(await abre(llaves, id, { efimera: s.efimera, trozos })).toEqual(carta);

    const guardado = JSON.stringify(d1.filas('SELECT * FROM enlaces'));
    expect(guardado).not.toContain(TESTIGO);
    expect(guardado).not.toContain(CODIGO);
    expect(guardado).not.toContain('Inventada');
    expect((await inst('DELETE', id)).status).toBe(204);
    expect(d1.filas('SELECT id FROM enlaces UNION ALL SELECT enlace FROM trozos')).toEqual([]);
    expect((await inst('GET', id)).status).toBe(404);
    expect(registro).toEqual([]);
  });
});

describe('la instalación', () => {
  it('sin su clave no entra: ni otra clave, ni un trozo, ni una instalación que no está o está mal puesta', async () => {
    await inst('PUT', id, await ficha());
    for (const c of ['', 'inst-1', `inst-1.${CLAVE.slice(1)}`, `inst-1.${CLAVE}x`, `inst-9.${CLAVE}`, `inst-mala.${CLAVE}`, `constructor.${CLAVE}`, `inst-2.${CLAVE}`]) {
      expect((await inst('GET', id, undefined, c)).status, c).toBe(401);
    }
    env.BUZON_INSTALACIONES = 'esto no es json';
    expect((await inst('GET', id)).status).toBe(401);
  });

  it('solo ve y borra lo suyo', async () => {
    await inst('PUT', id, await ficha());
    await sube(0, DATOS);
    await cierraEnvio();
    const otra = `inst-2.${'d'.repeat(40)}`;
    expect((await inst('GET', id, undefined, otra)).status).toBe(404);
    expect((await inst('GET', `${id}/trozos/0`, undefined, otra)).status).toBe(404);
    await inst('DELETE', id, undefined, otra);
    expect(await estado()).toMatchObject({ estado: 'enviado' });
    expect((await inst('GET', `${id}/trozos/0`)).status).toBe(200);
    expect((await inst('PUT', id, await ficha({ empresa: 'Otra' }), otra)).status).toBe(409);
    expect(d1.filas('SELECT empresa, instalacion FROM enlaces')).toEqual([{ empresa: 'Empresa de prueba', instalacion: 'inst-1' }]);
  });

  it('una ficha mal hecha no entra', async () => {
    const malas = [
      { codigo: 'x' }, { codigo: 5 }, { intentos: 2 }, { intentos: 11 }, { intentos: '5' }, { caduca_el: dentroDe(-1) }, { caduca_el: dentroDe(62) },
      { caduca_el: 'mañana' }, { caduca_el: 5 }, { idioma: 'en' }, { empresa: ' ' }, { empresa: 'x'.repeat(201) }, { empresa: 1 }, { llave_publica: 'x' },
      { llave_publica: 1 }, { formulario: null }, { formulario: {} }, { formulario: { secciones: 'x' } },
    ];
    for (const p of malas) expect((await inst('PUT', id, await ficha(p))).status, JSON.stringify(p)).toBe(400);
    expect((await inst('PUT', id, [])).status).toBe(400);
    expect((await inst('PUT', id, await ficha({ formulario: { secciones: ['x'.repeat(500_000)] } }))).status).toBe(400);
    expect(d1.filas('SELECT id FROM enlaces')).toEqual([]);
  });

  it('otras rutas y otros métodos', async () => {
    expect((await inst('GET', 'x')).status).toBe(404);
    expect((await inst('POST', id, {})).status).toBe(405);
    await inst('PUT', id, await ficha());
    await sube(0, DATOS);
    expect((await inst('GET', `${id}/trozos/0`)).status, 'sin cerrar, un trozo no se da').toBe(404);
    await cierraEnvio();
    expect((await inst('GET', `${id}/trozos/7`)).status).toBe(404);
  });

  it('solo se limita a quien falla la clave: bajar un sobre son muchas peticiones', async () => {
    const limit = vi.fn(async () => ({ success: false }));
    env.LIMITE_API = { limit } as unknown as RateLimit;
    expect((await inst('PUT', id, await ficha())).status).toBe(200);
    expect(limit).not.toHaveBeenCalled();
    expect((await inst('GET', id, undefined, 'inst-1.mala')).status).toBe(429);
  });
});

describe('el cliente', () => {
  beforeEach(async () => { await inst('PUT', id, await ficha()); });

  it('solo desde la web y con POST', async () => {
    for (const o of [{}, { Origin: 'https://otra.example' }] as Record<string, string>[]) {
      expect((await cli('abre', { testigo: TESTIGO, codigo: CODIGO }, o)).status).toBe(403);
      expect((await sube(0, DATOS, undefined, o)).status).toBe(403);
    }
    expect((await llama('GET', 'abre', { Origin: WEB })).status).toBe(405);
    expect((await cli('otra', {})).status).toBe(404);
  });

  it('con el código mal o un enlace que no existe contesta lo mismo, sin decir cuál de los dos', async () => {
    const cuerpos = [];
    for (const p of [{ codigo: 'ZZZZ2345' }, { testigo: 'cd'.repeat(32) }, { codigo: '' }, { codigo: 5 }, { testigo: 5 }, { testigo: 'x' }]) {
      const r = await entra(p);
      cuerpos.push(`${r.status} ${await r.text()}`);
    }
    expect(new Set(cuerpos)).toEqual(new Set(['403 {"ok":false,"error":"codigo"}']));
  });

  it('a los intentos marcados se bloquea para siempre, también con el código bueno y para la instalación', async () => {
    for (let i = 0; i < 3; i++) await entra({ codigo: 'ZZZZ2345' });
    expect((await entra()).status).toBe(403);
    expect((await sube(0, DATOS)).status).toBe(403);
    expect(await estado()).toMatchObject({ estado: 'bloqueado', abierto: false });
  });

  it('probar códigos a la vez no da más intentos, y por la puerta de los trozos o del cierre también cuentan', async () => {
    await Promise.all([entra({ codigo: 'ZZZZ2345' }), sube(0, DATOS, `${TESTIGO}ZZZZ2346`), cierraEnvio({ codigo: 'ZZZZ2347' })]);
    expect(await estado()).toMatchObject({ estado: 'bloqueado' });
  });

  it('caducado: no se abre ni se sube', async () => {
    d1.ejecuta(`UPDATE enlaces SET caduca_el = '${dentroDe(-1)}'`);
    expect((await entra()).status).toBe(403);
    expect((await sube(0, DATOS)).status).toBe(403);
    expect(await estado()).toMatchObject({ estado: 'caducado' });
  });

  it('no queda enviado si falta un trozo; repetir uno lo cambia; los que sobran se quitan', async () => {
    await sube(0, DATOS);
    await sube(2, DATOS);
    const r = await cierraEnvio({ total: 2 });
    expect([r.status, await r.json()]).toEqual([409, { ok: false, error: 'faltan_trozos' }]);
    expect(await estado()).toMatchObject({ estado: 'abierto' });
    await sube(1, DATOS);
    expect((await sube(1, new Uint8Array(40).fill(9))).status).toBe(200);
    expect((await cierraEnvio({ total: 2 })).status).toBe(200);
    expect(new Uint8Array(await (await inst('GET', `${id}/trozos/1`)).arrayBuffer())[0]).toBe(9);
    expect(d1.filas('SELECT n FROM trozos')).toHaveLength(2);
  });

  it('una vez enviado no se puede ver, cambiar ni volver a enviar; con el código bueno se dice que ya está', async () => {
    await sube(0, DATOS);
    await cierraEnvio();
    for (const r of [await entra(), await sube(0, DATOS), await sube(1, DATOS), await cierraEnvio()]) {
      expect([r.status, await r.json()]).toEqual([409, { ok: false, error: 'enviado' }]);
    }
    for (let i = 0; i < 5; i++) expect((await entra({ codigo: 'ZZZZ2345' })).status).toBe(403);
    expect(await estado()).toMatchObject({ estado: 'enviado', trozos: 1 });
  });

  it('tamaños y formas: lo que no encaja no entra', async () => {
    expect((await sube(0, new Uint8Array(TROZO + 17))).status).toBe(400);
    expect((await sube(0, new Uint8Array(16))).status).toBe(400);
    expect((await sube(MAX_TROZOS, DATOS)).status).toBe(400);
    expect((await sube('x', DATOS)).status).toBe(404);
    expect((await sube(0, new Uint8Array(TROZO + 16))).status).toBe(200);
    for (const p of [{ efimera: 'x' }, { efimera: 1 }, { total: 0 }, { total: 1.5 }, { total: '1' }, { total: MAX_TROZOS + 1 }]) {
      expect((await cierraEnvio(p)).status, JSON.stringify(p)).toBe(400);
    }
    expect((await cli('abre', 'x'.repeat(3000))).status).toBe(400);
    expect((await llama('POST', 'abre', { Origin: WEB }, '{roto')).status).toBe(400);
  });

  it('abrir gasta el contador estricto, y lo demás el holgado', async () => {
    const estricto = vi.fn(async () => ({ success: false }));
    env.LIMITE_FORMULARIO = { limit: estricto } as unknown as RateLimit;
    expect((await entra()).status).toBe(429);
    expect(estricto).toHaveBeenCalledWith({ key: 'kyc-abre:203.0.113.9' });
    expect((await sube(0, DATOS)).status).toBe(200);
  });

  it('si la base falla, 502 y el registro no lleva datos', async () => {
    env.BUZON = { prepare: () => { throw new Error(`fallo ${TESTIGO}`); } } as unknown as D1Database;
    expect((await entra()).status).toBe(502);
    expect(registro).toEqual(['buzon: la base no ha contestado']);
  });
});

describe('la limpieza de cada día', () => {
  it('quita lo caducado; un sobre enviado y sin recoger espera sus días', async () => {
    const pon = (x: string, est: string, dias: number) => d1.ejecuta(
      `INSERT INTO enlaces (id, instalacion, codigo, intentos, estado, caduca_el, idioma, empresa, formulario, llave_publica, efimera) VALUES
       ('${x}', 'inst-1', 'c', 5, '${est}', '${dentroDe(dias)}', 'ca', 'E', '{}', 'l', ${est === 'enviado' ? "'e'" : 'NULL'});
       INSERT INTO trozos VALUES ('${x}', 0, x'01')`);
    pon('vivo', 'abierto', 1); pon('caducado', 'abierto', -1); pon('bloqueado', 'bloqueado', -1);
    pon('enviado', 'enviado', -1); pon('olvidado', 'enviado', -DIAS_SIN_RECOGER - 1);
    const espera: Promise<unknown>[] = [];
    await worker.scheduled({} as ScheduledController, env, { waitUntil: (p: Promise<unknown>) => espera.push(p) } as unknown as ExecutionContext);
    await Promise.all(espera);
    expect(d1.filas('SELECT id FROM enlaces ORDER BY id').map((f) => f.id)).toEqual(['enviado', 'vivo']);
    expect(d1.filas('SELECT enlace FROM trozos ORDER BY enlace').map((f) => f.enlace)).toEqual(['enviado', 'vivo']);
  });
});
