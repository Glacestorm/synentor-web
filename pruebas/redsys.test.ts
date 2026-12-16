/**
 * El pago con tarjeta (16/12/2026): la pieza de Redsys (worker/redsys.ts, copia literal de la del ERP), comprobada contra OpenSSL de Node
 * (des-ede3-cbc y HMAC-SHA256) con claves y pedidos sintéticos. El vector fijo es el mismo que el del ERP.
 */
import { createCipheriv, createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import {
  aBase64, centimos, codificaParametros, decodificaParametros, deBase64, entornoRedsys, firmaRedsys, leeComercio, leeConsulta,
  leeRespuesta, mismaFirma, parametrosEnlace, pedidoValido, resultadoRespuesta, soapConsulta, sobreFirmado, tripleDesCbcCeros,
  URL_CONSULTA, URL_REDIRECCION, URL_REST,
} from '../worker/redsys';

const CLAVE = Buffer.from('clave-sintetica-de-24-b!').toString('base64');
const COMERCIO = { comercio: '999000001', terminal: '1', clave: CLAVE, entorno: 'pruebas' as const };

function firmaOpenSsl(claveB64: string, pedido: string, texto: string): string {
  const clave = Buffer.from(claveB64, 'base64');
  const datos = Buffer.alloc(Math.max(8, Math.ceil(pedido.length / 8) * 8));
  Buffer.from(pedido).copy(datos);
  const c = createCipheriv('des-ede3-cbc', clave, Buffer.alloc(8));
  c.setAutoPadding(false);
  const derivada = Buffer.concat([c.update(datos), c.final()]);
  return createHmac('sha256', derivada).update(texto).digest('base64');
}

describe('base64', () => {
  it('ida y vuelta con y sin relleno, y la variante «url»', () => {
    for (const t of ['', 'a', 'ab', 'abc', 'abcd', 'ñandú €']) {
      const b = aBase64(new TextEncoder().encode(t));
      expect(b).toBe(Buffer.from(t).toString('base64'));
      expect(new TextDecoder().decode(deBase64(b)!)).toBe(t);
    }
    expect(Array.from(deBase64('-_8')!)).toEqual(Array.from(Buffer.from('+/8=', 'base64')));
  });
  it('lo que no es base64 da null', () => {
    expect(deBase64('no es base64!')).toBeNull();
    expect(deBase64('abcde')).toBeNull();
  });
});

describe('3DES y la firma, iguales que OpenSSL', () => {
  it.each(['1234ABCD5678', '0001', '123456789012345', '0042AB12CD34'])('3DES-CBC del pedido %s', (pedido) => {
    const clave = Buffer.from(CLAVE, 'base64');
    const datos = Buffer.alloc(Math.max(8, Math.ceil(pedido.length / 8) * 8));
    Buffer.from(pedido).copy(datos);
    const c = createCipheriv('des-ede3-cbc', clave, Buffer.alloc(8));
    c.setAutoPadding(false);
    const ref = Buffer.concat([c.update(datos), c.final()]).toString('hex');
    expect(Buffer.from(tripleDesCbcCeros(new Uint8Array(clave), new TextEncoder().encode(pedido))).toString('hex')).toBe(ref);
  });
  it('la clave 3DES tiene que tener 24 bytes', () => {
    expect(() => tripleDesCbcCeros(new Uint8Array(16), new Uint8Array(8))).toThrow(/24 bytes/);
  });
  it('firma como OpenSSL y como el vector fijo de la prueba de la función de borde', async () => {
    const p = codificaParametros({ DS_MERCHANT_ORDER: '0042AB12CD34', DS_MERCHANT_AMOUNT: '12100' });
    expect(await firmaRedsys(CLAVE, '0042AB12CD34', p)).toBe(firmaOpenSsl(CLAVE, '0042AB12CD34', p));
    expect(await firmaRedsys(CLAVE, '0042AB12CD34', 'eyJhIjoxfQ==')).toBe('8ahsvEgacNYviEu6EL92QEDTpdoQV2e1Fm6WmqnCkXc=');
  });
  it('una clave que no es base64 de 24 bytes no firma', async () => {
    await expect(firmaRedsys('corta', '0001AAAAAAAA', 'x')).rejects.toThrow(/clave del comercio/);
  });
  it('mismaFirma acepta base64 normal y «url», y rechaza lo distinto o vacío', () => {
    const f = firmaOpenSsl(CLAVE, '0001AAAAAAAA', 'x');
    expect(mismaFirma(f, f.replace(/\+/g, '-').replace(/\//g, '_'))).toBe(true);
    expect(mismaFirma(f, firmaOpenSsl(CLAVE, '0001AAAAAAAB', 'x'))).toBe(false);
    expect(mismaFirma(f, f.slice(0, 20))).toBe(false);
    expect(mismaFirma('', '')).toBe(false);
    expect(mismaFirma(f, '¡no!')).toBe(false);
  });
});

describe('datos de la operación', () => {
  it('el entorno: solo «produccion» es producción', () => {
    expect(entornoRedsys('produccion')).toBe('produccion');
    expect(entornoRedsys(' PRODUCCION ')).toBe('produccion');
    expect(entornoRedsys('prod')).toBe('pruebas');
    expect(entornoRedsys(undefined)).toBe('pruebas');
    expect(URL_REST.produccion).toMatch(/^https:\/\/sis\.redsys\.es\//);
    expect(URL_REDIRECCION.pruebas).toMatch(/^https:\/\/sis-t\.redsys\.es:25443\//);
    expect(URL_CONSULTA.produccion).toMatch(/SerClsWSConsulta$/);
  });
  it('leeComercio: todo puesto y con forma, o null', () => {
    expect(leeComercio({ comercio: '999000001', terminal: '001', clave: CLAVE, entorno: 'produccion' }))
      .toEqual({ comercio: '999000001', terminal: '1', clave: CLAVE, entorno: 'produccion' });
    expect(leeComercio({ comercio: '99900000', terminal: '1', clave: CLAVE })).toBeNull();
    expect(leeComercio({ comercio: '999000001', terminal: '1234', clave: CLAVE })).toBeNull();
    expect(leeComercio({ comercio: '999000001', terminal: '1', clave: 'cort' })).toBeNull();
    expect(leeComercio({})).toBeNull();
  });
  it('pedidoValido y centimos', () => {
    expect(pedidoValido('0042AB12CD34')).toBe(true);
    expect(pedidoValido('AB42AB12CD34')).toBe(false);
    expect(pedidoValido('0042AB12CD3')).toBe(false);
    expect(centimos(121)).toBe('12100');
    expect(centimos(0.01)).toBe('1');
    expect(centimos(0)).toBeNull();
    expect(centimos(1.234)).toBeNull();
    expect(centimos(Number.NaN)).toBeNull();
    expect(centimos(100_000_000)).toBeNull();
  });
  it('los parámetros del enlace (Paygold, tipo F), con titular y aviso solo si se dan', () => {
    const p = parametrosEnlace(COMERCIO, {
      pedido: '0042AB12CD34', importe: 121, descripcion: 'x'.repeat(200), caducaEl: new Date('2026-12-19T09:05:07Z'),
    });
    expect(p).toMatchObject({
      DS_MERCHANT_MERCHANTCODE: '999000001', DS_MERCHANT_TERMINAL: '1', DS_MERCHANT_ORDER: '0042AB12CD34',
      DS_MERCHANT_AMOUNT: '12100', DS_MERCHANT_CURRENCY: '978', DS_MERCHANT_TRANSACTIONTYPE: 'F',
      DS_MERCHANT_P2F_EXPIRYDATE: '2026-12-19-09.05.07.000',
    });
    expect(p.DS_MERCHANT_PRODUCTDESCRIPTION).toHaveLength(125);
    expect(p).not.toHaveProperty('DS_MERCHANT_TITULAR');
    expect(p).not.toHaveProperty('DS_MERCHANT_MERCHANTURL');
    const q = parametrosEnlace(COMERCIO, { pedido: '0042AB12CD34', importe: 1, descripcion: 'd', caducaEl: new Date(), titular: 'T', urlNotificacion: 'https://a.b/c' });
    expect(q.DS_MERCHANT_TITULAR).toBe('T');
    expect(q.DS_MERCHANT_MERCHANTURL).toBe('https://a.b/c');
    expect(() => parametrosEnlace(COMERCIO, { pedido: 'mal', importe: 1, descripcion: 'd', caducaEl: new Date() })).toThrow(/pedido/);
    expect(() => parametrosEnlace(COMERCIO, { pedido: '0042AB12CD34', importe: -1, descripcion: 'd', caducaEl: new Date() })).toThrow(/Importe/);
  });
  it('el sobre firmado se puede leer de vuelta', async () => {
    const s = await sobreFirmado(COMERCIO, { DS_MERCHANT_ORDER: '0042AB12CD34', DS_MERCHANT_AMOUNT: '5' });
    expect(s.Ds_SignatureVersion).toBe('HMAC_SHA256_V1');
    expect(decodificaParametros(s.Ds_MerchantParameters)).toEqual({ DS_MERCHANT_ORDER: '0042AB12CD34', DS_MERCHANT_AMOUNT: '5' });
    expect(s.Ds_Signature).toBe(firmaOpenSsl(CLAVE, '0042AB12CD34', s.Ds_MerchantParameters));
  });
  it('decodificaParametros: solo objetos JSON', () => {
    expect(decodificaParametros(Buffer.from('[1]').toString('base64'))).toBeNull();
    expect(decodificaParametros(Buffer.from('no json').toString('base64'))).toBeNull();
    expect(decodificaParametros('¡!')).toBeNull();
  });
});

describe('leer lo que contesta Redsys', () => {
  const firmado = async (param: Record<string, string>) => {
    const b64 = codificaParametros(param);
    return { Ds_SignatureVersion: 'HMAC_SHA256_V1', Ds_MerchantParameters: b64, Ds_Signature: firmaOpenSsl(CLAVE, param.Ds_Order ?? '', b64) };
  };
  it('una respuesta bien firmada', async () => {
    const r = await leeRespuesta(COMERCIO, await firmado({ Ds_Order: '0042AB12CD34', Ds_Response: '9998' }));
    expect(r).toEqual({ ok: true, pedido: '0042AB12CD34', parametros: { Ds_Order: '0042AB12CD34', Ds_Response: '9998' } });
  });
  it('la firma «url» de las notificaciones también vale', async () => {
    const s = await firmado({ Ds_Order: '0042AB12CD34' });
    s.Ds_Signature = s.Ds_Signature.replace(/\+/g, '-').replace(/\//g, '_');
    expect((await leeRespuesta(COMERCIO, s)).ok).toBe(true);
  });
  it('firma de otro pedido, errores de Redsys y formas raras', async () => {
    const s = await firmado({ Ds_Order: '0042AB12CD34' });
    expect(await leeRespuesta(COMERCIO, { ...s, Ds_Signature: firmaOpenSsl(CLAVE, '9999AAAAAAAA', s.Ds_MerchantParameters) }))
      .toEqual({ ok: false, motivo: 'firma' });
    expect(await leeRespuesta(COMERCIO, { errorCode: 'SIS0487' })).toEqual({ ok: false, motivo: 'error_redsys', codigo: 'SIS0487' });
    expect(await leeRespuesta(COMERCIO, null)).toEqual({ ok: false, motivo: 'forma' });
    expect(await leeRespuesta(COMERCIO, { Ds_MerchantParameters: 1 })).toEqual({ ok: false, motivo: 'forma' });
    expect(await leeRespuesta(COMERCIO, { Ds_MerchantParameters: '¡!', Ds_Signature: 'x' })).toEqual({ ok: false, motivo: 'forma' });
    expect(await leeRespuesta(COMERCIO, await firmado({ Ds_Response: '0' }))).toEqual({ ok: false, motivo: 'forma' });
  });
  it('resultadoRespuesta', () => {
    expect(resultadoRespuesta('0000')).toBe('autorizada');
    expect(resultadoRespuesta('99')).toBe('autorizada');
    expect(resultadoRespuesta('9998')).toBe('pendiente');
    expect(resultadoRespuesta('0184')).toBe('denegada');
    expect(resultadoRespuesta('')).toBe('denegada');
    expect(resultadoRespuesta(null)).toBe('denegada');
    expect(resultadoRespuesta('abc')).toBe('denegada');
  });
});

describe('la consulta SOAP', () => {
  it('el sobre lleva el pedido y la firma del elemento Version', async () => {
    const soap = await soapConsulta(COMERCIO, '0042AB12CD34');
    const xml = soap.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const version = xml.match(/<Version[\s\S]*<\/Version>/)![0];
    expect(version).toContain('<Ds_Order>0042AB12CD34</Ds_Order>');
    expect(version).toContain('<Ds_MerchantCode>999000001</Ds_MerchantCode>');
    expect(xml).toContain(`<Signature>${firmaOpenSsl(CLAVE, '0042AB12CD34', version)}</Signature>`);
    expect(soap).toContain('<web:consultaOperaciones><cadenaXML>&lt;Messages&gt;');
    await expect(soapConsulta(COMERCIO, 'mal')).rejects.toThrow(/pedido/);
  });
  const envuelve = (x: string) => `<r>${x.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</r>`;
  it('autorizada, con el importe en euros y el código', () => {
    expect(leeConsulta(envuelve('<Response><Ds_Amount>12100</Ds_Amount><Ds_Response>0000</Ds_Response><Ds_AuthorisationCode> 654321 </Ds_AuthorisationCode></Response>')))
      .toEqual({ estado: 'autorizada', codigo: '0000', autorizacion: '654321', importe: 121 });
    expect(leeConsulta('<Ds_Response>0000</Ds_Response>')).toEqual({ estado: 'autorizada', codigo: '0000', autorizacion: null, importe: null });
  });
  it('denegada, sin pagar (9998 o XML0024) e ilegible', () => {
    expect(leeConsulta('<Ds_Response>0184</Ds_Response>')).toEqual({ estado: 'denegada', codigo: '0184' });
    expect(leeConsulta('<Ds_Response>9998</Ds_Response>')).toEqual({ estado: 'sin_pagar' });
    expect(leeConsulta(envuelve('<Ds_ErrorCode>XML0024</Ds_ErrorCode>'))).toEqual({ estado: 'sin_pagar' });
    expect(leeConsulta('<CODIGO>SIS0042</CODIGO>')).toEqual({ estado: 'ilegible', codigo: 'SIS0042' });
    expect(leeConsulta('<html>mantenimiento</html>')).toEqual({ estado: 'ilegible', codigo: null });
  });
});
