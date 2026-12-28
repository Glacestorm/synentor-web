// Las reglas del examen público de una web y su correo (docs/EXAMEN-WEB.md). Sin red: reciben lo leído y dicen cómo está cada
// punto. Son las mismas del robot «Desde fuera» de Synentor Escudo (ERP, scripts/ops/seguridad/escudo_exterior.py), con los mismos
// catorce puntos y códigos: un cambio de criterio va en los dos.
//
// Dos normas: lo que no se ha podido mirar es «sin_datos», nunca bueno; y de una clave secreta encontrada salen el tipo y el
// fichero, nunca la clave.

export type Punto =
  | 'claves' | 'https' | 'certificado' | 'cookies' | 'mixto' | 'dmarc' | 'spf'
  | 'hsts' | 'csp' | 'marcos' | 'tipos' | 'referente' | 'dkim' | 'version';
export type Estado = 'cumple' | 'parcial' | 'falta' | 'sin_datos';

export interface Medida {
  e: Estado;
  /** El código de lo que se ha visto (lo traduce src/lib/examen/textos.ts). */
  c: string;
  /** Lo que se enseña dentro del texto: nombres de cookies, webs, versiones… ya limpios. */
  v?: string[];
  /** Ficheros leídos (solo «claves»). */
  n?: number;
}

/** No se ha podido mirar. El código dice por qué. */
export class SinDatos extends Error {
  constructor(readonly codigo: string) {
    super(codigo);
  }
}

export const mide = (e: Estado, c: string, extra: Omit<Medida, 'e' | 'c'> = {}): Medida => ({ e, c, ...extra });
const sinRepetir = (x: string[], cuantos = 8) => [...new Set(x)].sort().slice(0, cuantos);

// ── El correo ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export type TipoDns = 'A' | 'AAAA' | 'MX' | 'TXT';
/** Los valores de un registro; lista vacía si no existe. Lanza SinDatos si no se sabe. */
export type Dns = (nombre: string, tipo: TipoDns) => Promise<string[]>;

/** Los nombres de firma habituales: las firmas DKIM no se pueden listar desde fuera. */
export const SELECTORES = [
  'default', 'google', 'selector1', 'selector2', 'k1', 'k2', 's1', 's2', 'dkim', 'mail', 'hostingermail1', 'resend',
  'zoho', 'protonmail', 'fm1', 'sig1', 'brevo1', 'ovhmo1', 'k3', 'smtp', 'email', 'mandrill', 'mxvault', 'cm',
] as const;

const reglasSpf = (textos: string[]) => textos.filter((t) => /^v=spf1(\s|$)/i.test(t));

/** Un servidor de correo admite como mucho diez consultas al DNS por regla, contando las de las reglas que incluye. */
const CONSULTAS_SPF = 10;

/** ¿Pide la regla más consultas de las que se admiten? Deja de contar en cuanto se pasa: así tampoco las gasta el examen. */
async function pideDemasiado(regla: string, dns: Dns, vistos: Set<string>, cuenta = { n: 0 }): Promise<boolean> {
  for (const mecanismo of regla.split(/\s+/).slice(1)) {
    const m = mecanismo.replace(/^[+\-~?]+/, '').toLowerCase();
    const otro = m.match(/^(?:include:|redirect=)([a-z0-9._-]+)$/)?.[1];
    if (otro || /^((a|mx|ptr)([:/]|$)|exists:)/.test(m)) cuenta.n += 1;
    if (cuenta.n > CONSULTAS_SPF) return true;
    if (!otro || vistos.has(otro)) continue;
    vistos.add(otro);
    const [suya] = reglasSpf(await dns(otro, 'TXT'));
    if (suya && (await pideDemasiado(suya, dns, vistos, cuenta))) return true;
  }
  return false;
}

export async function miraSpf(dominio: string, dns: Dns): Promise<Medida> {
  const reglas = reglasSpf(await dns(dominio, 'TXT'));
  const regla = reglas[0];
  if (!regla) return mide('falta', 'no_esta');
  if (reglas.length > 1) return mide('falta', 'repetida');
  const cierre = regla.match(/(?:^|\s)([+\-~?]?)all(?:\s|$)/i)?.[1];
  if (cierre === '' || cierre === '+') return mide('falta', 'deja_a_todos');
  try {
    if (await pideDemasiado(regla, dns, new Set([dominio]))) return mide('falta', 'demasiadas_consultas');
  } catch (e) {
    // La regla está; lo que no se ha podido contar no la hace mala.
    if (!(e instanceof SinDatos)) throw e;
  }
  if (cierre === '-' || cierre === '~') return mide('cumple', cierre === '-' ? 'estricta' : 'suave');
  return cierre === undefined && /\sredirect=/i.test(regla) ? mide('cumple', 'la_de_otro') : mide('parcial', 'sin_cierre');
}

export async function miraDmarc(dominio: string, dns: Dns): Promise<Medida> {
  const partes = dominio.split('.');
  // La del propio dominio o, si no tiene, la del de encima.
  for (let i = 0; i < Math.max(1, partes.length - 1); i++) {
    const reglas = (await dns(`_dmarc.${partes.slice(i).join('.')}`, 'TXT')).filter((t) => /^v=DMARC1\s*(;|$)/i.test(t));
    const regla = reglas[0];
    if (!regla) continue;
    if (reglas.length > 1) return mide('falta', 'repetida');
    const etiquetas = new Map(
      regla.split(';').map((x) => {
        const [clave = '', ...valor] = x.split('=');
        return [clave.trim().toLowerCase(), valor.join('=').trim().toLowerCase()] as const;
      }),
    );
    const politica = (i > 0 && etiquetas.get('sp')) || etiquetas.get('p');
    if (politica === 'none') return mide('parcial', 'solo_mira');
    if (politica !== 'quarantine' && politica !== 'reject') return mide('falta', 'mal_escrita');
    if ((etiquetas.get('pct') || '100') !== '100' || etiquetas.get('t') === 'y') return mide('parcial', 'a_medias');
    return mide('cumple', politica === 'reject' ? 'rechaza' : 'aparta');
  }
  return mide('falta', 'no_esta');
}

/** Prueba los nombres habituales, de cuatro en cuatro. No encontrarla no prueba que no esté. */
export async function miraDkim(dominio: string, dns: Dns): Promise<Medida> {
  for (let i = 0; i < SELECTORES.length; i += 4) {
    const lote = await Promise.allSettled(SELECTORES.slice(i, i + 4).map((s) => dns(`${s}._domainkey.${dominio}`, 'TXT')));
    if (lote.some((r) => r.status === 'fulfilled' && r.value.some((t) => /(^|;)\s*p=[A-Za-z0-9+/]{20}/.test(t)))) return mide('cumple', 'hay');
    if (lote.every((r) => r.status === 'rejected')) break;
  }
  return mide('sin_datos', 'no_se_ve');
}

// ── La página ──────────────────────────────────────────────────────────────────────────────────────────────────────────
/** Los programas del propio HTML, lo que carga (activo: programas, estilos, marcos y formularios; pasivo: imágenes) y sus metas. */
export interface Portada {
  guiones: string[];
  activos: string[];
  pasivos: string[];
  meta: Map<string, string>;
  base: string | undefined;
}

const INTERESAN = new Set(['script', 'base', 'meta', 'link', 'iframe', 'embed', 'object', 'form', 'img', 'video', 'audio', 'source']);
const ENTIDADES: Record<string, string> = { '&amp;': '&', '&quot;': '"', '&apos;': "'", '&#39;': "'", '&#x27;': "'", '&#34;': '"', '&#38;': '&' };
const sinEntidades = (v: string) => (v.includes('&') ? v.replace(/&(?:amp|quot|apos|#39|#x27|#34|#38);/gi, (x) => ENTIDADES[x.toLowerCase()]!) : v);

/**
 * Lee las etiquetas que interesan, de una pasada y siempre hacia delante: una página hecha para atascar a quien la lee (comillas o
 * comentarios sin cerrar) no lo consigue. No usa el lector de Workers (HTMLRewriter) para poder probarse sin él.
 */
export function leePortada(html: string): Portada {
  const p: Portada = { guiones: [], activos: [], pasivos: [], meta: new Map(), base: undefined };
  const nombreEtiqueta = /[a-z][a-z0-9-]*/iy;
  const atributo = /[\s/]*([^\s=>/][^\s=>/]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>][^\s>]*)))?/y;
  let i = 0;
  while ((i = html.indexOf('<', i)) !== -1) {
    if (html.startsWith('<!--', i)) {
      const fin = html.indexOf('-->', i + 4);
      if (fin === -1) break;
      i = fin + 3;
      continue;
    }
    nombreEtiqueta.lastIndex = i + 1;
    const nombre = nombreEtiqueta.exec(html)?.[0].toLowerCase();
    if (!nombre) {
      i += 1;
      continue;
    }
    i += 1 + nombre.length;
    const a: Record<string, string> = {};
    const interesa = INTERESAN.has(nombre);
    for (;;) {
      atributo.lastIndex = i;
      const m = atributo.exec(html);
      if (!m) break;
      i = atributo.lastIndex;
      if (interesa) a[m[1]!.toLowerCase()] ??= sinEntidades(m[2] ?? m[3] ?? m[4] ?? '');
    }
    if (interesa) apunta(p, nombre, a);
    // Lo de dentro de un programa o un estilo no son etiquetas.
    if (nombre === 'script' || nombre === 'style') {
      const cierre = nombre === 'script' ? /<\/script/gi : /<\/style/gi;
      cierre.lastIndex = i;
      if (!cierre.exec(html)) break;
      i = cierre.lastIndex;
    }
  }
  return p;
}

function apunta(p: Portada, nombre: string, a: Record<string, string>) {
  const pon = (lista: string[], v: string | undefined) => void (v && lista.push(v));
  if (nombre === 'script') {
    pon(p.guiones, a.src);
    pon(p.activos, a.src);
  } else if (nombre === 'base') p.base ??= a.href;
  else if (nombre === 'meta') {
    const clave = (a['http-equiv'] || a.name || '').toLowerCase();
    if (clave && !p.meta.has(clave)) p.meta.set(clave, a.content ?? '');
  } else if (nombre === 'link') {
    if ((a.rel ?? '').toLowerCase().split(/\s+/).includes('stylesheet')) pon(p.activos, a.href);
  } else if (nombre === 'iframe' || nombre === 'embed') pon(p.activos, a.src);
  else if (nombre === 'object') pon(p.activos, a.data);
  else if (nombre === 'form') pon(p.activos, a.action);
  else pon(p.pasivos, a.src);
}

type Directivas = Map<string, string[]>;
export function directivas(csp: string | null | undefined): Directivas {
  const r: Directivas = new Map();
  for (const parte of (csp ?? '').split(/[;,]/)) {
    const [nombre, ...valores] = parte.trim().split(/\s+/);
    if (nombre && !r.has(nombre.toLowerCase())) r.set(nombre.toLowerCase(), valores.map((v) => v.toLowerCase()));
  }
  return r;
}

/** La política entera: la de la cabecera y la de la etiqueta, sin lo que en una etiqueta no vale. */
export function politicaDe(cabeceras: Headers, portada: Portada): Directivas {
  const csp = directivas(cabeceras.get('content-security-policy'));
  for (const [k, v] of directivas(portada.meta.get('content-security-policy'))) {
    if (k !== 'frame-ancestors' && k !== 'report-uri' && k !== 'sandbox' && !csp.has(k)) csp.set(k, v);
  }
  return csp;
}

/** ¿Deja la política entrar programas escritos en la propia página o de cualquier sitio? */
function esFloja(guion: string[] | undefined): boolean {
  if (!guion) return true;
  const conSello = guion.some((v) => /^'(nonce|sha256|sha384|sha512)-/.test(v));
  // Con sello y «strict-dynamic», los navegadores no hacen caso de los comodines que se dejan para los antiguos.
  if (conSello && guion.includes("'strict-dynamic'")) return false;
  return guion.some((v) => v === '*' || v === 'https:' || v === 'http:') || (guion.includes("'unsafe-inline'") && !conSello);
}

export function miraCabeceras(cabeceras: Headers, portada: Portada, csp: Directivas, porCloudflare: boolean) {
  const segundos = Number(cabeceras.get('strict-transport-security')?.match(/max-age\s*=\s*"?(\d+)/i)?.[1] ?? 0);
  const marcos = csp.get('frame-ancestors');
  const xfo = (cabeceras.get('x-frame-options') ?? '').trim().toLowerCase();
  const referente = (cabeceras.get('referrer-policy') || portada.meta.get('referrer') || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean).at(-1);
  const versiones = versionesDe(cabeceras, portada);
  return {
    hsts: segundos >= 15_552_000 ? mide('cumple', 'esta') : segundos ? mide('parcial', 'corto') : mide('falta', 'no_esta'),
    csp: csp.size
      ? esFloja(csp.get('script-src') ?? csp.get('default-src')) ? mide('parcial', 'floja') : mide('cumple', 'esta')
      : cabeceras.has('content-security-policy-report-only') ? mide('parcial', 'solo_informa') : mide('falta', 'no_esta'),
    marcos: (marcos ? !marcos.includes('*') : xfo === 'deny' || xfo === 'sameorigin') ? mide('cumple', 'esta') : mide('falta', 'no_esta'),
    tipos: (cabeceras.get('x-content-type-options') ?? '').toLowerCase().includes('nosniff') ? mide('cumple', 'esta') : mide('falta', 'no_esta'),
    // Sin decir nada, los navegadores ya usan una opción prudente.
    referente: !referente ? mide('cumple', 'por_defecto')
      : ['unsafe-url', 'no-referrer-when-downgrade', 'always'].includes(referente) ? mide('falta', 'lo_cuenta_todo') : mide('cumple', 'esta'),
    // Si la web no pasa por Cloudflare y aun así firma «cloudflare», ese nombre lo ha puesto el camino y tapa el de verdad.
    version: versiones.length ? mide('parcial', 'se_ve', { v: versiones })
      : !porCloudflare && cabeceras.get('server')?.toLowerCase() === 'cloudflare' ? mide('sin_datos', 'tapada') : mide('cumple', 'no_se_ve'),
  } satisfies Partial<Record<Punto, Medida>>;
}

/** «Apache 2.4.57», «PHP 8.1.2»: solo un nombre corto y su número. Lo escribe la web examinada y sale en un correo nuestro: nada más pasa. */
function versionesDe(cabeceras: Headers, portada: Portada): string[] {
  const r: string[] = [];
  const dicen = [cabeceras.get('server'), cabeceras.get('x-powered-by'), cabeceras.get('x-generator'), portada.meta.get('generator')];
  for (const t of dicen) for (const m of (t ?? '').slice(0, 200).matchAll(/([A-Za-z][A-Za-z_-]{1,19})[ /]v?(\d{1,4}(?:\.\d{1,6}){0,3})/g)) r.push(`${m[1]} ${m[2]}`);
  const net = cabeceras.get('x-aspnet-version')?.match(/^\d{1,4}(?:\.\d{1,6}){0,3}$/)?.[0];
  if (net) r.push(`ASP.NET ${net}`);
  return sinRepetir(r, 5);
}

const nombreDeCookie = (v: string) => (v.split('=')[0] ?? '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);

export function miraCookies(puestas: string[]): Medida {
  const sesion: string[] = [];
  const otras: string[] = [];
  for (const cookie of puestas) {
    const trozos = cookie.split(';').map((x) => x.trim());
    const nombre = nombreDeCookie(trozos[0] ?? '');
    const marcas = trozos.slice(1).map((x) => x.split('=')[0]!.trim().toLowerCase());
    const esSesion = /sess|sid$|auth|token|login|jwt/i.test(nombre) && !/csrf|xsrf/i.test(nombre);
    if (!marcas.includes('secure') || (esSesion && !marcas.includes('httponly'))) (esSesion ? sesion : otras).push(nombre);
  }
  if (sesion.length) return mide('falta', 'sesion_sin_proteger', { v: sinRepetir(sesion) });
  if (otras.length) return mide('parcial', 'sin_proteger', { v: sinRepetir(otras) });
  return mide('cumple', puestas.length ? 'protegidas' : 'no_hay');
}

const absoluta = (v: string, base: string): URL | null => {
  try {
    return new URL(v.trim(), base);
  } catch {
    return null;
  }
};
const baseDe = (url: string, portada: Portada) => absoluta(portada.base ?? '', url)?.href ?? url;

export function miraMixto(url: string, portada: Portada, csp: Directivas, entera: boolean): Medida {
  const base = baseDe(url, portada);
  const sinCifrar = (lista: string[]) => sinRepetir(lista.flatMap((x) => {
    const u = absoluta(x, base);
    return u?.protocol === 'http:' ? [u.hostname.slice(0, 100)] : [];
  }));
  const activos = sinCifrar(portada.activos);
  const pasivos = sinCifrar(portada.pasivos);
  if ((activos.length || pasivos.length) && csp.has('upgrade-insecure-requests')) return mide('cumple', 'las_corrige');
  if (activos.length) return mide('falta', 'activo', { v: activos });
  if (pasivos.length) return mide('parcial', 'imagenes', { v: pasivos });
  return entera ? mide('cumple', 'nada') : mide('sin_datos', 'muy_grande');
}

// ── Las claves a la vista ──────────────────────────────────────────────────────────────────────────────────────────────
// Solo claves que NUNCA deben estar en una web. La clave publicable de Stripe, la anónima de Supabase y la de Google Maps van en la
// página a propósito: avisar de ellas sería una falsa alarma. Delante, lo que tiene que salir para que valga la pena buscarla: es lo
// que hace que leer un fichero grande quepa en los 10 ms de proceso del plan gratuito de Workers.
const CLAVES: readonly [string, readonly string[], RegExp][] = [
  ['Stripe', ['_live_'], /\b[sr]k_live_[A-Za-z0-9]{16,}/g],
  ['Amazon Web Services', ['AKIA', 'ASIA'], /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g],
  ['GitHub', ['ghp_', 'gho_', 'ghu_', 'ghs_', 'ghr_', 'b_pat_'], /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})/g],
  ['Slack', ['xox'], /\bxox[abprs]-[0-9]{8,}-[A-Za-z0-9-]{10,}/g],
  ['SendGrid', ['SG.'], /\bSG\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{40,}/g],
  ['OpenAI', ['sk-'], /\bsk-(?:proj|svcacct|admin)-[A-Za-z0-9_-]{40,}|\bsk-[A-Za-z0-9]{20}T3BlbkFJ[A-Za-z0-9]{20}/g],
  ['Anthropic', ['k-ant'], /\bsk-ant-[a-z0-9]+-[A-Za-z0-9_-]{40,}/g],
  ['Google', ['GOCSP'], /\bGOCSPX-[A-Za-z0-9_-]{24,}/g],
  ['Telegram', [':AA'], /\b[0-9]{8,10}:AA[A-Za-z0-9_-]{33}\b/g],
  ['npm', ['npm_'], /\bnpm_[A-Za-z0-9]{36}\b/g],
  ['Mailgun', ['key-'], /\bkey-[0-9a-f]{32}\b/g],
  ['Resend', ['re_'], /\bre_[A-Za-z0-9]{6,12}_[A-Za-z0-9]{20,}\b/g],
  ['Supabase', ['b_secr'], /\bsb_secret_[A-Za-z0-9_-]{20,}/g],
  ['clave_privada', ['PRIVA'], /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----(?:\\n|\s)*[A-Za-z0-9+/=]{40}/g],
];
const TESTIGO = /eyJ[A-Za-z0-9_-]{10,}\.(eyJ[A-Za-z0-9_-]{10,})\.[A-Za-z0-9_-]{20,}/y;

/** Lo que llevan dentro los testigos (JWT) de un texto. Sin letra delante: si no, «eyJ-eyJ-…» empezaría una búsqueda en cada trozo. */
function* testigos(texto: string): Generator<string> {
  for (let i = texto.indexOf('eyJ'); i !== -1; i = texto.indexOf('eyJ', i + 3)) {
    if (i > 0 && /[A-Za-z0-9_-]/.test(texto[i - 1]!)) continue;
    TESTIGO.lastIndex = i;
    const m = TESTIGO.exec(texto);
    if (m) yield m[1]!;
  }
}

/** De quién son las claves secretas que hay en un texto. La clave se queda aquí. */
export function buscaClaves(texto: string): string[] {
  const r = new Set<string>();
  for (const [de, pistas, patron] of CLAVES) {
    if (!pistas.some((x) => texto.includes(x))) continue;
    for (const [v] of texto.matchAll(patron)) {
      // Un ejemplo de la documentación no cuenta.
      if (new Set(v.slice(-16)).size >= 6 && !/x{5}|example|ejemplo|your[_-]/i.test(v)) {
        r.add(de);
        break;
      }
    }
  }
  for (const dentro of texto.includes('yJ') ? testigos(texto) : []) {
    try {
      const datos = JSON.parse(atob(dentro.replace(/-/g, '+').replace(/_/g, '/'))) as { role?: unknown } | null;
      if (datos?.role === 'service_role' || datos?.role === 'supabase_admin') r.add('Supabase');
    } catch {
      // No era un testigo.
    }
  }
  return [...r].sort();
}

export const esDe = (host: string, dominio: string) => host === dominio || host.endsWith(`.${dominio}`);

/** Los ficheros de programa que la portada carga de su propio dominio: los de otro no son suyos ni los puede arreglar. */
export function guionesPropios(url: string, portada: Portada, dominio: string): string[] {
  const base = baseDe(url, portada);
  return [...new Set(portada.guiones.flatMap((g) => {
    const u = absoluta(g, base);
    if (!u || !/^https?:$/.test(u.protocol) || !esDe(u.hostname, dominio)) return [];
    u.hash = '';
    return [u.href];
  }))];
}

/** El fichero, sin lo que vaya detrás de «?»: ahí puede ir una clave. */
export const caminoDe = (url: string) => new URL(url).pathname.replace(/[^A-Za-z0-9/_.~-]/g, '').slice(0, 80) || '/';
