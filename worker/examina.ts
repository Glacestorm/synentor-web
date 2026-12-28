// El examen de una web y su correo desde un Worker de Cloudflare: la red. Las reglas, en src/lib/examen/ (docs/EXAMEN-WEB.md).
//
// Hace lo mismo que una visita normal: abre la portada, los programas que la portada carga de su propio dominio y las fichas públicas
// del DNS. No prueba contraseñas, puertos, formularios ni direcciones que la página no enseña: eso pide el permiso escrito del dueño.
//
// Lo que un Worker no ve: el certificado en sí. Cloudflare solo dice si lo da por bueno (si no, contesta 526), así que no se sabe
// cuándo caduca ni qué le pasa. Y si la web pasa por Cloudflare, ni eso: el certificado lo pone y lo mira Cloudflare.
//
// Guarda de red: solo nombres públicos, puertos 80 y 443, y todas las direcciones de cada salto comprobadas antes de ir. El dominio
// lo escribe cualquiera, y la siguiente dirección la decide la web examinada.
import { esDeCloudflare, esNombrePublico, esPublica } from '../src/lib/examen/dominio';
import type { Medidas } from '../src/lib/examen/nota';
import {
  SinDatos, buscaClaves, caminoDe, esDe, guionesPropios, leePortada, mide, miraCabeceras, miraCookies, miraDkim, miraDmarc, miraMixto,
  miraSpf, politicaDe, type Dns, type Medida, type Punto, type TipoDns,
} from '../src/lib/examen/reglas';

export interface Examen {
  dominio: string;
  /** Cómo ha ido la web: «bien» o el motivo de no haberla mirado entera. */
  web: string;
  /** Si el dominio lleva a otra web, a cuál. */
  llevaA?: string;
  puntos: Medidas;
}
export type Pide = (url: string, init: RequestInit) => Promise<Response>;

const AGENTE = 'Synentor-Examen/1.0 (+https://synentor.com)';
// El plan gratuito de Workers admite 50 peticiones hacia fuera por visita: 24 + 22, y sobran para Turnstile y los correos.
const PETICIONES_CORREO = 24;
const PETICIONES_WEB = 22;
const ESPERA_MS = 8_000;
const TOTAL_MS = 20_000;
const SALTOS = 5;
const FICHEROS = 8;
/** Lo que se lee entre la portada y sus programas: con más, el plan gratuito (10 ms de proceso) no llega. */
const LECTURA_MAX = 1024 * 1024;
const PORTADA_MAX = 768 * 1024;

const PUNTOS_WEB: readonly Punto[] = ['https', 'certificado', 'hsts', 'csp', 'marcos', 'tipos', 'referente', 'cookies', 'mixto', 'claves', 'version'];
const PUNTOS_CORREO: readonly Punto[] = ['spf', 'dmarc', 'dkim'];

/** Lo que queda por gastar. Lo que no se llega a pedir es «sin datos», nunca bueno. */
function cuenta(peticiones: number, codigo: string) {
  const fin = Date.now() + TOTAL_MS;
  return () => {
    if (peticiones-- <= 0 || Date.now() > fin) throw new SinDatos(codigo);
  };
}

const TIPOS: Record<TipoDns, number> = { A: 1, MX: 15, TXT: 16, AAAA: 28 };

/** El DNS público de Cloudflare, por https: un Worker no puede preguntar de otra forma. */
export function creaDns(pide: Pide, gasta: () => void): Dns {
  const hechas = new Map<string, Promise<string[]>>();
  const pregunta: Dns = async (nombre, tipo) => {
    if (nombre.length > 253 || nombre.split('.').some((x) => !x || x.length > 63)) throw new SinDatos('sin_dns');
    gasta();
    try {
      const r = await pide(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(nombre)}&type=${tipo}`, {
        headers: { Accept: 'application/dns-json' },
        signal: AbortSignal.timeout(ESPERA_MS / 2),
      });
      const d = (await r.json()) as { Status?: number; Answer?: { type: number; data: string }[] };
      // 0 = ha contestado; 3 = ese nombre no existe. Lo demás es no saberlo.
      if (!r.ok || (d.Status !== 0 && d.Status !== 3)) throw new SinDatos('sin_dns');
      const valores = (d.Answer ?? []).filter((x) => x.type === TIPOS[tipo]).map((x) => String(x.data));
      return tipo === 'TXT' ? valores.map(unTexto) : valores;
    } catch {
      throw new SinDatos('sin_dns');
    }
  };
  return (nombre, tipo) => {
    const clave = `${tipo} ${nombre}`;
    let p = hechas.get(clave);
    if (!p) hechas.set(clave, (p = pregunta(nombre, tipo)));
    return p;
  };
}

/** Un texto largo del DNS viene en trozos («"v=spf1 …" "… -all"»): se juntan sin hueco. */
const unTexto = (v: string) => (v.startsWith('"') ? [...v.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]!.replace(/\\(.)/g, '$1')).join('') : v);

interface Leido {
  texto: string;
  entero: boolean;
}

async function lee(r: Response, tope: number): Promise<Leido> {
  if (!r.body) return { texto: '', entero: true };
  const lector = r.body.getReader();
  const letras = new TextDecoder();
  let texto = '';
  let leidos = 0;
  for (;;) {
    const { done, value } = await lector.read();
    if (done) return { texto: texto + letras.decode(), entero: true };
    leidos += value.byteLength;
    texto += letras.decode(value.byteLength > tope ? value.subarray(0, tope) : value, { stream: true });
    if (leidos >= tope) {
      await lector.cancel().catch(() => {});
      return { texto, entero: false };
    }
  }
}

/** Los errores que pone Cloudflare cuando no puede abrir una web (https://developers.cloudflare.com/support/, «5xx errors»). */
const ERRORES: Record<number, string> = {
  520: 'no_contesta', 521: 'rechaza', 522: 'no_contesta', 523: 'no_contesta', 524: 'no_contesta', 525: 'sin_tls', 526: 'certificado', 530: 'no_contesta',
};

interface Salto {
  url: URL;
  r: Response;
}

class Visitante {
  constructor(private readonly pide: Pide, private readonly gasta: () => void, private readonly dns: Dns) {}

  /** Las direcciones del nombre, todas de internet. Si una no lo es, o no se sabe, no se va. */
  async comprueba(host: string): Promise<string[]> {
    if (!esNombrePublico(host)) throw new SinDatos('no_es_publica');
    let ips: string[];
    try {
      ips = (await Promise.all([this.dns(host, 'A'), this.dns(host, 'AAAA')])).flat();
    } catch {
      throw new SinDatos('no_contesta');
    }
    if (!ips.length) throw new SinDatos('no_existe');
    if (!ips.every(esPublica)) throw new SinDatos('no_es_publica');
    return ips;
  }

  /** Una petición, sin seguir las redirecciones. */
  async abre(url: URL): Promise<Salto> {
    const puerto = url.port || (url.protocol === 'https:' ? '443' : '80');
    if (!/^https?:$/.test(url.protocol) || (puerto !== '80' && puerto !== '443') || url.username || url.password) throw new SinDatos('no_es_publica');
    await this.comprueba(url.hostname);
    this.gasta();
    let r: Response;
    try {
      r = await this.pide(url.href, {
        redirect: 'manual',
        cache: 'no-store',
        headers: { 'User-Agent': AGENTE, Accept: 'text/html,application/xhtml+xml,*/*;q=0.8', 'Accept-Language': 'ca,es;q=0.8,en;q=0.5' },
        signal: AbortSignal.timeout(ESPERA_MS),
      });
    } catch {
      throw new SinDatos('no_contesta');
    }
    const fallo = ERRORES[r.status];
    if (fallo) {
      await r.body?.cancel().catch(() => {});
      throw new SinDatos(fallo);
    }
    return { url, r };
  }

  /** Sigue las redirecciones y comprueba cada una. `para` corta antes de ir a la siguiente. Solo queda sin leer el cuerpo del último. */
  async sigue(desde: string, para: (siguiente: URL) => boolean = () => false): Promise<{ cadena: Salto[]; siguiente?: URL }> {
    const cadena: Salto[] = [];
    let url = new URL(desde);
    for (let i = 0; i <= SALTOS; i++) {
      const salto = await this.abre(url);
      cadena.push(salto);
      const destino = salto.r.headers.get('location');
      if (![301, 302, 303, 307, 308].includes(salto.r.status) || !destino) return { cadena };
      await salto.r.body?.cancel().catch(() => {});
      try {
        url = new URL(destino.trim(), url);
      } catch {
        throw new SinDatos('no_es_publica');
      }
      if (para(url)) return { cadena, siguiente: url };
    }
    throw new SinDatos('no_para_de_saltar');
  }

  async lee(r: Response, tope: number): Promise<Leido> {
    try {
      return await lee(r, tope);
    } catch {
      throw new SinDatos('no_contesta');
    }
  }
}

const codigoDe = (e: unknown): string => {
  if (e instanceof SinDatos) return e.codigo;
  throw e;
};

/** Los catorce puntos de un dominio ya limpio (limpiaDominio). `pide` se cambia en las pruebas. */
export async function examina(dominio: string, pide: Pide = (url, init) => fetch(url, init)): Promise<Examen> {
  const dnsCorreo = creaDns(pide, cuenta(PETICIONES_CORREO, 'sin_dns'));
  const gastaWeb = cuenta(PETICIONES_WEB, 'no_contesta');
  const visitante = new Visitante(pide, gastaWeb, creaDns(pide, gastaWeb));

  const [correo, web] = await Promise.all([miraCorreo(dominio, dnsCorreo), miraWeb(dominio, visitante)]);
  const puntos = { ...web.puntos, ...correo } as Medidas;
  for (const p of PUNTOS_WEB) puntos[p] ??= mide('sin_datos', web.estado);

  // Sin web y sin nada de correo, lo más seguro es que el dominio no exista: no se le acusa de tener mal el correo.
  if (web.estado === 'no_existe' && puntos.spf.c === 'no_esta' && puntos.dmarc.c === 'no_esta') {
    const [mx, txt] = await Promise.allSettled([dnsCorreo(dominio, 'MX'), dnsCorreo(dominio, 'TXT')]);
    const alguno = [mx, txt].some((x) => x.status === 'fulfilled' && x.value.length > 0);
    if (!alguno) for (const p of PUNTOS_CORREO) puntos[p] = mide('sin_datos', 'no_existe');
  }
  return { dominio, web: web.estado, ...(web.llevaA ? { llevaA: web.llevaA } : {}), puntos };
}

async function miraCorreo(dominio: string, dns: Dns): Promise<Partial<Medidas>> {
  const conMotivo = (p: Promise<Medida>) => p.catch((e) => mide('sin_datos', codigoDe(e)));
  const [spf, dmarc] = await Promise.all([conMotivo(miraSpf(dominio, dns)), conMotivo(miraDmarc(dominio, dns))]);
  // La firma, al final: prueba tantos nombres como peticiones queden.
  return { spf, dmarc, dkim: await conMotivo(miraDkim(dominio, dns)) };
}

interface Web {
  estado: string;
  llevaA?: string;
  puntos: Partial<Medidas>;
}

const NO_ABRE: readonly string[] = ['rechaza', 'no_contesta', 'sin_tls'];

/** La portada, cifrada y sin cifrar. La de sin cifrar solo se sigue hasta que pasa a https: lo de después ya lo mira la otra. */
async function visita(host: string, visitante: Visitante) {
  const las2 = await Promise.allSettled([
    visitante.sigue(`https://${host}/`),
    visitante.sigue(`http://${host}/`, (siguiente) => siguiente.protocol === 'https:'),
  ]);
  if (las2[1].status === 'fulfilled') await las2[1].value.cadena.at(-1)!.r.body?.cancel().catch(() => {});
  return las2;
}

async function miraWeb(dominio: string, visitante: Visitante): Promise<Web> {
  const puntos: Partial<Medidas> = {};
  let host = dominio;
  let ips: string[];
  try {
    ips = await visitante.comprueba(host).catch((e) => {
      if (codigoDe(e) !== 'no_existe') throw e;
      host = `www.${dominio}`;
      return visitante.comprueba(host);
    });
  } catch (e) {
    return { estado: codigoDe(e), puntos };
  }

  let [cifrada, plana] = await visita(host, visitante);
  let redirige = plana.status === 'fulfilled' && plana.value.siguiente !== undefined;
  // Hay dominios que a secas no abren cifrados y solo llevan a «www.»: la web de verdad está ahí.
  if (cifrada.status === 'rejected' && NO_ABRE.includes(codigoDe(cifrada.reason)) && host === dominio && (plana.status === 'rejected' || redirige)) {
    const conWww = await visitante.comprueba(`www.${dominio}`).catch((e) => (codigoDe(e), []));
    const otra = conWww.length ? await visita(`www.${dominio}`, visitante) : undefined;
    if (otra?.some((x) => x.status === 'fulfilled')) {
      ips = conWww;
      [cifrada, plana] = otra;
      redirige = plana.status === 'fulfilled' && plana.value.siguiente !== undefined;
    }
  }
  const motivoPlana = plana.status === 'rejected' ? codigoDe(plana.reason) : '';
  const conHttps = (): Medida =>
    redirige ? mide('cumple', 'redirige')
      : plana.status === 'fulfilled' ? mide('parcial', 'no_redirige')
        // Sin el puerto 80 no hay nada que redirigir; si solo ha fallado esa visita, no se sabe.
        : motivoPlana === 'rechaza' ? mide('cumple', 'solo_cifrada') : mide('sin_datos', motivoPlana);

  if (cifrada.status === 'rejected') {
    const motivo = codigoDe(cifrada.reason);
    if (motivo === 'certificado') {
      puntos.certificado = mide('falta', 'no_vale');
      puntos.https = conHttps();
    } else if (plana.status === 'fulfilled' && !redirige && NO_ABRE.includes(motivo)) {
      puntos.https = mide('falta', 'sin_https');
      return { estado: 'sin_https', puntos };
    }
    return { estado: motivo, puntos };
  }

  const { cadena } = cifrada.value;
  const { url, r } = cadena.at(-1)!;
  // Una web que pasa por Cloudflare lleva el certificado de Cloudflare, y desde un Worker no se comprueba.
  puntos.certificado = ips.some(esDeCloudflare) ? mide('sin_datos', 'no_se_comprueba') : mide('cumple', 'vale');
  puntos.https = url.protocol === 'https:' ? conHttps() : mide('falta', 'baja_a_http');
  const deja = async (estado: string, llevaA?: string): Promise<Web> => {
    await r.body?.cancel().catch(() => {});
    return { estado, puntos, ...(llevaA ? { llevaA } : {}) };
  };
  if (!esDe(url.hostname, dominio)) return deja('lleva_a_otra', url.hostname.replace(/^www\./, ''));
  if (url.protocol !== 'https:') return deja('sin_https');
  if (r.status >= 400) return deja('no_deja_ver'); // un cortafuegos o un error: sus cabeceras no son las de la web

  let portada: Leido;
  try {
    portada = await visitante.lee(r, PORTADA_MAX);
  } catch (e) {
    return { estado: codigoDe(e), puntos };
  }
  const pagina = leePortada(portada.texto);
  const csp = politicaDe(r.headers, pagina);
  const final = (await visitante.comprueba(url.hostname)).some(esDeCloudflare);
  Object.assign(puntos, miraCabeceras(r.headers, pagina, csp, final));
  puntos.cookies = miraCookies(cadena.flatMap((s) => s.r.headers.getSetCookie()));
  puntos.mixto = miraMixto(url.href, pagina, csp, portada.entero);
  puntos.claves = await miraClaves(url.href, portada, guionesPropios(url.href, pagina, dominio), dominio, visitante);
  return { estado: 'bien', puntos };
}

async function miraClaves(url: string, portada: Leido, guiones: string[], dominio: string, visitante: Visitante): Promise<Medida> {
  const halladas = buscaClaves(portada.texto).map((de) => ({ de, fichero: caminoDe(url) }));
  let quedan = LECTURA_MAX - portada.texto.length;
  let leidos = 0;
  let todos = portada.entero && guiones.length <= FICHEROS;
  const cola = guiones.slice(0, FICHEROS);
  // De tres en tres: Cloudflare admite seis conexiones a la vez.
  await Promise.all([1, 2, 3].map(async () => {
    for (let g = cola.shift(); g; g = cola.shift()) {
      try {
        if (quedan <= 0) throw new SinDatos('no_todos');
        const { cadena } = await visitante.sigue(g);
        const { url: final, r } = cadena.at(-1)!;
        if (r.status !== 200 || !esDe(final.hostname, dominio)) {
          await r.body?.cancel().catch(() => {});
          throw new SinDatos('no_todos');
        }
        const f = await visitante.lee(r, quedan);
        quedan -= f.texto.length;
        leidos += 1;
        if (!f.entero) todos = false;
        const fichero = caminoDe(g);
        halladas.push(...buscaClaves(f.texto).map((de) => ({ de, fichero })));
      } catch (e) {
        codigoDe(e);
        todos = false;
      }
    }
  }));
  if (halladas.length) return mide('falta', 'hay', { v: [...new Set(halladas.map((h) => `${h.de}|${h.fichero}`))].slice(0, 8) });
  return todos ? mide('cumple', 'no_se_ven', { n: leidos + 1 }) : mide('sin_datos', 'no_todos');
}
