// Redsys (TPV virtual de los bancos andorranos y españoles: Creand, MoraBanc…): la firma HMAC_SHA256_V1, los parámetros y
// el enlace de pago por REST («Paygold», tipo de operación F). VE10, 16/12/2026.
//
// Sin dependencias ni API de Deno: el mismo fichero sirve en las funciones de borde del ERP, en las pruebas de vitest y en
// el Worker de synentor.com (que lleva una copia literal: si cambia aquí, cambia allí; lo vigila una prueba de cada lado
// con los mismos vectores).
//
// LA FIRMA (manual de Redsys «Conexión por REST», HMAC SHA256):
//   1. la clave del comercio (base64, 24 bytes) cifra con 3DES-CBC, IV de ceros y relleno de ceros, el número de pedido:
//      sale la clave de ESA operación;
//   2. HMAC-SHA256 con esa clave sobre el texto de Ds_MerchantParameters (el base64, tal cual);
//   3. el resultado, en base64 (en las notificaciones por POST, base64 «url»: «-» y «_»).
// WebCrypto no trae 3DES: va aquí, comprobado contra OpenSSL (des-ede3-cbc) en las pruebas.

// ── base64 ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

export function aBase64(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes[i], b = bytes[i + 1], c = bytes[i + 2];
    const n = (a << 16) | ((b ?? 0) << 8) | (c ?? 0);
    s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + (b === undefined ? '=' : B64[(n >> 6) & 63]) + (c === undefined ? '=' : B64[n & 63]);
  }
  return s;
}

/** Lee base64 normal o «url» (con o sin «=»). Lo que no es base64 da null. */
export function deBase64(texto: string): Uint8Array | null {
  const t = texto.replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
  if (!/^[A-Za-z0-9+/]*$/.test(t) || t.length % 4 === 1) return null;
  const out: number[] = [];
  let buf = 0, bits = 0;
  for (const ch of t) {
    buf = (buf << 6) | B64.indexOf(ch);
    bits += 6;
    if (bits >= 8) { bits -= 8; out.push((buf >> bits) & 255); }
  }
  return new Uint8Array(out);
}

const utf8 = (s: string) => new TextEncoder().encode(s);

// ── DES / 3DES (EDE, CBC, IV de ceros, sin relleno PKCS) ─────────────────────────────────────────────────────────────
const PC1 = [57, 49, 41, 33, 25, 17, 9, 1, 58, 50, 42, 34, 26, 18, 10, 2, 59, 51, 43, 35, 27, 19, 11, 3, 60, 52, 44, 36,
  63, 55, 47, 39, 31, 23, 15, 7, 62, 54, 46, 38, 30, 22, 14, 6, 61, 53, 45, 37, 29, 21, 13, 5, 28, 20, 12, 4];
const PC2 = [14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4, 26, 8, 16, 7, 27, 20, 13, 2, 41, 52, 31, 37, 47,
  55, 30, 40, 51, 45, 33, 48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32];
const GIROS = [1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1];
const IP = [58, 50, 42, 34, 26, 18, 10, 2, 60, 52, 44, 36, 28, 20, 12, 4, 62, 54, 46, 38, 30, 22, 14, 6, 64, 56, 48, 40,
  32, 24, 16, 8, 57, 49, 41, 33, 25, 17, 9, 1, 59, 51, 43, 35, 27, 19, 11, 3, 61, 53, 45, 37, 29, 21, 13, 5, 63, 55, 47,
  39, 31, 23, 15, 7];
const FP = [40, 8, 48, 16, 56, 24, 64, 32, 39, 7, 47, 15, 55, 23, 63, 31, 38, 6, 46, 14, 54, 22, 62, 30, 37, 5, 45, 13,
  53, 21, 61, 29, 36, 4, 44, 12, 52, 20, 60, 28, 35, 3, 43, 11, 51, 19, 59, 27, 34, 2, 42, 10, 50, 18, 58, 26, 33, 1, 41,
  9, 49, 17, 57, 25];
const E = [32, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 8, 9, 10, 11, 12, 13, 12, 13, 14, 15, 16, 17, 16, 17, 18, 19, 20, 21, 20,
  21, 22, 23, 24, 25, 24, 25, 26, 27, 28, 29, 28, 29, 30, 31, 32, 1];
const P = [16, 7, 20, 21, 29, 12, 28, 17, 1, 15, 23, 26, 5, 18, 31, 10, 2, 8, 24, 14, 32, 27, 3, 9, 19, 13, 30, 6, 22, 11,
  4, 25];
const S = [
  [14, 4, 13, 1, 2, 15, 11, 8, 3, 10, 6, 12, 5, 9, 0, 7, 0, 15, 7, 4, 14, 2, 13, 1, 10, 6, 12, 11, 9, 5, 3, 8, 4, 1, 14, 8, 13, 6, 2, 11, 15, 12, 9, 7, 3, 10, 5, 0, 15, 12, 8, 2, 4, 9, 1, 7, 5, 11, 3, 14, 10, 0, 6, 13],
  [15, 1, 8, 14, 6, 11, 3, 4, 9, 7, 2, 13, 12, 0, 5, 10, 3, 13, 4, 7, 15, 2, 8, 14, 12, 0, 1, 10, 6, 9, 11, 5, 0, 14, 7, 11, 10, 4, 13, 1, 5, 8, 12, 6, 9, 3, 2, 15, 13, 8, 10, 1, 3, 15, 4, 2, 11, 6, 7, 12, 0, 5, 14, 9],
  [10, 0, 9, 14, 6, 3, 15, 5, 1, 13, 12, 7, 11, 4, 2, 8, 13, 7, 0, 9, 3, 4, 6, 10, 2, 8, 5, 14, 12, 11, 15, 1, 13, 6, 4, 9, 8, 15, 3, 0, 11, 1, 2, 12, 5, 10, 14, 7, 1, 10, 13, 0, 6, 9, 8, 7, 4, 15, 14, 3, 11, 5, 2, 12],
  [7, 13, 14, 3, 0, 6, 9, 10, 1, 2, 8, 5, 11, 12, 4, 15, 13, 8, 11, 5, 6, 15, 0, 3, 4, 7, 2, 12, 1, 10, 14, 9, 10, 6, 9, 0, 12, 11, 7, 13, 15, 1, 3, 14, 5, 2, 8, 4, 3, 15, 0, 6, 10, 1, 13, 8, 9, 4, 5, 11, 12, 7, 2, 14],
  [2, 12, 4, 1, 7, 10, 11, 6, 8, 5, 3, 15, 13, 0, 14, 9, 14, 11, 2, 12, 4, 7, 13, 1, 5, 0, 15, 10, 3, 9, 8, 6, 4, 2, 1, 11, 10, 13, 7, 8, 15, 9, 12, 5, 6, 3, 0, 14, 11, 8, 12, 7, 1, 14, 2, 13, 6, 15, 0, 9, 10, 4, 5, 3],
  [12, 1, 10, 15, 9, 2, 6, 8, 0, 13, 3, 4, 14, 7, 5, 11, 10, 15, 4, 2, 7, 12, 9, 5, 6, 1, 13, 14, 0, 11, 3, 8, 9, 14, 15, 5, 2, 8, 12, 3, 7, 0, 4, 10, 1, 13, 11, 6, 4, 3, 2, 12, 9, 5, 15, 10, 11, 14, 1, 7, 6, 0, 8, 13],
  [4, 11, 2, 14, 15, 0, 8, 13, 3, 12, 9, 7, 5, 10, 6, 1, 13, 0, 11, 7, 4, 9, 1, 10, 14, 3, 5, 12, 2, 15, 8, 6, 1, 4, 11, 13, 12, 3, 7, 14, 10, 15, 6, 8, 0, 5, 9, 2, 6, 11, 13, 8, 1, 4, 10, 7, 9, 5, 0, 15, 14, 2, 3, 12],
  [13, 2, 8, 4, 6, 15, 11, 1, 10, 9, 3, 14, 5, 0, 12, 7, 1, 15, 13, 8, 10, 3, 7, 4, 12, 5, 6, 11, 0, 14, 9, 2, 7, 11, 4, 1, 9, 12, 14, 2, 0, 6, 10, 13, 15, 3, 5, 8, 2, 1, 14, 7, 4, 10, 8, 13, 15, 12, 9, 0, 3, 5, 6, 11],
];

const aBits = (b: Uint8Array): number[] => Array.from(b, (x) => [7, 6, 5, 4, 3, 2, 1, 0].map((i) => (x >> i) & 1)).flat();
const deBits = (bits: number[]): Uint8Array => {
  const out = new Uint8Array(bits.length / 8);
  bits.forEach((v, i) => { out[i >> 3] |= v << (7 - (i & 7)); });
  return out;
};
const permuta = (bits: number[], tabla: number[]) => tabla.map((i) => bits[i - 1]);

function subclaves(clave8: Uint8Array): number[][] {
  const k = permuta(aBits(clave8), PC1);
  let c = k.slice(0, 28), d = k.slice(28);
  return GIROS.map((g) => {
    c = [...c.slice(g), ...c.slice(0, g)];
    d = [...d.slice(g), ...d.slice(0, g)];
    return permuta([...c, ...d], PC2);
  });
}

function bloqueDes(bloque: Uint8Array, ks: number[][], descifra: boolean): Uint8Array {
  const b = permuta(aBits(bloque), IP);
  let l = b.slice(0, 32), r = b.slice(32);
  for (let ronda = 0; ronda < 16; ronda++) {
    const k = ks[descifra ? 15 - ronda : ronda];
    const x = permuta(r, E).map((v, i) => v ^ k[i]);
    const s: number[] = [];
    for (let j = 0; j < 8; j++) {
      const t = x.slice(j * 6, j * 6 + 6);
      const v = S[j][(t[0] << 5) | (t[5] << 4) | (t[1] << 3) | (t[2] << 2) | (t[3] << 1) | t[4]];
      s.push((v >> 3) & 1, (v >> 2) & 1, (v >> 1) & 1, v & 1);
    }
    const f = permuta(s, P);
    [l, r] = [r, l.map((v, i) => v ^ f[i])];
  }
  return deBits(permuta([...r, ...l], FP));
}

/** 3DES-EDE en CBC con IV de ceros; el texto se rellena con ceros hasta un múltiplo de 8 (como hace Redsys). */
export function tripleDesCbcCeros(clave24: Uint8Array, datos: Uint8Array): Uint8Array {
  if (clave24.length !== 24) throw new Error('La clave 3DES tiene que tener 24 bytes');
  const [k1, k2, k3] = [0, 8, 16].map((o) => subclaves(clave24.slice(o, o + 8)));
  const largo = Math.max(8, Math.ceil(datos.length / 8) * 8);
  const entrada = new Uint8Array(largo);
  entrada.set(datos);
  const salida = new Uint8Array(largo);
  let previo: Uint8Array = new Uint8Array(8);
  for (let o = 0; o < largo; o += 8) {
    const x = entrada.slice(o, o + 8).map((v, i) => v ^ previo[i]);
    const y = bloqueDes(bloqueDes(bloqueDes(x, k1, false), k2, true), k3, false);
    salida.set(y, o);
    previo = y;
  }
  return salida;
}

// ── La firma de Redsys ───────────────────────────────────────────────────────────────────────────────────────────────
async function hmacSha256(clave: Uint8Array, texto: string): Promise<Uint8Array> {
  const k = await crypto.subtle.importKey('raw', clave.slice().buffer as ArrayBuffer, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, utf8(texto).slice().buffer as ArrayBuffer));
}

/** La firma de unos Ds_MerchantParameters para un pedido, en base64 normal. Clave que no es base64 de 24 bytes: error. */
export async function firmaRedsys(claveComercioB64: string, pedido: string, parametrosB64: string): Promise<string> {
  const clave = deBase64(claveComercioB64.trim());
  if (!clave || clave.length !== 24) throw new Error('La clave del comercio de Redsys no es válida (base64 de 24 bytes)');
  const derivada = tripleDesCbcCeros(clave, utf8(pedido));
  return aBase64(await hmacSha256(derivada, parametrosB64));
}

/** Compara dos firmas sin fijarse en si vienen en base64 normal o «url», en tiempo constante. */
export function mismaFirma(a: string, b: string): boolean {
  const x = deBase64(a), y = deBase64(b);
  if (!x || !y || x.length !== y.length || x.length === 0) return false;
  let d = 0;
  for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i];
  return d === 0;
}

export const codificaParametros = (p: Record<string, string>): string => aBase64(utf8(JSON.stringify(p)));

export function decodificaParametros(b64: string): Record<string, unknown> | null {
  const bytes = deBase64(b64);
  if (!bytes) return null;
  try {
    const v = JSON.parse(new TextDecoder().decode(bytes));
    return v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

// ── Datos de la operación ────────────────────────────────────────────────────────────────────────────────────────────
export type EntornoRedsys = 'pruebas' | 'produccion';

export function entornoRedsys(valor: string | undefined | null): EntornoRedsys {
  return (valor ?? '').trim().toLowerCase() === 'produccion' ? 'produccion' : 'pruebas';
}

export const URL_REST: Record<EntornoRedsys, string> = {
  pruebas: 'https://sis-t.redsys.es:25443/sis/rest/trataPeticionREST',
  produccion: 'https://sis.redsys.es/sis/rest/trataPeticionREST',
};

/** El formulario de pago por redirección (la web: el navegador del cliente envía allí los tres campos). */
export const URL_REDIRECCION: Record<EntornoRedsys, string> = {
  pruebas: 'https://sis-t.redsys.es:25443/sis/realizarPago',
  produccion: 'https://sis.redsys.es/sis/realizarPago',
};

export interface ComercioRedsys { comercio: string; terminal: string; clave: string; entorno: EntornoRedsys }

/**
 * Lee el comercio de las variables (secretos). Devuelve null si falta algo o no tiene forma: así el cobro se queda apagado
 * en vez de mandar a Redsys algo que no puede salir bien. Comercio: 9 cifras (FUC); terminal: 1 a 3 cifras.
 */
export function leeComercio(v: { comercio?: string | null; terminal?: string | null; clave?: string | null; entorno?: string | null }): ComercioRedsys | null {
  const comercio = (v.comercio ?? '').trim();
  const terminal = (v.terminal ?? '').trim();
  const clave = (v.clave ?? '').trim();
  if (!/^\d{9}$/.test(comercio) || !/^\d{1,3}$/.test(terminal)) return null;
  const k = deBase64(clave);
  if (!k || k.length !== 24) return null;
  return { comercio, terminal: String(Number(terminal)), clave, entorno: entornoRedsys(v.entorno) };
}

/** Un número de pedido de Redsys: 4 cifras al principio y 12 caracteres alfanuméricos en total. */
export function pedidoValido(pedido: string): boolean {
  return /^\d{4}[0-9A-Za-z]{8}$/.test(pedido);
}

/** Céntimos enteros, de 1 céntimo a 99.999.999,99 €; cualquier otra cosa, null. */
export function centimos(importe: number): string | null {
  if (!Number.isFinite(importe)) return null;
  const c = Math.round(importe * 100);
  if (c < 1 || c > 9_999_999_999 || Math.abs(c - importe * 100) > 1e-6) return null;
  return String(c);
}

export interface OperacionEnlace {
  pedido: string;
  importe: number;
  descripcion: string;
  titular?: string | null;
  caducaEl: Date;
  urlNotificacion?: string | null;
}

const fechaPaygold = (d: Date) => {
  const p = (n: number, l = 2) => String(n).padStart(l, '0');
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}-${p(d.getUTCHours())}.${p(d.getUTCMinutes())}.${p(d.getUTCSeconds())}.000`;
};

/** Los parámetros de un enlace de pago (Paygold, tipo F) sin correo ni móvil: Redsys solo devuelve el enlace. */
export function parametrosEnlace(c: ComercioRedsys, op: OperacionEnlace): Record<string, string> {
  if (!pedidoValido(op.pedido)) throw new Error('Número de pedido no válido');
  const importe = centimos(op.importe);
  if (!importe) throw new Error('Importe no válido');
  const p: Record<string, string> = {
    DS_MERCHANT_MERCHANTCODE: c.comercio,
    DS_MERCHANT_TERMINAL: c.terminal,
    DS_MERCHANT_ORDER: op.pedido,
    DS_MERCHANT_AMOUNT: importe,
    DS_MERCHANT_CURRENCY: '978',
    DS_MERCHANT_TRANSACTIONTYPE: 'F',
    DS_MERCHANT_PRODUCTDESCRIPTION: op.descripcion.slice(0, 125),
    DS_MERCHANT_P2F_EXPIRYDATE: fechaPaygold(op.caducaEl),
  };
  if (op.titular) p.DS_MERCHANT_TITULAR = op.titular.slice(0, 60);
  if (op.urlNotificacion) p.DS_MERCHANT_MERCHANTURL = op.urlNotificacion;
  return p;
}

export interface Sobre { Ds_SignatureVersion: 'HMAC_SHA256_V1'; Ds_MerchantParameters: string; Ds_Signature: string }

export async function sobreFirmado(c: ComercioRedsys, parametros: Record<string, string>): Promise<Sobre> {
  const b64 = codificaParametros(parametros);
  return { Ds_SignatureVersion: 'HMAC_SHA256_V1', Ds_MerchantParameters: b64, Ds_Signature: await firmaRedsys(c.clave, parametros.DS_MERCHANT_ORDER, b64) };
}

export type RespuestaLeida =
  | { ok: true; parametros: Record<string, unknown>; pedido: string }
  | { ok: false; motivo: 'error_redsys'; codigo: string }
  | { ok: false; motivo: 'firma' | 'forma' };

/**
 * Lee una respuesta (REST) o una notificación (POST) de Redsys y comprueba la firma con el pedido que viene DENTRO de los
 * parámetros. Un {errorCode} de Redsys sale como error_redsys con su código (SIS0xxx).
 */
export async function leeRespuesta(c: ComercioRedsys, cuerpo: unknown): Promise<RespuestaLeida> {
  if (!cuerpo || typeof cuerpo !== 'object') return { ok: false, motivo: 'forma' };
  const r = cuerpo as Record<string, unknown>;
  if (typeof r.errorCode === 'string' && r.errorCode) return { ok: false, motivo: 'error_redsys', codigo: r.errorCode.slice(0, 20) };
  const b64 = r.Ds_MerchantParameters, firma = r.Ds_Signature;
  if (typeof b64 !== 'string' || typeof firma !== 'string') return { ok: false, motivo: 'forma' };
  const parametros = decodificaParametros(b64);
  if (!parametros) return { ok: false, motivo: 'forma' };
  const pedido = String(parametros.Ds_Order ?? parametros.DS_ORDER ?? '');
  if (!pedido) return { ok: false, motivo: 'forma' };
  const esperada = await firmaRedsys(c.clave, pedido, b64);
  if (!mismaFirma(esperada, firma)) return { ok: false, motivo: 'firma' };
  return { ok: true, parametros, pedido };
}

/**
 * Qué dice Ds_Response: 0000-0099 autorizada; 9998 = enlace creado, aún sin pagar (Paygold); 0900 devolución o
 * confirmación aceptada; lo demás, denegada.
 */
export function resultadoRespuesta(codigo: unknown): 'autorizada' | 'pendiente' | 'denegada' {
  const n = Number(String(codigo ?? '').trim());
  if (!Number.isInteger(n) || String(codigo ?? '').trim() === '') return 'denegada';
  if (n >= 0 && n <= 99) return 'autorizada';
  if (n === 9998) return 'pendiente';
  return 'denegada';
}

// ── La consulta de una operación (servicio SOAP «SerClsWSConsulta», consultaOperaciones) ─────────────────────────────
// La instalación del ERP no está abierta a Internet: Redsys no puede avisarla cuando el cliente paga. Por eso el ERP
// PREGUNTA (al abrir los cobros y con «Consultar estado»). La firma es la de siempre, sobre el elemento <Version> tal cual.
// ⚠️ La forma del mensaje sigue el manual de consultas de Redsys; se comprueba con el entorno de pruebas del banco el día
// que haya comercio y terminal. Mientras, el cobro se puede confirmar a mano con el código de autorización.
export const URL_CONSULTA: Record<EntornoRedsys, string> = {
  pruebas: 'https://sis-t.redsys.es:25443/apl02/services/SerClsWSConsulta',
  produccion: 'https://sis.redsys.es/apl02/services/SerClsWSConsulta',
};

const escapaXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** El sobre SOAP de la consulta de un pedido (operaciones de tipo 0, autorización: la que hace el cliente al pagar). */
export async function soapConsulta(c: ComercioRedsys, pedido: string): Promise<string> {
  if (!pedidoValido(pedido)) throw new Error('Número de pedido no válido');
  const version = `<Version Ds_Version="0.0"><Message><Transaction><Ds_MerchantCode>${c.comercio}</Ds_MerchantCode>`
    + `<Ds_Terminal>${c.terminal}</Ds_Terminal><Ds_Order>${pedido}</Ds_Order><Ds_TransactionType>0</Ds_TransactionType>`
    + `</Transaction></Message></Version>`;
  const firma = await firmaRedsys(c.clave, pedido, version);
  const mensaje = `<Messages>${version}<Signature>${firma}</Signature><SignatureVersion>HMAC_SHA256_V1</SignatureVersion></Messages>`;
  return '<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:web="http://webservices.apl02.redsys.es">'
    + '<soapenv:Header/><soapenv:Body><web:consultaOperaciones><cadenaXML>' + escapaXml(mensaje)
    + '</cadenaXML></web:consultaOperaciones></soapenv:Body></soapenv:Envelope>';
}

export type ResultadoConsulta =
  | { estado: 'autorizada'; codigo: string; autorizacion: string | null; importe: number | null }
  | { estado: 'denegada'; codigo: string }
  | { estado: 'sin_pagar' }
  | { estado: 'ilegible'; codigo: string | null };

const desescapa = (s: string) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const etiqueta = (xml: string, nombre: string) => {
  const m = xml.match(new RegExp(`<${nombre}>\\s*([^<]*?)\\s*</${nombre}>`));
  return m ? m[1] : null;
};

/**
 * Lee la respuesta de la consulta. Sin <Response> de la operación (Redsys contesta con un código de error, como XML0024
 * = no hay operaciones), el pedido está sin pagar. Una operación con Ds_Response 0000-0099 está autorizada; con otro
 * código, denegada. El importe sale en euros si viene.
 */
export function leeConsulta(respuesta: string): ResultadoConsulta {
  const xml = desescapa(respuesta);
  const codigoError = etiqueta(xml, 'Ds_ErrorCode') ?? etiqueta(xml, 'CODIGO');
  const ds = etiqueta(xml, 'Ds_Response');
  if (ds === null) {
    if (codigoError && /^XML0024$/.test(codigoError)) return { estado: 'sin_pagar' };
    return { estado: 'ilegible', codigo: codigoError ? codigoError.slice(0, 20) : null };
  }
  const r = resultadoRespuesta(ds);
  if (r === 'autorizada') {
    const c = Number(etiqueta(xml, 'Ds_Amount'));
    return {
      estado: 'autorizada', codigo: ds.slice(0, 10),
      autorizacion: (etiqueta(xml, 'Ds_AuthorisationCode') ?? '').trim().slice(0, 20) || null,
      importe: Number.isFinite(c) && c > 0 ? c / 100 : null,
    };
  }
  if (r === 'pendiente') return { estado: 'sin_pagar' };
  return { estado: 'denegada', codigo: ds.slice(0, 10) };
}
