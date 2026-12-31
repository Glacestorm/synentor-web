// La dirección del examen público (worker/examen.ts): quién puede llamar, qué se contesta, qué se envía y qué no se guarda.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { EMPRESA } from '../src/datos/empresa';
import { IDIOMAS } from '../src/i18n/idiomas';
import type { Medida, Punto } from '../src/lib/examen/reglas';
import type { Medidas } from '../src/lib/examen/nota';
import { atiendeExamen, componeInforme, enviaInforme, resultado, type Dependencias } from '../worker/examen';
import type { Examen } from '../worker/examina';
import worker, { type Env } from '../worker/index';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const BIEN: Medida = { e: 'cumple', c: 'esta' };
const puntos = (cambia: Partial<Record<Punto, Medida>> = {}): Medidas => ({
  claves: { e: 'cumple', c: 'no_se_ven', n: 3 },
  https: { e: 'cumple', c: 'redirige' },
  certificado: { e: 'cumple', c: 'vale' },
  cookies: { e: 'cumple', c: 'no_hay' },
  mixto: { e: 'cumple', c: 'nada' },
  dmarc: { e: 'falta', c: 'no_esta' },
  spf: { e: 'parcial', c: 'sin_cierre' },
  hsts: { e: 'falta', c: 'no_esta' },
  csp: { e: 'falta', c: 'no_esta' },
  marcos: { e: 'falta', c: 'no_esta' },
  dkim: { e: 'sin_datos', c: 'no_se_ve' },
  tipos: BIEN,
  referente: BIEN,
  version: { e: 'cumple', c: 'no_se_ve' },
  ...cambia,
});
const EXAMEN: Examen = { dominio: 'zq-empresa.ad', web: 'bien', puntos: puntos() };
const CORREO = 'zq@ejemplo.test';

function monta(cambia: Partial<Dependencias> = {}, envExtra: Partial<Env> = {}) {
  const deps = {
    examina: vi.fn(async (dominio: string): Promise<Examen> => ({ ...EXAMEN, dominio })),
    verificaTurnstile: vi.fn(async () => true),
    enviaCorreo: vi.fn(async () => {}),
    enviaInforme: vi.fn(async () => {}),
    ahora: () => new Date('2026-12-28T09:30:00Z'),
    ...cambia,
  };
  const EVENTOS = { writeDataPoint: vi.fn() };
  const env = { TURNSTILE_SECRET: 'x', RESEND_API_KEY: 'x', EVENTOS, ...envExtra } as unknown as Env;
  const pide = (camino: string, cuerpo: unknown, opciones: RequestInit = {}) => {
    const r = new Request(`https://synentor.com${camino}`, {
      method: 'POST',
      headers: { Origin: 'https://synentor.com', 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.9' },
      body: typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo),
      ...opciones,
    });
    return atiendeExamen(r, env, new URL(r.url), deps as Dependencias);
  };
  return { deps, env, EVENTOS, pide };
}
const EXAMINA = { dominio: 'https://www.ZQ-empresa.ad/contacte', idioma: 'es', turnstile: 't' };
const INFORME = { dominio: 'zq-empresa.ad', idioma: 'es', turnstile: 't', correo: CORREO, consentimiento: true, web: '' };

describe('POST /api/examen', () => {
  it('contesta la nota y tres arreglos, el más urgente primero, y nada más', async () => {
    const { pide, deps, EVENTOS } = monta();
    const r = await pide('/api/examen', EXAMINA);
    expect(r.status).toBe(200);
    expect(r.headers.get('Cache-Control')).toBe('no-store');
    const d = (await r.json()) as ReturnType<typeof resultado>;
    expect(deps.examina).toHaveBeenCalledWith('zq-empresa.ad');
    expect(d).toMatchObject({ ok: true, dominio: 'zq-empresa.ad', bien: 8, mejorar: 5, sin: 1, aviso: '', llevaA: '' });
    expect(d.nota).toMatch(/^\d(,\d)?$/);
    expect(d.arreglos).toHaveLength(3);
    for (const a of d.arreglos) expect(Object.keys(a).sort()).toEqual(['hacer', 'nombre', 'urgente', 'visto']);
    expect(deps.enviaInforme).not.toHaveBeenCalled();
    expect(EVENTOS.writeDataPoint).toHaveBeenCalledOnce();
    expect(JSON.stringify(EVENTOS.writeDataPoint.mock.calls)).not.toMatch(/zq|empresa/i);
  });

  it.each([
    ['otro método', '/api/examen', undefined, { method: 'GET', body: undefined }, 405, 'metodo'],
    ['otro origen', '/api/examen', EXAMINA, { headers: { Origin: 'https://otra.example' } }, 403, 'origen'],
    ['sin origen', '/api/examen', EXAMINA, { headers: {} }, 403, 'origen'],
    ['un cuerpo que no es JSON', '/api/examen', '{', {}, 400, 'datos'],
    ['una lista', '/api/examen', [], {}, 400, 'datos'],
    ['un cuerpo enorme', '/api/examen', { ...EXAMINA, relleno: 'x'.repeat(9000) }, {}, 400, 'datos'],
    ['una dirección interna', '/api/examen', { ...EXAMINA, dominio: '192.168.1.1' }, {}, 400, 'dominio'],
    ['un nombre interno', '/api/examen', { ...EXAMINA, dominio: 'nas.local' }, {}, 400, 'dominio'],
    ['sin dominio', '/api/examen', { idioma: 'es' }, {}, 400, 'dominio'],
    ['sin aceptar la privacidad', '/api/examen/informe', { ...INFORME, consentimiento: 'on' }, {}, 400, 'datos'],
    ['un correo mal escrito', '/api/examen/informe', { ...INFORME, correo: 'zq@' }, {}, 400, 'datos'],
    ['dos correos', '/api/examen/informe', { ...INFORME, correo: 'a@b.test,c@d.test>' }, {}, 400, 'datos'],
  ] as [string, string, unknown, RequestInit, number, string][])('con %s no examina nada', async (_n, camino, cuerpo, opciones, estado, error) => {
    const { pide, deps } = monta();
    const r = await pide(camino, cuerpo, opciones);
    expect(r.status).toBe(estado);
    expect(await r.json()).toEqual({ ok: false, error });
    expect(deps.examina).not.toHaveBeenCalled();
    expect(deps.enviaInforme).not.toHaveBeenCalled();
  });

  it('sin pasar la comprobación antirrobot, o sin su clave, no examina', async () => {
    const robot = monta({ verificaTurnstile: vi.fn(async () => false) });
    expect(await (await robot.pide('/api/examen', EXAMINA)).json()).toEqual({ ok: false, error: 'robot' });
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const sinClave = monta({}, { TURNSTILE_SECRET: undefined });
    expect((await sinClave.pide('/api/examen', EXAMINA)).status).toBe(502);
    expect(robot.deps.examina).not.toHaveBeenCalled();
    expect(sinClave.deps.examina).not.toHaveBeenCalled();
  });

  it('un camino que no existe da 404', async () => {
    const { pide } = monta();
    expect((await pide('/api/examen/otro', EXAMINA)).status).toBe(404);
  });

  it('si algo falla, lo dice y no escribe el dominio en los registros', async () => {
    const registro = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { pide, EVENTOS } = monta({ examina: vi.fn(async () => Promise.reject(new TypeError('no va zq-empresa.ad'))) });
    const r = await pide('/api/examen', EXAMINA);
    expect(r.status).toBe(502);
    expect(await r.json()).toEqual({ ok: false, error: 'servicio' });
    expect(EVENTOS.writeDataPoint).not.toHaveBeenCalled();
    expect(registro.mock.calls.flat().join(' ')).toMatch(/TypeError/);
    expect(registro.mock.calls.flat().join(' ')).not.toMatch(/zq/);
  });

  it('el Worker le pone el límite por visitante del formulario antes de nada', async () => {
    const LIMITE_FORMULARIO = { limit: vi.fn(async () => ({ success: false })) };
    const salida = vi.fn();
    vi.stubGlobal('fetch', salida);
    for (const camino of ['/api/examen', '/api/examen/informe']) {
      const r = await worker.fetch(
        new Request(`https://synentor.com${camino}`, { method: 'POST', headers: { Origin: 'https://synentor.com', 'CF-Connecting-IP': '203.0.113.9' }, body: JSON.stringify(INFORME) }),
        { LIMITE_FORMULARIO } as unknown as Env,
      );
      expect(r.status).toBe(429);
    }
    expect(LIMITE_FORMULARIO.limit).toHaveBeenCalledWith({ key: 'examen:203.0.113.9' });
    expect(salida).not.toHaveBeenCalled();
  });
});

describe('resultado', () => {
  it('sin nada mirado no hay nota ni arreglos, y dice por qué', () => {
    const nada = Object.fromEntries(Object.keys(puntos()).map((p) => [p, { e: 'sin_datos', c: 'no_existe' }])) as Medidas;
    const r = resultado({ dominio: 'zq.ad', web: 'no_existe', puntos: nada }, 'es');
    expect(r).toMatchObject({ nota: '', bien: 0, mejorar: 0, sin: 14, arreglos: [] });
    expect(r.aviso).not.toBe('');
  });

  it('solo ofrece examinar a dónde lleva si es un dominio público', () => {
    const lleva = (llevaA: string) => resultado({ ...EXAMEN, web: 'lleva_a_otra', llevaA }, 'es').llevaA;
    expect(lleva('otra.ad')).toBe('otra.ad');
    expect(lleva('nas.local')).toBe('');
    expect(lleva('"><b>x')).toBe('');
  });
});

describe('POST /api/examen/informe', () => {
  it('repite el examen y lo envía a quien lo pide; a la empresa, nada si no se marca', async () => {
    const { pide, deps, EVENTOS } = monta();
    const r = await pide('/api/examen/informe', INFORME);
    expect(await r.json()).toEqual({ ok: true });
    expect(deps.examina).toHaveBeenCalledOnce();
    expect(deps.enviaInforme).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ to: [CORREO], reply_to: EMPRESA.correo }));
    expect(deps.enviaCorreo).not.toHaveBeenCalled();
    expect(JSON.stringify(EVENTOS.writeDataPoint.mock.calls)).not.toMatch(/zq/i);
  });

  it('si marca que le escribamos, avisa a la empresa con el formato del formulario', async () => {
    const { pide, deps } = monta();
    await pide('/api/examen/informe', { ...INFORME, contactar: true });
    expect(deps.enviaCorreo).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ correo: CORREO, asunto: 'informacion', idioma: 'es', mensaje: expect.stringContaining('zq-empresa.ad') }),
    );
  });

  it.each(['enviaInforme', 'enviaCorreo'] as const)('nunca dice «enviado» si %s no lo confirma', async (pieza) => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { pide, deps, EVENTOS } = monta({ [pieza]: vi.fn(async () => Promise.reject(new Error('422 zq@ejemplo.test'))) });
    const r = await pide('/api/examen/informe', { ...INFORME, contactar: true });
    expect(r.status).toBe(502);
    expect(await r.json()).toEqual({ ok: false, error: 'servicio' });
    expect(EVENTOS.writeDataPoint).not.toHaveBeenCalled();
    if (pieza === 'enviaCorreo') expect(deps.enviaInforme).not.toHaveBeenCalled();
    expect(vi.mocked(console.error).mock.calls.flat().join(' ')).not.toMatch(/zq/);
  });

  it('sin nada mirado no manda un informe vacío', async () => {
    const nada = Object.fromEntries(Object.keys(puntos()).map((p) => [p, { e: 'sin_datos', c: 'no_existe' }])) as Medidas;
    const { pide, deps } = monta({ examina: vi.fn(async () => ({ dominio: 'zq.ad', web: 'no_existe', puntos: nada }) as Examen) });
    expect((await pide('/api/examen/informe', INFORME)).status).toBe(502);
    expect(deps.enviaInforme).not.toHaveBeenCalled();
  });

  it('al robot que rellena la trampa le contesta como si nada, y no envía', async () => {
    const { pide, deps } = monta();
    expect(await (await pide('/api/examen/informe', { ...INFORME, web: 'x' })).json()).toEqual({ ok: true });
    expect(deps.examina).not.toHaveBeenCalled();
    expect(deps.enviaInforme).not.toHaveBeenCalled();
  });

  it('un mismo buzón tiene su propio límite, y la clave no lleva el correo escrito', async () => {
    const LIMITE_FORMULARIO = { limit: vi.fn(async (_: { key: string }) => ({ success: false })) };
    const { pide, deps } = monta({}, { LIMITE_FORMULARIO } as unknown as Partial<Env>);
    expect((await pide('/api/examen/informe', INFORME)).status).toBe(429);
    expect((await pide('/api/examen/informe', { ...INFORME, correo: CORREO.toUpperCase() })).status).toBe(429);
    const [una, otra] = LIMITE_FORMULARIO.limit.mock.calls.map(([o]) => o.key);
    expect(una).toMatch(/^informe-para:[0-9a-f]{64}$/);
    expect(otra).toBe(una);
    expect(deps.enviaInforme).not.toHaveBeenCalled();
  });
});

describe('el correo del informe', () => {
  const AHORA = new Date('2026-12-28T09:30:00Z');

  it.each(IDIOMAS)('en %s lleva los catorce puntos, la nota y la hora de Andorra, sin marcadores sin rellenar', (idioma) => {
    const c = componeInforme(EXAMEN, idioma, CORREO, AHORA);
    expect(c.subject).toContain('zq-empresa.ad');
    expect(c.html.match(/<li /g)).toHaveLength(14);
    expect(c.text.match(/^- /gm)).toHaveLength(14);
    for (const t of [c.subject, c.text, c.html]) expect(t).not.toMatch(/\{[a-zA-Z]+\}|undefined|NaN/);
    expect(c.text).toMatch(/10[:.]30/);
    expect(c.html).toContain(`lang="${idioma}"`);
  });

  it('lo que viene de fuera va escapado', () => {
    const c = componeInforme({ ...EXAMEN, puntos: puntos({ version: { e: 'parcial', c: 'se_ve', v: ['<img src=x onerror=alert(1)>'] } }) }, 'es', CORREO, AHORA);
    expect(c.html).not.toContain('<img');
    expect(c.html).toContain('&lt;img');
  });

  it('se da por enviado solo si el proveedor contesta bien', async () => {
    const env = { RESEND_API_KEY: 'clave' } as unknown as Env;
    const c = componeInforme(EXAMEN, 'es', CORREO, AHORA);
    const pide = vi.fn(async () => new Response('', { status: 200 }));
    vi.stubGlobal('fetch', pide);
    await expect(enviaInforme(env, c)).resolves.toBeUndefined();
    expect(pide).toHaveBeenCalledWith('https://api.resend.com/emails', expect.objectContaining({ method: 'POST' }));
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 429 })));
    await expect(enviaInforme(env, c)).rejects.toThrow('429');
  });
});
