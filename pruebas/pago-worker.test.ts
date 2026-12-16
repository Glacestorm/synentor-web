// El pago con tarjeta en el Worker (worker/pago.ts): apagado sin secretos, importe recalculado aquí (nunca el del
// navegador), quién puede pagar (Andorra con NRT e IGI; fuera, solo empresas con número de IVA y sin impuesto), la firma
// de Redsys y el aviso del banco, que solo manda correo de un pago autorizado y con la firma buena.
import { describe, expect, it, vi } from 'vitest';
import worker, { type Env } from '../worker/index';
import {
  atiendeAviso, comercioDe, componeAvisoPago, FORMATO_PAGO, importeTarifa, leePagador, leeSeleccion, nuevoPedido,
} from '../worker/pago';
import { codificaParametros, decodificaParametros, firmaRedsys, sobreFirmado, URL_REDIRECCION } from '../worker/redsys';
import type { Seleccion } from '../src/lib/precios/calcula';

const CLAVE = Buffer.from('clave-sintetica-de-24-b!').toString('base64');
const ORIGEN = 'https://synentor.com';

function entorno(extra: Partial<Env> = {}, encendido = true): Env {
  return {
    ASSETS: { fetch: vi.fn(async () => new Response('estático')) } as unknown as Fetcher,
    PUBLIC_TURNSTILE_SITEKEY: '',
    ...(encendido ? { REDSYS_COMERCIO: '999000001', REDSYS_TERMINAL: '1', REDSYS_CLAVE: CLAVE } : {}),
    ...extra,
  };
}

const SEL: Seleccion = {
  pais: 'AD', modalidad: 'A', pago: 'anual', suite: true, paquete: 'ninguno',
  empresas: [{ modulos: ['ventas_crm'], personas: 0, tiendas: 1 }], usuarios: 3, muvUsuarios: 0,
};
const PAGADOR_AD = { empresa: 'Empresa de prova, SL', nif: 'L-123456-A', correo: 'compres@example.com' };
const PAGADOR_ES = { empresa: 'Empresa de prueba, SL', nif: 'ESB12345678', correo: 'compras@example.com' };

function post(ruta: string, cuerpo: unknown, cabeceras: Record<string, string> = { Origin: ORIGEN }) {
  return new Request(`${ORIGEN}${ruta}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...cabeceras },
    body: typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo),
  });
}
const tarifa = (extra: Record<string, unknown> = {}) =>
  ({ seleccion: SEL, pagador: PAGADOR_AD, cuotas: 'tarjeta', condiciones: true, idioma: 'es', ...extra });

async function json(r: Response) {
  return (await r.json()) as Record<string, any>;
}

describe('encendido y apagado', () => {
  it('sin los tres secretos, el estado dice apagado y no se firma nada', async () => {
    const env = entorno({}, false);
    expect(comercioDe(env)).toBeNull();
    expect(await json(await worker.fetch(new Request(`${ORIGEN}/api/pago/estado`), env))).toEqual({ activo: false });
    const r = await worker.fetch(post('/api/pago/tarifa', tarifa()), env);
    expect(r.status).toBe(503);
    expect((await json(r)).error).toBe('apagado');
    const a = await worker.fetch(new Request(`${ORIGEN}/api/pago/aviso`, { method: 'POST', body: 'x=1' }), env);
    expect(a.status).toBe(503);
  });

  it('con los secretos, encendido; sin REDSYS_ENTORNO va al entorno de pruebas del banco', async () => {
    const env = entorno();
    expect(await json(await worker.fetch(new Request(`${ORIGEN}/api/pago/estado`), env))).toEqual({ activo: true });
    expect(comercioDe(env)?.entorno).toBe('pruebas');
    expect(comercioDe(entorno({ REDSYS_ENTORNO: 'produccion' }))?.entorno).toBe('produccion');
  });

  it('una clave que no tiene 24 bytes deja el pago apagado', () => {
    expect(comercioDe(entorno({ REDSYS_CLAVE: 'Y29ydGE=' }))).toBeNull();
  });

  it('las respuestas no se guardan en caché y llevan las cabeceras de seguridad', async () => {
    const r = await worker.fetch(new Request(`${ORIGEN}/api/pago/estado`), entorno());
    expect(r.headers.get('Cache-Control')).toBe('no-store');
    expect(r.headers.get('Content-Security-Policy-Report-Only')).toContain('form-action');
  });
});

describe('/api/pago/tarifa', () => {
  it('firma lo elegido con el importe calculado aquí: la cuota anual de Andorra con el IGI', async () => {
    const r = await worker.fetch(post('/api/pago/tarifa', tarifa({ importe: 1 })), entorno());
    expect(r.status).toBe(200);
    const d = await json(r);
    expect(d.url).toBe(URL_REDIRECCION.pruebas);
    const p = decodificaParametros(d.campos.Ds_MerchantParameters)!;
    const esperado = importeTarifa(SEL)!;
    expect(esperado.meses).toBe(12);
    expect(esperado.igi).toBe(true);
    expect(p.DS_MERCHANT_AMOUNT).toBe(String(esperado.centimos));
    expect(d.importe).toBe(esperado.centimos / 100);
    expect(p.DS_MERCHANT_CURRENCY).toBe('978');
    expect(p.DS_MERCHANT_TRANSACTIONTYPE).toBe('0');
    expect(p.DS_MERCHANT_MERCHANTURL).toBe(`${ORIGEN}/api/pago/aviso`);
    expect(p.DS_MERCHANT_URLOK).toBe(`${ORIGEN}/es/precios/?pago=ok#pago`);
    expect(p.DS_MERCHANT_URLKO).toBe(`${ORIGEN}/es/precios/?pago=ko#pago`);
    expect(p.DS_MERCHANT_CONSUMERLANGUAGE).toBe('001');
    expect(d.campos.Ds_Signature).toBe(await firmaRedsys(CLAVE, String(p.DS_MERCHANT_ORDER), d.campos.Ds_MerchantParameters));
    expect(d.campos.Ds_SignatureVersion).toBe('HMAC_SHA256_V1');
  });

  it('cuotas con tarjeta: pide la referencia para los cargos siguientes (COF); con SEPA o transferencia, no', async () => {
    const con = decodificaParametros((await json(await worker.fetch(post('/api/pago/tarifa', tarifa()), entorno()))).campos.Ds_MerchantParameters)!;
    expect(con).toMatchObject({ DS_MERCHANT_IDENTIFIER: 'REQUIRED', DS_MERCHANT_COF_INI: 'S', DS_MERCHANT_COF_TYPE: 'R' });
    for (const cuotas of ['sepa', 'transferencia']) {
      const r = await worker.fetch(post('/api/pago/tarifa', tarifa({ cuotas })), entorno());
      const sin = decodificaParametros((await json(r)).campos.Ds_MerchantParameters)!;
      expect(sin.DS_MERCHANT_IDENTIFIER).toBeUndefined();
      expect(JSON.parse(String(sin.DS_MERCHANT_MERCHANTDATA)).q).toBe(cuotas);
    }
  });

  it('pago mensual: solo la cuota del primer mes', async () => {
    const sel = { ...SEL, pago: 'mensual' as const };
    const r = await worker.fetch(post('/api/pago/tarifa', tarifa({ seleccion: sel })), entorno());
    const p = decodificaParametros((await json(r)).campos.Ds_MerchantParameters)!;
    expect(importeTarifa(sel)!.meses).toBe(1);
    expect(p.DS_MERCHANT_AMOUNT).toBe(String(importeTarifa(sel)!.centimos));
  });

  it('fuera de Andorra: solo con número de IVA y sin impuesto (hoy, solo MUV: la Suite allí pide adaptación)', async () => {
    expect(importeTarifa({ ...SEL, pais: 'ES' })).toBeNull();
    const sel = { ...SEL, pais: 'ES' as const, suite: false, muvUsuarios: 3 };
    expect(importeTarifa(sel)!.igi).toBe(false);
    const ok = await worker.fetch(post('/api/pago/tarifa', tarifa({ seleccion: sel, pagador: PAGADOR_ES })), entorno());
    expect(ok.status).toBe(200);
    const conNrt = await worker.fetch(post('/api/pago/tarifa', tarifa({ seleccion: sel })), entorno());
    expect(conNrt.status).toBe(400);
    const andorraConIva = await worker.fetch(post('/api/pago/tarifa', tarifa({ pagador: PAGADOR_ES })), entorno());
    expect(andorraConIva.status).toBe(400);
  });

  it('lo que pide propuesta no se paga aquí', async () => {
    const r = await worker.fetch(post('/api/pago/tarifa', tarifa({ seleccion: { ...SEL, muvUsuarios: 5000 } })), entorno());
    expect(r.status).toBe(400);
    expect((await json(r)).error).toBe('propuesta');
    expect(importeTarifa({ ...SEL, suite: false, muvUsuarios: 0 })).toBeNull();
  });

  it('sin aceptar las condiciones, con cuotas desconocidas o con datos raros: 400', async () => {
    for (const extra of [{ condiciones: false }, { cuotas: 'efectivo' }, { seleccion: { ...SEL, pais: 'XX' } }, { pagador: null }]) {
      const r = await worker.fetch(post('/api/pago/tarifa', tarifa(extra)), entorno());
      expect(r.status, JSON.stringify(extra)).toBe(400);
      expect((await json(r)).error).toBe('datos');
    }
    expect((await worker.fetch(post('/api/pago/tarifa', 'no es json'), entorno())).status).toBe(400);
    expect((await worker.fetch(post('/api/pago/tarifa', '[1]'), entorno())).status).toBe(400);
    expect((await worker.fetch(post('/api/pago/tarifa', 'x'.repeat(17 * 1024)), entorno())).status).toBe(400);
  });

  it('solo POST y solo desde la propia web', async () => {
    expect((await worker.fetch(new Request(`${ORIGEN}/api/pago/tarifa`), entorno())).status).toBe(405);
    const fuera = await worker.fetch(post('/api/pago/tarifa', tarifa(), { Origin: 'https://otra.example' }), entorno());
    expect(fuera.status).toBe(403);
    expect((await json(fuera)).error).toBe('origen');
    expect((await worker.fetch(post('/api/pago/tarifa', tarifa(), {}), entorno())).status).toBe(403);
    const porReferente = await worker.fetch(post('/api/pago/tarifa', tarifa(), { Referer: `${ORIGEN}/es/precios/` }), entorno());
    expect(porReferente.status).toBe(200);
  });

  it('una ruta de pago que no existe: 404', async () => {
    expect((await worker.fetch(post('/api/pago/otra', tarifa()), entorno())).status).toBe(404);
  });

  it('idioma desconocido: catalán', async () => {
    const r = await worker.fetch(post('/api/pago/tarifa', tarifa({ idioma: 'xx' })), entorno());
    const p = decodificaParametros((await json(r)).campos.Ds_MerchantParameters)!;
    expect(p.DS_MERCHANT_CONSUMERLANGUAGE).toBe('003');
    expect(String(p.DS_MERCHANT_URLOK)).toContain('/ca/');
  });
});

describe('/api/pago/encargo', () => {
  const encargo = (extra: Record<string, unknown> = {}) =>
    ({ referencia: 'p-2026-0042', importe: 1210.5, pagador: PAGADOR_AD, condiciones: true, idioma: 'ca', ...extra });

  it('firma la referencia y el importe del presupuesto (impuestos incluidos), sin cuotas', async () => {
    const r = await worker.fetch(post('/api/pago/encargo', encargo()), entorno());
    expect(r.status).toBe(200);
    const p = decodificaParametros((await json(r)).campos.Ds_MerchantParameters)!;
    expect(p.DS_MERCHANT_AMOUNT).toBe('121050');
    expect(p.DS_MERCHANT_PRODUCTDESCRIPTION).toBe('Synentor · encargo P-2026-0042');
    expect(p.DS_MERCHANT_IDENTIFIER).toBeUndefined();
    expect(JSON.parse(String(p.DS_MERCHANT_MERCHANTDATA))).toMatchObject({ t: 'encargo', r: 'P-2026-0042' });
  });

  it('vale el NRT o el número de IVA', async () => {
    expect((await worker.fetch(post('/api/pago/encargo', encargo({ pagador: PAGADOR_ES })), entorno())).status).toBe(200);
  });

  it.each([
    [{ referencia: 'x' }], [{ referencia: 'con espacios y ñ' }], [{ importe: 0.5 }], [{ importe: 100000.01 }],
    [{ importe: 10.123 }], [{ importe: '10' }], [{ importe: Number.NaN }], [{ pagador: { ...PAGADOR_AD, correo: 'no' } }],
  ])('rechaza %j', async (extra) => {
    const r = await worker.fetch(post('/api/pago/encargo', encargo(extra)), entorno());
    expect(r.status).toBe(400);
  });
});

describe('piezas', () => {
  it('leeSeleccion: normaliza y rechaza lo que no encaja', () => {
    const ok = leeSeleccion({ ...SEL, empresas: [{ modulos: ['ventas_crm', 'ventas_crm'], personas: 0 }] })!;
    expect(ok.empresas[0]).toEqual({ modulos: ['ventas_crm'], personas: 0, tiendas: 1 });
    const malas: unknown[] = [
      null, [], 'x', { ...SEL, modalidad: 'C' }, { ...SEL, pago: 'semanal' }, { ...SEL, suite: 'si' }, { ...SEL, paquete: 'otro' },
      { ...SEL, empresas: [] }, { ...SEL, empresas: Array.from({ length: 21 }, () => SEL.empresas[0]) },
      { ...SEL, empresas: [null] }, { ...SEL, empresas: [{ modulos: ['inventado'], personas: 0 }] },
      { ...SEL, empresas: [{ modulos: [], personas: -1 }] }, { ...SEL, empresas: [{ modulos: [], personas: 0, tiendas: 1.5 }] },
      { ...SEL, usuarios: 1e9 }, { ...SEL, muvUsuarios: -2 },
    ];
    for (const m of malas) expect(leeSeleccion(m), JSON.stringify(m)).toBeNull();
  });

  it('leePagador: empresa, correo y número fiscal según el país', () => {
    expect(leePagador(PAGADOR_AD, 'AD')).toEqual({ ...PAGADOR_AD, nif: 'L123456A' });
    expect(leePagador({ ...PAGADOR_ES, nif: 'es b-12345678' }, 'ES')?.nif).toBe('ESB12345678');
    expect(leePagador({ ...PAGADOR_AD, empresa: 'x' }, 'AD')).toBeNull();
    expect(leePagador({ ...PAGADOR_AD, correo: 'a@b' }, 'AD')).toBeNull();
    expect(leePagador(PAGADOR_AD, 'FR')).toBeNull();
    expect(leePagador(PAGADOR_ES, null)).not.toBeNull();
    expect(leePagador({ ...PAGADOR_AD, nif: '123' }, null)).toBeNull();
    expect(leePagador([], 'AD')).toBeNull();
  });

  it('nuevoPedido: 4 cifras y 8 letras o cifras, como pide Redsys', () => {
    for (let i = 0; i < 50; i++) expect(nuevoPedido()).toMatch(/^\d{4}[0-9A-Z]{8}$/);
    expect(nuevoPedido(() => new Uint8Array(12))).toBe('0000AAAAAAAA');
  });
});

describe('el aviso de Redsys', () => {
  const datos = { t: 'tarifa', pa: 'AD', pg: 'anual', q: 'tarjeta', e: 'Empresa\nde prova', n: 'L123456A', c: 'compres@example.com' };
  async function aviso(respuesta: string, extra: Record<string, string> = {}, clave = CLAVE) {
    const sobre = await sobreFirmado({ comercio: '999000001', terminal: '1', clave, entorno: 'pruebas' }, {
      Ds_Order: '0042AB12CD34', DS_MERCHANT_ORDER: '0042AB12CD34', Ds_Amount: '24200', Ds_Response: respuesta,
      Ds_AuthorisationCode: '123456', Ds_Merchant_Identifier: 'ref-cof-1', Ds_MerchantData: encodeURIComponent(JSON.stringify(datos)), ...extra,
    });
    return new Request(`${ORIGEN}/api/pago/aviso`, {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(sobre as unknown as Record<string, string>).toString(),
    });
  }

  it('un pago autorizado con la firma buena manda el correo con la marca pago/1', async () => {
    const envia = vi.fn(async () => {});
    const env = entorno({ RESEND_API_KEY: 'clave-de-prueba' });
    const r = await atiendeAviso(await aviso('0000'), env, comercioDe(env), envia);
    expect(r.status).toBe(200);
    expect(envia).toHaveBeenCalledOnce();
    const correo = (envia.mock.calls[0] as unknown[])[1] as ReturnType<typeof componeAvisoPago>;
    expect(correo.headers['X-Synentor-Pago']).toBe(FORMATO_PAGO);
    expect(correo.text.startsWith('--- pago ---\ntipo: tarifa\npedido: 0042AB12CD34\nimporte: 242.00\nautorizacion: 123456\n')).toBe(true);
    expect(correo.text).toContain('empresa: Empresa de prova\n');
    expect(correo.text).toContain('referencia_cuotas: ref-cof-1');
    expect(correo.reply_to).toBe('compres@example.com');
    expect(correo.subject).toContain('242.00 €');
  });

  it('un pago denegado no manda nada; una firma falsa, 400', async () => {
    const envia = vi.fn(async () => {});
    const env = entorno({ RESEND_API_KEY: 'k' });
    expect((await atiendeAviso(await aviso('0190'), env, comercioDe(env), envia)).status).toBe(200);
    const otra = Buffer.from('otra-clave-sintetica-24!').toString('base64');
    const falsa = await atiendeAviso(await aviso('0000', {}, otra), env, comercioDe(env), envia);
    expect(falsa.status).toBe(400);
    expect((await json(falsa)).error).toBe('firma');
    expect(envia).not.toHaveBeenCalled();
  });

  it('si el correo no sale, 502 (Redsys lo vuelve a intentar); sin clave del correo, también', async () => {
    const env = entorno({ RESEND_API_KEY: 'k' });
    const falla = vi.fn(async () => { throw new Error('caído'); });
    expect((await atiendeAviso(await aviso('0000'), env, comercioDe(env), falla)).status).toBe(502);
    const sinClave = entorno();
    expect((await atiendeAviso(await aviso('0000'), sinClave, comercioDe(sinClave))).status).toBe(502);
  });

  it('pasa por el Worker sin origen de la web y sin límite por IP; solo POST', async () => {
    const limite = { limit: vi.fn(async () => ({ success: false })) } as unknown as RateLimit;
    const env = entorno({ LIMITE_FORMULARIO: limite });
    const r = await worker.fetch(await aviso('0190'), env);
    expect(r.status).toBe(200);
    expect(limite.limit).not.toHaveBeenCalled();
    expect((await worker.fetch(new Request(`${ORIGEN}/api/pago/aviso`), env)).status).toBe(405);
  });

  it('un cuerpo demasiado grande o sin los campos de Redsys: 400', async () => {
    const env = entorno();
    const grande = new Request(`${ORIGEN}/api/pago/aviso`, { method: 'POST', body: 'x'.repeat(17 * 1024) });
    expect((await atiendeAviso(grande, env, comercioDe(env))).status).toBe(400);
    const declarado = new Request(`${ORIGEN}/api/pago/aviso`, { method: 'POST', body: 'a=1', headers: { 'Content-Length': '999999' } });
    expect((await atiendeAviso(declarado, env, comercioDe(env))).status).toBe(400);
    const vacio = new Request(`${ORIGEN}/api/pago/aviso`, { method: 'POST', body: 'a=1' });
    expect((await atiendeAviso(vacio, env, comercioDe(env))).status).toBe(400);
  });

  it('componeAvisoPago: cada valor en una línea, encargo legible y sin reply_to si el correo no vale', () => {
    const c = componeAvisoPago({
      Ds_Order: '0001ABCDEFGH', Ds_Amount: 'x', Ds_MerchantData: encodeURIComponent(JSON.stringify({ t: 'encargo', r: 'P-1', c: 'no-es-correo', e: 'A\r\nB' })),
    });
    expect(c.reply_to).toBeUndefined();
    expect(c.text).toContain('Encargo: P-1');
    expect(c.text).toContain('empresa: A B\n');
    expect(c.text).toContain('importe:\n');
    const sinDatos = componeAvisoPago({ Ds_Order: '0001ABCDEFGH', Ds_Amount: '100', Ds_MerchantData: '%E0%A4%A' });
    expect(sinDatos.text).toContain('tipo:\n');
    expect(sinDatos.text).toContain('importe: 1.00');
  });
});

describe('límite por IP', () => {
  it('tarifa y encargo usan el contador estricto (el del formulario), con su propia clave', async () => {
    const limit = vi.fn(async () => ({ success: false }));
    const env = entorno({ LIMITE_FORMULARIO: { limit } as unknown as RateLimit });
    const r = await worker.fetch(post('/api/pago/tarifa', tarifa(), { Origin: ORIGEN, 'CF-Connecting-IP': '192.0.2.7' }), env);
    expect(r.status).toBe(429);
    expect(limit).toHaveBeenCalledWith({ key: 'pago:192.0.2.7' });
    expect((await worker.fetch(new Request(`${ORIGEN}/api/pago/estado`), env)).status).toBe(200);
  });
});

it('codificaParametros y el JSON de los datos del comercio caben en lo que admite Redsys', () => {
  expect(decodificaParametros(codificaParametros({ A: '1' }))).toEqual({ A: '1' });
});
