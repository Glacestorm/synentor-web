// La red del examen público (worker/examina.ts). Sensible: el dominio lo escribe cualquiera y el siguiente salto lo decide la web
// examinada. Lo que no puede pasar: ir a una dirección interna, pasarse de las 50 peticiones del plan gratuito, o dar por bueno lo
// que no se ha mirado.
import { describe, expect, it, vi } from 'vitest';
import { examina, type Pide } from '../worker/examina';

type Web = (url: URL) => Response | Promise<Response>;
interface Mundo {
  /** Direcciones por nombre; sin apuntar, 185.4.52.1. `null` = no existe. */
  ips?: Record<string, string[] | null>;
  txt?: Record<string, string[]>;
  web?: Web;
  dns?: () => Response;
}

/** Un internet de mentira que apunta cada petición. */
function mundo({ ips = {}, txt = {}, web = () => new Response('<p>Hola</p>'), dns }: Mundo) {
  const pedidas: string[] = [];
  const pide = vi.fn<Pide>(async (dir) => {
    const url = new URL(dir);
    if (url.hostname !== 'cloudflare-dns.com') {
      pedidas.push(dir);
      return web(url);
    }
    if (dns) return dns();
    const nombre = url.searchParams.get('name')!;
    const tipo = url.searchParams.get('type')!;
    const dir4 = nombre in ips ? ips[nombre] : ['185.4.52.1'];
    if (tipo === 'TXT') return Response.json({ Status: 0, Answer: (txt[nombre] ?? []).map((data) => ({ name: nombre, type: 16, TTL: 1, data })) });
    if (dir4 === null) return Response.json({ Status: 3 });
    const v6 = tipo === 'AAAA';
    const Answer = tipo === 'MX' ? [] : dir4!.filter((x) => x.includes(':') === v6).map((data) => ({ name: nombre, type: v6 ? 28 : 1, TTL: 1, data }));
    // Un alias (CNAME, tipo 5) delante, como contesta el DNS de verdad.
    return Response.json({ Status: 0, Answer: [{ name: nombre, type: 5, TTL: 1, data: 'alias.ad.' }, ...Answer] });
  });
  return { pide, pedidas };
}
const va = (a: string, estado = 301) => new Response(null, { status: estado, headers: { Location: a } });
const aHttps: Web = (u) => va(`https://${u.host}${u.pathname}`);
const codigos = (e: Awaited<ReturnType<typeof examina>>) => Object.fromEntries(Object.entries(e.puntos).map(([k, m]) => [k, `${m.e}:${m.c}`]));

const BUENAS = {
  'Strict-Transport-Security': 'max-age=31536000', 'Content-Security-Policy': "default-src 'self'; frame-ancestors 'none'", 'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin', 'Content-Type': 'text/html',
};
const CORREO_BIEN = { 'empresa.ad': ['"v=spf1 include:_spf.otro.ad " "-all"'], '_spf.otro.ad': ['v=spf1 ip4:185.4.52.0/24 -all'], '_dmarc.empresa.ad': ['"v=DMARC1; p=reject"'], 'default._domainkey.empresa.ad': [`"v=DKIM1; p=${'A'.repeat(200)}" "${'B'.repeat(100)}"`] };

describe('un dominio en orden', () => {
  it('los catorce puntos, bien', async () => {
    const { pide } = mundo({ txt: CORREO_BIEN, web: (u) => (u.protocol === 'http:' ? aHttps(u) : u.pathname === '/a.js' ? new Response('let a=1') : new Response('<script src="/a.js"></script>', { headers: BUENAS })) });
    const e = await examina('empresa.ad', pide);
    expect(e.web).toBe('bien');
    expect(Object.values(e.puntos).filter((m) => m.e !== 'cumple')).toEqual([]);
    expect(Object.keys(e.puntos)).toHaveLength(14);
    expect(e.puntos.claves.n).toBe(2);
    for (const [url, o] of pide.mock.calls) {
      if (url.includes('dns-query')) continue;
      expect(o).toMatchObject({ redirect: 'manual', cache: 'no-store' });
      expect(new Headers(o.headers).get('User-Agent')).toMatch(/^Synentor-Examen/);
    }
  });

  it('si el dominio a secas no existe, mira «www.»', async () => {
    const { pide, pedidas } = mundo({ ips: { 'empresa.ad': null }, web: (u) => (u.protocol === 'http:' ? aHttps(u) : new Response('<p>', { headers: BUENAS })) });
    expect((await examina('empresa.ad', pide)).web).toBe('bien');
    expect(pedidas.every((x) => x.includes('//www.empresa.ad/'))).toBe(true);
  });

  it.each([521, 522, 525])('si a secas no abre cifrado (%i) pero lleva a «www.», mira «www.»', async (fallo) => {
    const web: Web = (u) => {
      if (u.hostname === 'empresa.ad') return u.protocol === 'https:' ? new Response('', { status: fallo }) : va('https://www.empresa.ad/');
      return u.protocol === 'http:' ? aHttps(u) : new Response('<p>', { headers: BUENAS });
    };
    const e = await examina('empresa.ad', mundo({ web }).pide);
    expect(e).toMatchObject({ dominio: 'empresa.ad', web: 'bien' });
    expect(codigos(e)).toMatchObject({ https: 'cumple:redirige', certificado: 'cumple:vale', hsts: 'cumple:esta' });
  });

  it('si «www.» tampoco abre, o no existe, el motivo es el del dominio', async () => {
    const web: Web = (u) => new Response('', { status: u.hostname === 'empresa.ad' ? 521 : 522 });
    expect((await examina('empresa.ad', mundo({ web }).pide)).web).toBe('rechaza');
    const sinWww = mundo({ web, ips: { 'www.empresa.ad': null } });
    expect((await examina('empresa.ad', sinWww.pide)).web).toBe('rechaza');
    expect(sinWww.pedidas.some((x) => x.includes('www.'))).toBe(false);
  });

  it('y si «www.» es una dirección interna, no se abre', async () => {
    const { pide, pedidas } = mundo({ web: () => new Response('', { status: 522 }), ips: { 'www.empresa.ad': ['10.0.0.5'] } });
    expect((await examina('empresa.ad', pide)).web).toBe('no_contesta');
    expect(pedidas.some((x) => x.includes('www.'))).toBe(false);
  });
});

describe('nunca a una dirección interna', () => {
  it.each(['10.0.0.5', '127.0.0.1', '169.254.169.254', '192.168.1.1', '::1', 'fd00::1', '::ffff:10.0.0.1'])('un nombre público que lleva a %s no se abre', async (ip) => {
    const { pide, pedidas } = mundo({ ips: { 'empresa.ad': [ip] } });
    const e = await examina('empresa.ad', pide);
    expect(e.web).toBe('no_es_publica');
    expect(pedidas).toEqual([]);
  });

  it('basta con que una de sus direcciones no sea pública', async () => {
    const { pide, pedidas } = mundo({ ips: { 'empresa.ad': ['185.4.52.1', '10.0.0.5'] } });
    expect((await examina('empresa.ad', pide)).web).toBe('no_es_publica');
    expect(pedidas).toEqual([]);
  });

  it.each([
    'https://interna.empresa.ad/', 'http://10.0.0.5/', 'http://169.254.169.254/latest/meta-data/', 'http://[::1]/', 'http://localhost/', 'http://nas.local/',
    'https://empresa.ad:8443/', 'http://empresa.ad:22/', 'ftp://empresa.ad/', 'file:///etc/passwd', 'https://usuario:clave@empresa.ad/', 'http://2130706433/',
  ])('una redirección a %s no se sigue', async (destino) => {
    const { pide, pedidas } = mundo({ ips: { 'interna.empresa.ad': ['192.168.1.10'] }, web: () => va(destino) });
    const e = await examina('empresa.ad', pide);
    expect(e.web).toBe('no_es_publica');
    expect(pedidas.sort()).toEqual(['http://empresa.ad/', 'https://empresa.ad/']);
  });

  it('un programa de la página que lleva a una dirección interna tampoco', async () => {
    const { pide, pedidas } = mundo({
      ips: { 'js.empresa.ad': ['10.0.0.9'] },
      web: (u) => (u.pathname === '/salta.js' ? va('http://10.0.0.5/x.js') : new Response('<script src="https://js.empresa.ad/a.js"></script><script src="/salta.js"></script>')),
    });
    const e = await examina('empresa.ad', pide);
    expect(pedidas.filter((x) => /js\.empresa|10\.0/.test(x))).toEqual([]);
    expect(e.puntos.claves).toEqual({ e: 'sin_datos', c: 'no_todos' });
  });

  it('si el DNS no contesta, no se va a ciegas', async () => {
    const { pide, pedidas } = mundo({ dns: () => Response.json({ Status: 2 }) });
    const e = await examina('empresa.ad', pide);
    expect(pedidas).toEqual([]);
    expect(e.web).toBe('no_contesta');
    expect(codigos(e)).toMatchObject({ spf: 'sin_datos:sin_dns', dmarc: 'sin_datos:sin_dns', dkim: 'sin_datos:no_se_ve' });
  });
});

describe('lo que gasta', () => {
  it('nunca pasa de 46 peticiones, ni con una web y un correo hechos para gastarlas', async () => {
    const txt: Record<string, string[]> = { 'a.b.c.d.empresa.ad': ['v=spf1 ' + Array.from({ length: 40 }, (_, i) => `include:s${i}.ad`).join(' ') + ' ~all'] };
    let n = 0;
    const { pide } = mundo({
      txt,
      web: (u) => {
        n += 1;
        if (u.pathname.startsWith('/s')) return va(`https://h${n}.a.b.c.d.empresa.ad/s${n}`);
        return new Response(Array.from({ length: 40 }, (_, i) => `<script src="https://j${i}.a.b.c.d.empresa.ad/s${i}"></script>`).join(''));
      },
    });
    const e = await examina('a.b.c.d.empresa.ad', pide);
    expect(pide.mock.calls.length).toBeLessThanOrEqual(46);
    expect(e.puntos.claves.e).toBe('sin_datos');
  });

  it('una web que salta sin parar se deja', async () => {
    let n = 0;
    const { pide, pedidas } = mundo({ web: () => va(`https://empresa.ad/${(n += 1)}`) });
    const e = await examina('empresa.ad', pide);
    expect(e.web).toBe('no_para_de_saltar');
    expect(pedidas.length).toBeLessThanOrEqual(8);
  });

  it('una portada enorme se lee hasta el tope, y lo que falta no se da por bueno', async () => {
    let dados = 0;
    const cuerpo = () => new ReadableStream<Uint8Array>({ pull: (c) => { dados += 1; c.enqueue(new Uint8Array(65536).fill(32)); } });
    const { pide } = mundo({ web: (u) => (u.protocol === 'http:' ? aHttps(u) : new Response(cuerpo(), { headers: BUENAS })) });
    const e = await examina('empresa.ad', pide);
    expect(dados).toBeLessThan(20);
    expect(codigos(e)).toMatchObject({ mixto: 'sin_datos:muy_grande', claves: 'sin_datos:no_todos', hsts: 'cumple:esta' });
  });
});

describe('lo que Cloudflare contesta por la web', () => {
  const cifrada = (estado: number): Web => (u) => (u.protocol === 'https:' ? new Response('error', { status: estado }) : new Response('<p>'));

  it('526: el certificado no vale, y lo demás queda sin mirar', async () => {
    const { pide } = mundo({ web: (u) => (u.protocol === 'https:' ? new Response('', { status: 526 }) : aHttps(u)) });
    const e = await examina('empresa.ad', pide);
    expect(e.web).toBe('certificado');
    expect(codigos(e)).toMatchObject({ certificado: 'falta:no_vale', https: 'cumple:redirige', hsts: 'sin_datos:certificado', claves: 'sin_datos:certificado' });
  });

  it.each([[521], [522], [525]])('%i y la web abre sin cifrar: no tiene https', async (estado) => {
    const e = await examina('empresa.ad', mundo({ web: cifrada(estado) }).pide);
    expect(e.web).toBe('sin_https');
    expect(e.puntos.https).toEqual({ e: 'falta', c: 'sin_https' });
    expect(e.puntos.certificado.e).toBe('sin_datos');
  });

  it('si no abre de ninguna manera, no se sabe nada: nada sale mal ni bien', async () => {
    const e = await examina('empresa.ad', mundo({ web: () => { throw new Error('conexión perdida'); } }).pide);
    expect(e.web).toBe('no_contesta');
    for (const p of ['https', 'certificado', 'hsts', 'cookies', 'claves'] as const) expect(e.puntos[p].e).toBe('sin_datos');
  });

  it('una web que pasa por Cloudflare: su certificado no se puede comprobar desde aquí, y se dice', async () => {
    const e = await examina('empresa.ad', mundo({ ips: { 'empresa.ad': ['104.21.3.4'] }, web: () => new Response('<p>', { headers: { Server: 'cloudflare' } }) }).pide);
    expect(codigos(e)).toMatchObject({ certificado: 'sin_datos:no_se_comprueba', version: 'cumple:no_se_ve' });
  });

  it('un cortafuegos (403) no es la web: sus cabeceras no cuentan', async () => {
    const e = await examina('empresa.ad', mundo({ web: (u) => (u.protocol === 'http:' ? aHttps(u) : new Response('no', { status: 403 })) }).pide);
    expect(e.web).toBe('no_deja_ver');
    expect(e.puntos.hsts).toEqual({ e: 'sin_datos', c: 'no_deja_ver' });
    expect(e.puntos.https.e).toBe('cumple');
  });
});

describe('a dónde lleva', () => {
  it('a otro dominio: se dice a cuál y no se examina por su cuenta', async () => {
    const { pide } = mundo({ web: (u) => (u.hostname === 'empresa.ad' ? va('https://www.otra.ad/ca/') : new Response('<p>', { headers: BUENAS })) });
    const e = await examina('empresa.ad', pide);
    expect(e).toMatchObject({ web: 'lleva_a_otra', llevaA: 'otra.ad' });
    expect(e.puntos.hsts).toEqual({ e: 'sin_datos', c: 'lleva_a_otra' });
  });

  it('de https a http es un fallo; quien entra por http y se queda, a medias', async () => {
    const baja = await examina('empresa.ad', mundo({ web: (u) => (u.protocol === 'https:' ? va('http://empresa.ad/') : new Response('<p>')) }).pide);
    expect(baja.puntos.https).toEqual({ e: 'falta', c: 'baja_a_http' });
    const queda = await examina('empresa.ad', mundo({}).pide);
    expect(queda.puntos.https).toEqual({ e: 'parcial', c: 'no_redirige' });
  });

  it('las cookies cuentan aunque las ponga una redirección', async () => {
    const e = await examina('empresa.ad', mundo({ web: (u) => (u.pathname === '/' ? new Response(null, { status: 302, headers: { Location: 'https://empresa.ad/ca/', 'Set-Cookie': 'PHPSESSID=x; Path=/' } }) : new Response('<p>')) }).pide);
    expect(e.puntos.cookies.c).toBe('sesion_sin_proteger');
  });

  it('una clave en un programa: el tipo y el fichero, nunca la clave', async () => {
    const clave = ['sk', 'live', '9aB3xQ7mK2pL5vR8tY1w'].join('_');
    const e = await examina('empresa.ad', mundo({ web: (u) => (u.pathname.endsWith('.js') ? new Response(`k="${clave}"`) : new Response('<script src="/js/app.js?v=2"></script>')) }).pide);
    expect(e.puntos.claves).toEqual({ e: 'falta', c: 'hay', v: ['Stripe|/js/app.js'] });
    expect(JSON.stringify(e)).not.toContain(clave);
  });

  it('un dominio que no existe no sale con el correo mal', async () => {
    const e = await examina('empresa.ad', mundo({ ips: { 'empresa.ad': null, 'www.empresa.ad': null } }).pide);
    expect(e.web).toBe('no_existe');
    expect(Object.values(e.puntos).every((m) => m.e === 'sin_datos' && m.c === 'no_existe')).toBe(true);
  });

  it('un dominio sin web, pero con correo, sí se examina en lo que tiene', async () => {
    const e = await examina('empresa.ad', mundo({ ips: { 'empresa.ad': null, 'www.empresa.ad': null }, txt: { 'empresa.ad': ['"v=spf1 -all"'] } }).pide);
    expect(codigos(e)).toMatchObject({ spf: 'cumple:estricta', dmarc: 'falta:no_esta', hsts: 'sin_datos:no_existe' });
  });
});
