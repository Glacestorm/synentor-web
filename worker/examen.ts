// El examen público de una web (docs/EXAMEN-WEB.md):
//   POST /api/examen          → la nota y los tres primeros arreglos, al momento.
//   POST /api/examen/informe  → repite el examen y lo manda entero por correo a quien lo pide.
// Cualquiera puede llamar: cada petición lleva el origen de la web, el límite por visitante (worker/limite.ts) y la comprobación
// antirrobot. El dominio y el resultado no se guardan ni se escriben en los registros. «Enviado» solo si el correo lo confirma.
import { EMPRESA } from '../src/datos/empresa';
import { TEXTOS_EXAMEN } from '../src/i18n/examen/pagina';
import { esIdioma, ruta, type Idioma } from '../src/i18n/idiomas';
import { rellena } from '../src/i18n/rellena';
import { limpiaDominio } from '../src/lib/examen/dominio';
import { notaDe } from '../src/lib/examen/nota';
import { filas, motivoWeb, type Fila } from '../src/lib/examen/textos';
import { origenPermitido } from '../src/lib/eventos';
import { etiquetaLocal } from '../src/lib/formato';
import { enviaCorreo, verificaTurnstile, type Mensaje } from './correo';
import { cuentaEvento } from './evento';
import { examina, type Examen } from './examina';
import type { Env } from './index';

const MAX_CUERPO = 8 * 1024;
const CORREO = /^[^\s@<>"]{1,64}@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const ARREGLOS = 3;

export type FalloExamen = 'metodo' | 'origen' | 'datos' | 'dominio' | 'robot' | 'servicio';
const ESTADO: Record<FalloExamen, number> = { metodo: 405, origen: 403, datos: 400, dominio: 400, robot: 403, servicio: 502 };
const json = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { 'Cache-Control': 'no-store' } });
const falla = (error: FalloExamen) => json({ ok: false, error }, ESTADO[error]);
const texto = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

export interface CorreoInforme {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  text: string;
  html: string;
}
export interface Dependencias {
  examina: (dominio: string) => Promise<Examen>;
  verificaTurnstile: (secreto: string, token: string, ip: string | null) => Promise<boolean>;
  enviaCorreo: (env: Env, m: Mensaje) => Promise<void>;
  enviaInforme: (env: Env, c: CorreoInforme) => Promise<void>;
  ahora: () => Date;
}

/** Lo que ve la página: nada que no esté en pantalla. */
export interface Resultado {
  ok: true;
  dominio: string;
  /** De 0 a 10, ya escrita en el idioma de la página; vacía si se ha podido mirar demasiado poco. */
  nota: string;
  bien: number;
  mejorar: number;
  sin: number;
  arreglos: Pick<Fila, 'nombre' | 'urgente' | 'visto' | 'hacer'>[];
  /** Por qué no se ha mirado la web entera; vacío si se ha mirado bien. */
  aviso: string;
  /** Si el dominio lleva a otra web, a cuál. */
  llevaA: string;
}

const notaEscrita = (e: Examen, idioma: Idioma) => {
  const nota = notaDe(e.puntos);
  return nota === null ? '' : new Intl.NumberFormat(etiquetaLocal(idioma), { maximumFractionDigits: 1 }).format(nota);
};

export function resultado(e: Examen, idioma: Idioma): Resultado {
  const f = filas(e.puntos, idioma, e.llevaA);
  const porArreglar = f.filter((x) => x.estado === 'falta' || x.estado === 'parcial');
  return {
    ok: true,
    dominio: e.dominio,
    nota: notaEscrita(e, idioma),
    bien: f.filter((x) => x.estado === 'cumple').length,
    mejorar: porArreglar.length,
    sin: f.filter((x) => x.estado === 'sin_datos').length,
    arreglos: porArreglar.slice(0, ARREGLOS).map(({ nombre, urgente, visto, hacer }) => ({ nombre, urgente, visto, hacer })),
    aviso: motivoWeb(e.web, idioma, e.llevaA),
    llevaA: e.llevaA && limpiaDominio(e.llevaA) ? e.llevaA : '',
  };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** El informe entero, en texto y en HTML. Sin imágenes ni enlaces de seguimiento; los colores, los del programa de correo. */
export function componeInforme(e: Examen, idioma: Idioma, para: string, ahora: Date): CorreoInforme {
  const t = TEXTOS_EXAMEN[idioma];
  const f = filas(e.puntos, idioma, e.llevaA);
  const nota = notaEscrita(e, idioma);
  const fecha = new Intl.DateTimeFormat(etiquetaLocal(idioma), { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Andorra' }).format(ahora);
  const aviso = motivoWeb(e.web, idioma, e.llevaA);
  const cabecera = [nota ? rellena(t.correo.nota, { nota }) : t.sinNota, rellena(t.correo.fecha, { fecha }), aviso].filter(Boolean);
  const porArreglar = f.filter((x) => x.estado === 'falta' || x.estado === 'parcial');
  const grupos: [string, Fila[]][] = [
    [t.correo.arreglar, porArreglar],
    [t.correo.sinMirar, f.filter((x) => x.estado === 'sin_datos')],
    [t.correo.bien, f.filter((x) => x.estado === 'cumple')],
  ];
  const conAlgo = grupos.filter(([, lista]) => lista.length > 0);
  const nombre = (x: Fila) => (x.urgente ? `${x.nombre} (${t.urgente})` : x.nombre);
  const web = new URL(ruta('examen', idioma), EMPRESA.dominio).toString();
  const pie = rellena(t.correo.pie, { web: 'synentor.com' });
  const titulo = rellena(t.correo.asunto, { dominio: e.dominio });
  const firma = `${EMPRESA.razonSocial} · ${EMPRESA.correo}`;

  return {
    from: 'Synentor <examen@synentor.com>',
    to: [para],
    reply_to: EMPRESA.correo,
    subject: titulo,
    text: [
      titulo,
      ...cabecera,
      ...(porArreglar.length ? [] : ['', t.nadaQueArreglar]),
      ...conAlgo.flatMap(([grupo, lista]) => [
        '',
        grupo.toUpperCase(),
        ...lista.flatMap((x) => [`- ${nombre(x)}: ${x.visto}`, ...(x.hacer ? [`  ${t.como} ${x.hacer}`] : [])]),
      ]),
      '',
      t.correo.ayuda,
      web,
      '',
      '--',
      pie,
      firma,
    ].join('\n'),
    html: [
      `<!doctype html><html lang="${idioma}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(titulo)}</title></head>`,
      '<body style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;max-width:640px;margin:0 auto;padding:16px">',
      `<h1 style="font-size:22px;line-height:1.25">${esc(titulo)}</h1>`,
      `<p style="font-size:20px"><strong>${esc(cabecera[0]!)}</strong></p>`,
      ...cabecera.slice(1).map((x) => `<p>${esc(x)}</p>`),
      ...(porArreglar.length ? [] : [`<p>${esc(t.nadaQueArreglar)}</p>`]),
      ...conAlgo.flatMap(([grupo, lista]) => [
        `<h2 style="font-size:18px;margin-top:28px">${esc(grupo)}</h2><ul style="padding-left:20px">`,
        ...lista.map((x) => `<li style="margin-bottom:12px"><strong>${esc(nombre(x))}</strong><br>${esc(x.visto)}${x.hacer ? `<br><em>${esc(t.como)}</em> ${esc(x.hacer)}` : ''}</li>`),
        '</ul>',
      ]),
      `<p style="margin-top:28px"><strong>${esc(t.correo.ayuda)}</strong><br><a href="${esc(web)}">${esc(t.enlace)}</a></p>`,
      `<hr><p style="font-size:13px">${esc(pie)}</p><p style="font-size:13px">${esc(firma)}</p>`,
      '</body></html>',
    ].join('\n'),
  };
}

/** Lo manda. Lanza un error si el proveedor no lo confirma (2xx). */
export async function enviaInforme(env: Env, c: CorreoInforme): Promise<void> {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(c),
  });
  if (!r.ok) throw new Error(`el proveedor del correo ha contestado ${r.status}`);
}

/** El aviso a la empresa, solo si la persona ha marcado que quiere que le escribamos: mismo formato que el formulario. */
const avisoEmpresa = (e: Examen, correo: string, idioma: Idioma): Mensaje => ({
  nombre: '',
  correo,
  asunto: 'informacion',
  idioma,
  mensaje: `Ha pedido el informe del examen de ${e.dominio} y ha marcado que quiere que le escribamos para arreglarlo.\nNota: ${notaEscrita(e, 'es') || 'sin nota'}.`,
});

/** Las peticiones que caben por persona a la que se escribe, venga de donde venga: nadie puede llenarle el buzón a otro. */
async function dentroDelLimiteDelBuzon(env: Env, correo: string): Promise<boolean> {
  if (!env.LIMITE_FORMULARIO) return true;
  const huella = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(correo.toLowerCase())));
  try {
    return (await env.LIMITE_FORMULARIO.limit({ key: `informe-para:${[...huella].map((b) => b.toString(16).padStart(2, '0')).join('')}` })).success;
  } catch {
    return true;
  }
}

const DE_VERDAD: Dependencias = { examina: (d) => examina(d), verificaTurnstile, enviaCorreo, enviaInforme, ahora: () => new Date() };

export async function atiendeExamen(request: Request, env: Env, url: URL, deps: Dependencias = DE_VERDAD): Promise<Response> {
  const conInforme = url.pathname === '/api/examen/informe';
  if (!conInforme && url.pathname !== '/api/examen') return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  if (request.method !== 'POST') return falla('metodo');
  if (!origenPermitido(request.headers.get('Origin'), request.headers.get('Referer'))) return falla('origen');

  if (Number(request.headers.get('Content-Length') ?? '0') > MAX_CUERPO) return falla('datos');
  const bruto = await request.text();
  if (new TextEncoder().encode(bruto).length > MAX_CUERPO) return falla('datos');
  let d: Record<string, unknown>;
  try {
    const leido: unknown = JSON.parse(bruto);
    if (!leido || typeof leido !== 'object' || Array.isArray(leido)) return falla('datos');
    d = leido as Record<string, unknown>;
  } catch {
    return falla('datos');
  }

  const idioma = esIdioma(texto(d.idioma)) ? (texto(d.idioma) as Idioma) : 'ca';
  const dominio = limpiaDominio(texto(d.dominio));
  if (!dominio) return falla('dominio');
  const correo = texto(d.correo);
  if (conInforme) {
    // Campo trampa: una persona no lo ve ni lo rellena. Al robot se le contesta como si nada, y no se envía.
    if (texto(d.web)) return json({ ok: true });
    if (d.consentimiento !== true || correo.length > 200 || !CORREO.test(correo)) return falla('datos');
  }

  if (!env.TURNSTILE_SECRET || (conInforme && !env.RESEND_API_KEY)) {
    console.error('examen: faltan las claves de Turnstile o del proveedor del correo');
    return falla('servicio');
  }
  if (!(await deps.verificaTurnstile(env.TURNSTILE_SECRET, texto(d.turnstile), request.headers.get('CF-Connecting-IP')))) return falla('robot');
  if (conInforme && !(await dentroDelLimiteDelBuzon(env, correo))) return new Response(null, { status: 429, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' } });

  try {
    const e = await deps.examina(dominio);
    if (!conInforme) {
      cuentaEvento(env, 'examen');
      return json(resultado(e, idioma));
    }
    // Sin nada mirado no hay informe que mandar.
    if (Object.values(e.puntos).every((m) => m.e === 'sin_datos')) return falla('servicio');
    // Primero el aviso: si no sale, la página lo dice y no se promete una respuesta que no llegaría.
    if (d.contactar === true) await deps.enviaCorreo(env, avisoEmpresa(e, correo, idioma));
    await deps.enviaInforme(env, componeInforme(e, idioma, correo, deps.ahora()));
    cuentaEvento(env, 'examen-informe');
    return json({ ok: true });
  } catch (e) {
    // Solo el tipo del fallo: un mensaje de la red podría llevar el dominio dentro.
    console.error(`examen: ha fallado (${e instanceof Error ? e.name : 'desconocido'})`);
    return falla('servicio');
  }
}
