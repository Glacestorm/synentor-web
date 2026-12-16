// El pago con tarjeta en synentor.com (16/12/2026): el TPV virtual de Creand, que es Redsys. APAGADO mientras no estén los
// secretos de Cloudflare REDSYS_COMERCIO, REDSYS_TERMINAL y REDSYS_CLAVE (y la variable REDSYS_ENTORNO = «produccion»;
// sin ella, el entorno de pruebas del banco). Nada de eso en el repositorio, que es público.
//
//   GET  /api/pago/estado   → {activo}: la web enseña los botones de pago solo si está encendido.
//   POST /api/pago/tarifa   → lo elegido en la calculadora. El importe se calcula AQUÍ con `calcula` (la tarifa publicada),
//                             nunca se toma del navegador. Pago anual: 12 cuotas; mensual: una. En Andorra, con el IGI;
//                             fuera, solo empresas con número de IVA y sin impuesto (inversión del sujeto pasivo; decisión
//                             de gerencia del 16/12/2026). Lo que pide propuesta, lo que no está disponible en el país y la
//                             implantación («desde») no se pagan aquí.
//   POST /api/pago/encargo  → un encargo con la referencia y el importe (impuestos incluidos) que le hemos dado al cliente.
//   POST /api/pago/aviso    → la notificación de Redsys (firma comprobada): un correo a la empresa con la marca «pago/1».
//
// Las dos primeras devuelven los tres campos firmados y la dirección de Redsys: el navegador los envía (redirección, el
// cliente teclea la tarjeta en la página del banco: aquí no pasa ningún dato de la tarjeta). Las cuotas siguientes: con
// «tarjeta», se pide a Redsys la referencia para los cargos recurrentes (COF; el banco tiene que tenerlo activado);
// con «sepa» o «transferencia», solo se apunta en el correo.
import type { Pais, Paquete, Seleccion } from '../src/lib/precios/calcula';
import { importeTarifa } from '../src/lib/precios/pagable';
import { PAISES } from '../src/lib/precios/disponibilidad';
import { MODULOS, type ModuloId } from '../src/lib/precios/tarifa';
import { origenPermitido } from '../src/lib/eventos';
import { esIdioma, ruta, type Idioma } from '../src/i18n/idiomas';
import { EMPRESA } from '../src/datos/empresa';
import {
  leeComercio, leeRespuesta, resultadoRespuesta, sobreFirmado, URL_REDIRECCION, type ComercioRedsys,
} from './redsys';
import type { Env } from './index';

export { importeTarifa };
export const FORMATO_PAGO = 'pago/1';
const CABECERA_PAGO = 'X-Synentor-Pago';
const MAX_CUERPO = 16 * 1024;
const MAX_EMPRESAS = 20;
const PAQUETES: readonly Paquete[] = ['ninguno', 'gestion', 'completo', 'obrador'];
const CUOTAS = ['tarjeta', 'sepa', 'transferencia'] as const;
type Cuotas = (typeof CUOTAS)[number];
const IDIOMA_REDSYS: Record<Idioma, string> = { es: '001', en: '002', ca: '003', fr: '004', de: '005', it: '007', pt: '009' };
const CORREO = /^[^\s@<>"]{1,64}@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const REFERENCIA = /^[A-Z0-9][A-Z0-9-]{2,29}$/;
const NRT = /^[A-Z]\d{6}[A-Z]$/;
const NIF_IVA = /^[A-Z]{2}[0-9A-Z]{2,13}$/;

export type ErrorPago = 'metodo' | 'origen' | 'datos' | 'propuesta' | 'apagado' | 'firma' | 'envio';
const responde = (status: number, cuerpo: Record<string, unknown>) =>
  Response.json(cuerpo, { status, headers: { 'Cache-Control': 'no-store' } });
const falla = (status: number, error: ErrorPago) => responde(status, { ok: false, error });
const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u001F\u007F-\u009F\u2028\u2029]+/g, ' ').trim().slice(0, max) : '');
const entero = (v: unknown, max: number) => (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= max ? v : null);

export function comercioDe(env: Env): ComercioRedsys | null {
  return leeComercio({ comercio: env.REDSYS_COMERCIO, terminal: env.REDSYS_TERMINAL, clave: env.REDSYS_CLAVE, entorno: env.REDSYS_ENTORNO });
}

/** Lo que manda el navegador, convertido en una selección de `calcula`. Cualquier cosa rara: null. */
export function leeSeleccion(v: unknown): Seleccion | null {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  const o = v as Record<string, unknown>;
  if (!(PAISES as readonly unknown[]).includes(o.pais) || (o.modalidad !== 'A' && o.modalidad !== 'B')) return null;
  if ((o.pago !== 'anual' && o.pago !== 'mensual') || typeof o.suite !== 'boolean') return null;
  if (!(PAQUETES as readonly unknown[]).includes(o.paquete)) return null;
  if (!Array.isArray(o.empresas) || o.empresas.length < 1 || o.empresas.length > MAX_EMPRESAS) return null;
  const empresas: Seleccion['empresas'] = [];
  for (const e of o.empresas) {
    if (!e || typeof e !== 'object' || Array.isArray(e)) return null;
    const x = e as Record<string, unknown>;
    if (!Array.isArray(x.modulos) || !x.modulos.every((m) => (MODULOS as readonly unknown[]).includes(m))) return null;
    const personas = entero(x.personas, 100_000);
    const tiendas = x.tiendas === undefined ? 1 : entero(x.tiendas, 1_000);
    if (personas === null || tiendas === null) return null;
    empresas.push({ modulos: [...new Set(x.modulos as ModuloId[])], personas, tiendas });
  }
  const usuarios = entero(o.usuarios, 10_000);
  const muvUsuarios = entero(o.muvUsuarios, 10_000);
  if (usuarios === null || muvUsuarios === null) return null;
  return {
    pais: o.pais as Pais, modalidad: o.modalidad, pago: o.pago, suite: o.suite, paquete: o.paquete as Paquete,
    empresas, usuarios, muvUsuarios,
  };
}

export interface Pagador { empresa: string; nif: string; correo: string }

/** Los datos de quien paga: una empresa, con su NRT (Andorra) o su número de IVA (fuera), y un correo. */
export function leePagador(v: unknown, pais: Pais | null): Pagador | null {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  const o = v as Record<string, unknown>;
  const empresa = texto(o.empresa, 160);
  const correo = texto(o.correo, 200);
  const nif = texto(o.nif, 40).toUpperCase().replace(/[\s.\-/]/g, '');
  if (empresa.length < 2 || !CORREO.test(correo)) return null;
  if (pais === 'AD' ? !NRT.test(nif) : pais !== null ? !NIF_IVA.test(nif) : !(NRT.test(nif) || NIF_IVA.test(nif))) return null;
  return { empresa, nif, correo };
}

/** Un número de pedido de Redsys: 4 cifras y 8 letras o cifras al azar. */
export function nuevoPedido(azar: (n: number) => Uint8Array = (n) => crypto.getRandomValues(new Uint8Array(n))): string {
  const a = azar(12);
  const cifras = Array.from(a.slice(0, 4), (b) => String(b % 10)).join('');
  const resto = Array.from(a.slice(4), (b) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
  return cifras + resto;
}

async function leeJson(request: Request): Promise<Record<string, unknown> | null> {
  if (Number(request.headers.get('Content-Length') ?? '0') > MAX_CUERPO) return null;
  const bruto = await request.text();
  if (new TextEncoder().encode(bruto).length > MAX_CUERPO) return null;
  try {
    const d = JSON.parse(bruto) as unknown;
    return d && typeof d === 'object' && !Array.isArray(d) ? (d as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

interface Operacion {
  centimos: number;
  descripcion: string;
  idioma: Idioma;
  recurrente: boolean;
  datos: Record<string, unknown>;
}

async function firmaOperacion(c: ComercioRedsys, origen: string, op: Operacion): Promise<Response> {
  const datos = JSON.stringify(op.datos);
  if (datos.length > 1000) return falla(400, 'propuesta');
  const pedido = nuevoPedido();
  const vuelta = (estado: string) => `${origen}${ruta('precios', op.idioma)}?pago=${estado}#pago`;
  const p: Record<string, string> = {
    DS_MERCHANT_MERCHANTCODE: c.comercio,
    DS_MERCHANT_TERMINAL: c.terminal,
    DS_MERCHANT_ORDER: pedido,
    DS_MERCHANT_AMOUNT: String(op.centimos),
    DS_MERCHANT_CURRENCY: '978',
    DS_MERCHANT_TRANSACTIONTYPE: '0',
    DS_MERCHANT_PRODUCTDESCRIPTION: op.descripcion.slice(0, 125),
    DS_MERCHANT_MERCHANTNAME: EMPRESA.razonSocial,
    DS_MERCHANT_CONSUMERLANGUAGE: IDIOMA_REDSYS[op.idioma],
    DS_MERCHANT_MERCHANTURL: `${origen}/api/pago/aviso`,
    DS_MERCHANT_URLOK: vuelta('ok'),
    DS_MERCHANT_URLKO: vuelta('ko'),
    DS_MERCHANT_MERCHANTDATA: datos,
  };
  if (op.recurrente) {
    // La primera de una serie de cuotas: Redsys devuelve una referencia para los cargos siguientes (COF recurrente).
    p.DS_MERCHANT_IDENTIFIER = 'REQUIRED';
    p.DS_MERCHANT_COF_INI = 'S';
    p.DS_MERCHANT_COF_TYPE = 'R';
  }
  const sobre = await sobreFirmado(c, p);
  return responde(200, { ok: true, url: URL_REDIRECCION[c.entorno], campos: sobre, importe: op.centimos / 100, pedido });
}

export async function atiendePago(request: Request, env: Env, url: URL): Promise<Response> {
  const c = comercioDe(env);
  if (url.pathname === '/api/pago/estado') return responde(200, { activo: c !== null });
  if (url.pathname === '/api/pago/aviso') return atiendeAviso(request, env, c);
  if (request.method !== 'POST') return falla(405, 'metodo');
  if (!origenPermitido(request.headers.get('Origin'), request.headers.get('Referer'))) return falla(403, 'origen');
  if (!c) return falla(503, 'apagado');
  const d = await leeJson(request);
  if (!d || d.condiciones !== true) return falla(400, 'datos');
  const idioma: Idioma = esIdioma(texto(d.idioma, 2)) ? (texto(d.idioma, 2) as Idioma) : 'ca';

  if (url.pathname === '/api/pago/tarifa') {
    const sel = leeSeleccion(d.seleccion);
    if (!sel) return falla(400, 'datos');
    const pagador = leePagador(d.pagador, sel.pais);
    const cuotas = (CUOTAS as readonly unknown[]).includes(d.cuotas) ? (d.cuotas as Cuotas) : null;
    if (!pagador || !cuotas) return falla(400, 'datos');
    const imp = importeTarifa(sel);
    if (!imp) return falla(400, 'propuesta');
    const modulos = sel.empresas.map((e) => e.modulos.join('+') || 'base').join('|');
    return firmaOperacion(c, url.origin, {
      centimos: imp.centimos, idioma, recurrente: cuotas === 'tarjeta',
      descripcion: `Synentor · ${sel.pago === 'anual' ? 'cuota anual' : 'cuota mensual'}`,
      datos: {
        t: 'tarifa', pa: sel.pais, pg: sel.pago, pq: sel.paquete, md: sel.modalidad, su: sel.suite, u: sel.usuarios,
        mu: sel.muvUsuarios, m: modulos, pe: sel.empresas.map((e) => e.personas), ti: sel.empresas.map((e) => e.tiendas),
        q: cuotas, e: pagador.empresa, n: pagador.nif, c: pagador.correo, i: idioma,
      },
    });
  }
  if (url.pathname === '/api/pago/encargo') {
    const referencia = texto(d.referencia, 30).toUpperCase();
    const importe = typeof d.importe === 'number' ? d.importe : Number.NaN;
    const centimos = Math.round(importe * 100);
    const pagador = leePagador(d.pagador, null);
    if (!REFERENCIA.test(referencia) || !Number.isFinite(importe) || Math.abs(centimos - importe * 100) > 1e-6
        || centimos < 100 || centimos > 10_000_000 || !pagador) return falla(400, 'datos');
    return firmaOperacion(c, url.origin, {
      centimos, idioma, recurrente: false, descripcion: `Synentor · encargo ${referencia}`,
      datos: { t: 'encargo', r: referencia, e: pagador.empresa, n: pagador.nif, c: pagador.correo, i: idioma },
    });
  }
  return falla(404, 'datos');
}

// ── La notificación de Redsys ─────────────────────────────────────────────────────────────────────────────────────
const valor = (v: unknown) => (v === undefined || v === null ? '' : String(v).replace(/[\u0000-\u001F\u007F-\u009F\u2028\u2029]+/g, ' ').trim());

/** El correo a la empresa por un pago autorizado: el bloque fijo «pago/1» primero (lo lee la máquina) y luego legible. */
export function componeAvisoPago(param: Record<string, unknown>) {
  let datos: Record<string, unknown> = {};
  try {
    const d = JSON.parse(decodeURIComponent(valor(param.Ds_MerchantData))) as unknown;
    if (d && typeof d === 'object' && !Array.isArray(d)) datos = d as Record<string, unknown>;
  } catch { /* sin datos legibles: el pago se avisa igual */ }
  const centimos = Number(valor(param.Ds_Amount));
  const importe = Number.isFinite(centimos) ? (centimos / 100).toFixed(2) : '';
  const campos: [string, string][] = [
    ['tipo', valor(datos.t)],
    ['pedido', valor(param.Ds_Order)],
    ['importe', importe],
    ['autorizacion', valor(param.Ds_AuthorisationCode)],
    ['referencia_cuotas', valor(param.Ds_Merchant_Identifier)],
    ['cuotas', valor(datos.q)],
    ['encargo', valor(datos.r)],
    ['empresa', valor(datos.e)],
    ['nif', valor(datos.n)],
    ['correo', valor(datos.c)],
    ['pais', valor(datos.pa)],
    ['seleccion', datos.t === 'tarifa' ? JSON.stringify({ ...datos, e: undefined, n: undefined, c: undefined }) : ''],
  ];
  const bloque = ['--- pago ---', ...campos.map(([k, v]) => (v ? `${k}: ${v}` : `${k}:`)), '--- fin ---'];
  const legible = [
    'Pago con tarjeta autorizado en synentor.com (Redsys).',
    '',
    `Importe: ${importe} €`,
    datos.t === 'encargo' ? `Encargo: ${valor(datos.r)}` : `Tarifa: pago ${valor(datos.pg)}, cuotas siguientes por ${valor(datos.q)}`,
    `Empresa: ${valor(datos.e)} (${valor(datos.n)})`,
    '',
    'Falta emitir la factura en el ERP y, si las cuotas siguientes son con tarjeta, apuntar la referencia en la suscripción.',
  ];
  const correoCliente = valor(datos.c);
  return {
    from: 'Web Synentor <web@synentor.com>',
    to: [EMPRESA.correo],
    ...(CORREO.test(correoCliente) ? { reply_to: correoCliente } : {}),
    subject: `Web · Pago con tarjeta · ${importe} € · ${valor(param.Ds_Order)}`.slice(0, 150),
    headers: { [CABECERA_PAGO]: FORMATO_PAGO },
    text: [...bloque, '', ...legible].join('\n'),
  };
}

export type EnviaAviso = (env: Env, correo: ReturnType<typeof componeAvisoPago>) => Promise<void>;
export const enviaAvisoPago: EnviaAviso = async (env, correo) => {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(correo),
  });
  if (!r.ok) throw new Error(`El proveedor del correo ha contestado ${r.status}`);
};

export async function atiendeAviso(request: Request, env: Env, c: ComercioRedsys | null, envia: EnviaAviso = enviaAvisoPago): Promise<Response> {
  if (request.method !== 'POST') return falla(405, 'metodo');
  if (!c) return falla(503, 'apagado');
  if (Number(request.headers.get('Content-Length') ?? '0') > MAX_CUERPO) return falla(400, 'datos');
  let cuerpo: Record<string, string>;
  try {
    const bruto = await request.text();
    if (bruto.length > MAX_CUERPO) return falla(400, 'datos');
    cuerpo = Object.fromEntries(new URLSearchParams(bruto));
  } catch {
    return falla(400, 'datos');
  }
  const leida = await leeRespuesta(c, cuerpo);
  if (!leida.ok) {
    console.error(`pago: aviso de Redsys rechazado (${leida.motivo})`);
    return falla(400, 'firma');
  }
  // Solo los pagos autorizados llegan por correo; un intento denegado no hace falta que lo mire nadie.
  if (resultadoRespuesta(leida.parametros.Ds_Response) !== 'autorizada') return responde(200, { ok: true });
  if (!env.RESEND_API_KEY) {
    console.error(`pago: pedido ${leida.pedido} autorizado y sin la clave del correo para avisar`);
    return falla(502, 'envio');
  }
  try {
    await envia(env, componeAvisoPago(leida.parametros));
  } catch {
    console.error(`pago: pedido ${leida.pedido} autorizado y el correo a la empresa no ha salido`);
    return falla(502, 'envio');
  }
  return responde(200, { ok: true });
}
