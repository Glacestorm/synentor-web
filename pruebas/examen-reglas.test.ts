// Las reglas del examen público (src/lib/examen/). Lo que no puede pasar: dar por bueno lo que no se ha mirado, enseñar una clave
// encontrada, o que una web hecha a propósito atasque a quien la lee o cuele texto suyo en nuestro correo.
import { describe, expect, it } from 'vitest';
import { esDeCloudflare, esPublica, limpiaDominio } from '../src/lib/examen/dominio';
import { MINIMO_MIRADO, PESOS, PUNTOS, TOPE_GRAVE, notaDe, porArreglar, type Medidas } from '../src/lib/examen/nota';
import {
  SELECTORES, SinDatos, buscaClaves, caminoDe, guionesPropios, leePortada, mide, miraCabeceras, miraCookies, miraDkim, miraDmarc, miraMixto,
  miraSpf, politicaDe, type Dns, type Estado, type Punto,
} from '../src/lib/examen/reglas';

const dnsDe = (fichas: Record<string, string[]>, cuenta = { n: 0 }): Dns => async (nombre) => {
  cuenta.n += 1;
  return fichas[nombre] ?? [];
};

describe('el dominio que escribe la persona', () => {
  it.each([
    ['empresa.ad', 'empresa.ad'], ['  https://Www.Empresa.AD/tienda?x=1#y ', 'empresa.ad'], ['info@empresa.ad', 'empresa.ad'],
    ['mailto:info@empresa.ad', 'empresa.ad'], ['http://botiga.empresa.ad:8080/', 'botiga.empresa.ad'], ['pastisseria-niño.es', 'xn--pastisseria-nio-crb.es'],
    ['www.ad', 'www.ad'], ['empresa.ad.', 'empresa.ad'],
  ])('%s → %s', (escrito, limpio) => expect(limpiaDominio(escrito)).toBe(limpio));

  it.each([
    '', 'empresa', 'mi empresa.ad', '127.0.0.1', 'http://10.0.0.5/', '0x7f.1', '2130706433', '[::1]', 'localhost', 'nas.local', 'router.lan', 'servidor.internal',
    'http://metadata.google.internal/', 'x.localhost', 'a'.repeat(260) + '.ad', '-mal.ad', 'javascript:alert(1)', 'empresa.ad"><script>',
  ])('no es un dominio público: %s', (escrito) => expect(limpiaDominio(escrito)).toBeNull());
});

describe('solo direcciones de internet', () => {
  it.each(['185.4.52.1', '8.8.8.8', '172.15.0.1', '172.32.0.1', '100.128.0.1', '2a01:4f8::1', '2001:4860:4860::8888'])('sí: %s', (ip) => expect(esPublica(ip)).toBe(true));
  it.each([
    '0.0.0.0', '10.1.2.3', '100.64.0.1', '127.0.0.1', '169.254.169.254', '172.16.0.1', '172.31.255.255', '192.168.1.1', '192.0.2.1', '198.18.0.1', '198.51.100.1',
    '203.0.113.5', '224.0.0.1', '255.255.255.255', '999.1.1.1', '::1', '::', '::ffff:10.0.0.1', '64:ff9b::a00:1', 'fc00::1', 'fe80::1', '2002:a00:1::', '2001:0:1::', '2001:db8::1',
    '3fff:1::', 'nada',
  ])('no: %s', (ip) => expect(esPublica(ip)).toBe(false));
  it('reconoce las de Cloudflare', () => {
    expect(['104.21.3.4', '172.67.1.1', '2606:4700:3033::1'].every(esDeCloudflare)).toBe(true);
    expect(['185.4.52.1', '172.60.0.1', '2a01:4f8::1'].some(esDeCloudflare)).toBe(false);
  });
});

describe('el correo', () => {
  it.each<[string, string[], Estado, string]>([
    ['nada', [], 'falta', 'no_esta'],
    ['otros textos', ['google-site-verification=x', 'v=spf10 -all'], 'falta', 'no_esta'],
    ['dos', ['v=spf1 -all', 'v=spf1 a ~all'], 'falta', 'repetida'],
    ['a todos', ['v=spf1 +all'], 'falta', 'deja_a_todos'],
    ['a todos, sin signo', ['v=spf1 mx all'], 'falta', 'deja_a_todos'],
    ['estricta', ['v=spf1 mx -all'], 'cumple', 'estricta'],
    ['suave', ['v=spf1 include:otro.ad ~all'], 'cumple', 'suave'],
    ['de otro', ['v=spf1 redirect=otro.ad'], 'cumple', 'la_de_otro'],
    ['neutra', ['v=spf1 mx ?all'], 'parcial', 'sin_cierre'],
    ['sin cierre', ['v=spf1 mx'], 'parcial', 'sin_cierre'],
  ])('SPF %s', async (_n, textos, e, c) => expect(await miraSpf('empresa.ad', dnsDe({ 'empresa.ad': textos }))).toEqual({ e, c }));

  it('SPF con más de diez consultas, contando las de dentro, está roto; y un bucle no la hace infinita', async () => {
    const fichas = { 'empresa.ad': ['v=spf1 include:a.ad include:b.ad ~all'], 'a.ad': ['v=spf1 a mx a:x.ad mx:y.ad include:b.ad ~all'], 'b.ad': ['v=spf1 a mx exists:z.ad ptr include:a.ad ~all'] };
    const n = { n: 0 };
    expect(await miraSpf('empresa.ad', dnsDe(fichas, n))).toEqual({ e: 'falta', c: 'demasiadas_consultas' });
    expect(n.n).toBeLessThanOrEqual(12);
    const larga = Object.fromEntries(Array.from({ length: 60 }, (_, i) => [`n${i}.ad`, [`v=spf1 include:n${i + 1}.ad ~all`]]));
    const m = { n: 0 };
    expect((await miraSpf('n0.ad', dnsDe(larga, m))).c).toBe('demasiadas_consultas');
    expect(m.n).toBeLessThanOrEqual(13);
  });

  it('si no se puede contar lo de dentro, la regla sigue siendo buena', async () => {
    const dns: Dns = async (n) => {
      if (n === 'empresa.ad') return ['v=spf1 include:otro.ad -all'];
      throw new SinDatos('sin_dns');
    };
    expect(await miraSpf('empresa.ad', dns)).toEqual({ e: 'cumple', c: 'estricta' });
  });

  it.each<[string, string[], Estado, string]>([
    ['nada', [], 'falta', 'no_esta'],
    ['rechaza', ['v=DMARC1; p=reject; rua=mailto:a@b.ad'], 'cumple', 'rechaza'],
    ['aparta', ['v=DMARC1;p=Quarantine'], 'cumple', 'aparta'],
    ['mira', ['v=DMARC1; p=none'], 'parcial', 'solo_mira'],
    ['a medias', ['v=DMARC1; p=reject; pct=20'], 'parcial', 'a_medias'],
    ['en prueba', ['v=DMARC1; p=reject; t=y'], 'parcial', 'a_medias'],
    ['mal escrita', ['v=DMARC1; rua=mailto:a@b.ad'], 'falta', 'mal_escrita'],
    ['dos', ['v=DMARC1; p=none', 'v=DMARC1; p=reject'], 'falta', 'repetida'],
  ])('DMARC %s', async (_n, textos, e, c) => expect(await miraDmarc('empresa.ad', dnsDe({ '_dmarc.empresa.ad': textos }))).toEqual({ e, c }));

  it('DMARC: un subdominio usa la del dominio de encima, y su «sp» manda', async () => {
    expect(await miraDmarc('botiga.empresa.ad', dnsDe({ '_dmarc.empresa.ad': ['v=DMARC1; p=reject; sp=none'] }))).toEqual({ e: 'parcial', c: 'solo_mira' });
    expect(await miraDmarc('empresa.ad', dnsDe({ '_dmarc.ad': ['v=DMARC1; p=reject'] }))).toEqual({ e: 'falta', c: 'no_esta' });
  });

  it('DKIM: encontrarla es bueno; no encontrarla no es malo, es no saberlo', async () => {
    const clave = `v=DKIM1; k=rsa; p=${'MIGfMA0GCSq'.repeat(5)}`;
    expect(await miraDkim('empresa.ad', dnsDe({ 'selector1._domainkey.empresa.ad': [clave] }))).toEqual({ e: 'cumple', c: 'hay' });
    expect(await miraDkim('empresa.ad', dnsDe({ 'google._domainkey.empresa.ad': ['v=DKIM1; p='] }))).toEqual({ e: 'sin_datos', c: 'no_se_ve' });
    const n = { n: 0 };
    await miraDkim('empresa.ad', dnsDe({}, n));
    expect(n.n).toBe(SELECTORES.length);
  });
});

const cabeceras = (h: Record<string, string>, html = '', porCloudflare = false) => {
  const p = leePortada(html);
  const c = new Headers(h);
  return miraCabeceras(c, p, politicaDe(c, p), porCloudflare);
};

describe('las cabeceras', () => {
  it('sin nada', () => {
    const r = cabeceras({});
    expect(Object.fromEntries(Object.entries(r).map(([k, m]) => [k, `${m.e}:${m.c}`]))).toEqual({
      hsts: 'falta:no_esta', csp: 'falta:no_esta', marcos: 'falta:no_esta', tipos: 'falta:no_esta', referente: 'cumple:por_defecto', version: 'cumple:no_se_ve',
    });
  });

  it('HSTS: seis meses o más está bien; menos, corto; cero es no tenerla', () => {
    expect(cabeceras({ 'Strict-Transport-Security': 'max-age=15552000; includeSubDomains' }).hsts.e).toBe('cumple');
    expect(cabeceras({ 'Strict-Transport-Security': 'max-age=300' }).hsts.c).toBe('corto');
    expect(cabeceras({ 'Strict-Transport-Security': 'max-age=0' }).hsts.c).toBe('no_esta');
  });

  it.each([
    ["default-src 'self'", 'esta'], ["script-src 'self' 'unsafe-inline'", 'floja'], ["script-src 'self' 'unsafe-inline' 'nonce-abc'", 'esta'], ['script-src *', 'floja'],
    ["script-src 'nonce-abc' https:", 'floja'], ["script-src 'nonce-abc' 'strict-dynamic' https: 'unsafe-inline'", 'esta'], ["img-src 'self'", 'floja'],
  ])('CSP %s → %s', (politica, c) => expect(cabeceras({ 'Content-Security-Policy': politica }).csp.c).toBe(c));

  it('CSP: la que solo informa no frena; la de la etiqueta cuenta, pero no para los marcos', () => {
    expect(cabeceras({ 'Content-Security-Policy-Report-Only': "default-src 'self'" }).csp).toEqual({ e: 'parcial', c: 'solo_informa' });
    const r = cabeceras({}, `<meta http-equiv="Content-Security-Policy" content="default-src &#39;self&#39;; frame-ancestors 'none'">`);
    expect(r.csp.c).toBe('esta');
    expect(r.marcos.e).toBe('falta');
  });

  it('marcos: con la cabecera de siempre o con la política, y la política manda', () => {
    expect(cabeceras({ 'X-Frame-Options': 'SAMEORIGIN' }).marcos.e).toBe('cumple');
    expect(cabeceras({ 'Content-Security-Policy': "frame-ancestors 'self'" }).marcos.e).toBe('cumple');
    expect(cabeceras({ 'X-Frame-Options': 'DENY', 'Content-Security-Policy': 'frame-ancestors *' }).marcos.e).toBe('falta');
  });

  it('versiones: solo nombre y número; ningún texto de la web examinada se cuela', () => {
    expect(cabeceras({ Server: 'Apache/2.4.57 (Debian) OpenSSL/3.0.9', 'X-Powered-By': 'PHP/8.1.2' }, '<meta name="generator" content="WordPress 6.4.2">').version).toEqual({
      e: 'parcial', c: 'se_ve', v: ['Apache 2.4.57', 'OpenSSL 3.0.9', 'PHP 8.1.2', 'WordPress 6.4.2'],
    });
    const raro = cabeceras({ Server: 'Entra en https://malo.ad/1 <a href=x>premio</a> 4', 'X-AspNet-Version': 'https://malo.ad/' }).version;
    expect(JSON.stringify(raro)).not.toMatch(/malo\.ad|<|https/);
    expect(cabeceras({ Server: 'nginx' }).version.c).toBe('no_se_ve');
  });

  it('versiones: si la firma «cloudflare» no es suya, no se sabe; si lo es, está bien', () => {
    expect(cabeceras({ Server: 'cloudflare' }).version).toEqual({ e: 'sin_datos', c: 'tapada' });
    expect(cabeceras({ Server: 'cloudflare' }, '', true).version.e).toBe('cumple');
    expect(cabeceras({ Server: 'cloudflare', 'X-Powered-By': 'PHP/7.4' }).version.c).toBe('se_ve');
  });

  it('cookies: la de sesión sin proteger es lo peor; la del formulario no es de sesión', () => {
    expect(miraCookies([])).toEqual({ e: 'cumple', c: 'no_hay' });
    expect(miraCookies(['lang=ca; Secure', '__Host-sid=x; Secure; HttpOnly; Path=/'])).toEqual({ e: 'cumple', c: 'protegidas' });
    expect(miraCookies(['lang=ca; Path=/', 'PHPSESSID=abc; path=/'])).toEqual({ e: 'falta', c: 'sesion_sin_proteger', v: ['PHPSESSID'] });
    expect(miraCookies(['csrftoken=x; Secure'])).toEqual({ e: 'cumple', c: 'protegidas' });
    expect(miraCookies(['<b>malo.ad/x</b>=1'])).toEqual({ e: 'parcial', c: 'sin_proteger', v: ['bmaloadxb'] });
  });
});

describe('la página', () => {
  const URL_ = 'https://empresa.ad/ca/';
  const mixto = (html: string, csp = '', entera = true) => {
    const p = leePortada(html);
    return miraMixto(URL_, p, politicaDe(new Headers(csp ? { 'Content-Security-Policy': csp } : {}), p), entera);
  };

  it('lo que carga sin cifrar: programas, estilos y marcos es lo grave; imágenes, menos', () => {
    expect(mixto('<img src="/a.png"><script src="//cdn.ad/x.js"></script>')).toEqual({ e: 'cumple', c: 'nada' });
    expect(mixto('<img src="http://fotos.ad/a.png"><a href="http://x.ad">x</a>')).toEqual({ e: 'parcial', c: 'imagenes', v: ['fotos.ad'] });
    expect(mixto("<LINK rel='preload stylesheet' HREF='http://cdn.ad/x.css'><img src=http://fotos.ad/a.png>")).toEqual({ e: 'falta', c: 'activo', v: ['cdn.ad'] });
    expect(mixto('<base href="http://vieja.ad/"><script src="x.js"></script>').v).toEqual(['vieja.ad']);
    expect(mixto('<img src="http://fotos.ad/a.png">', 'upgrade-insecure-requests')).toEqual({ e: 'cumple', c: 'las_corrige' });
  });

  it('una página que no se ha leído entera no está «toda cifrada»', () => {
    expect(mixto('<p>', '', false)).toEqual({ e: 'sin_datos', c: 'muy_grande' });
    expect(mixto('<iframe src="http://x.ad/"></iframe>', '', false).e).toBe('falta');
  });

  it('no toma por etiquetas lo que va en un comentario, en un programa o dentro de un atributo', () => {
    const p = leePortada(`<!-- <img src="http://a.ad/"> --><script>const x = '<img src="http://b.ad/">';</script><style>/*<img src="http://c.ad/">*/</style>
      <div data-x='<img src="http://d.ad/">' title=">"></div><img src="http://e.ad/?a=1&amp;b=2">`);
    expect(p.pasivos).toEqual(['http://e.ad/?a=1&b=2']);
  });

  it('solo los programas de su propio dominio, una vez cada uno', () => {
    const p = leePortada('<script src="/a.js"></script><script src="/a.js#x"></script><script src="https://cdn.empresa.ad/b.js"></script><script src="https://otra.ad/c.js"></script><script src="https://noempresa.ad/d.js"></script><script src="data:text/javascript,1"></script>');
    expect(guionesPropios(URL_, p, 'empresa.ad')).toEqual(['https://empresa.ad/a.js', 'https://cdn.empresa.ad/b.js']);
  });

  it('una página hecha para atascar a quien la lee no lo consigue', () => {
    const n = 150_000;
    const antes = performance.now();
    for (const trozo of ['<', '<!--', '<a ', '<a b="', "<a b='", '<script>', '</script', '<img src=', '<img\t\t\t', '<meta content=x ', '<a =', '<img src="x" ', 'eyJ-', 'eyJaaaaaaaaaaaa.', 're_', '-----BEGIN PRIVATE KEY-----\n']) {
      const html = trozo.repeat(Math.floor((n * 4) / trozo.length));
      leePortada(html);
      buscaClaves(html);
    }
    leePortada(`<img ${' '.repeat(n)}`);
    expect(performance.now() - antes).toBeLessThan(3000);
  });
});

describe('las claves a la vista', () => {
  // Claves inventadas y partidas, para que el vigilante de secretos del repositorio no las tome por buenas.
  const stripe = ['sk', 'live', '9aB3xQ7mK2pL5vR8tY1w'].join('_');
  const testigo = (papel: string) => ['eyJhbGciOiJIUzI1NiJ9', btoa(JSON.stringify({ role: papel, iss: 'supabase' })).replace(/=+$/, ''), 'k3J9x_Q2mP7vL5tR8wY1zB4n'].join('.');

  it('dice de quién es y nunca la enseña', () => {
    expect(buscaClaves(`const k="${stripe}"`)).toEqual(['Stripe']);
    expect(buscaClaves(`a="${testigo('service_role')}"`)).toEqual(['Supabase']);
    expect(JSON.stringify(buscaClaves(stripe))).not.toContain('9aB3');
  });

  it('no avisa de las que van en la página a propósito ni de los ejemplos', () => {
    expect(buscaClaves(`pk_live_9aB3xQ7mK2pL5vR8tY1w ${testigo('anon')} AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q`)).toEqual([]);
    expect(buscaClaves(['sk', 'live', 'xxxxxxxxxxxxxxxxxxxx'].join('_'))).toEqual([]);
  });

  it('del fichero sale el camino, sin lo que lleve detrás de «?»', () => {
    expect(caminoDe('https://empresa.ad/js/app.js?token=secreto#x')).toBe('/js/app.js');
    expect(caminoDe('https://empresa.ad/<b>')).not.toContain('<');
  });
});

describe('la nota', () => {
  const con = (cambios: Partial<Record<Punto, Estado>>, base: Estado = 'cumple'): Medidas =>
    Object.fromEntries(PUNTOS.map((p) => [p, mide(cambios[p] ?? base, 'x')])) as Medidas;

  it('todo bien, 10; y solo entonces', () => {
    expect(notaDe(con({}))).toBe(10);
    for (const p of PUNTOS) expect(notaDe(con({ [p]: 'parcial' })), p).toBeLessThan(10);
  });

  it('un fallo grave no deja pasar del tope, y sin él la nota puede ser más alta', () => {
    for (const p of ['claves', 'https', 'certificado'] as const) expect(notaDe(con({ [p]: 'falta' }))).toBe(TOPE_GRAVE);
    expect(notaDe(con({ dmarc: 'falta' }))).toBeGreaterThan(TOPE_GRAVE);
  });

  it('lo que no se ha mirado no cuenta ni a favor ni en contra', () => {
    expect(notaDe(con({ dkim: 'sin_datos' }))).toBe(10);
    expect(notaDe(con({ hsts: 'falta', csp: 'falta', dkim: 'sin_datos', certificado: 'sin_datos' }))).toBe(8.9);
  });

  it('con demasiado poco mirado no hay nota', () => {
    expect(notaDe(con({}, 'sin_datos'))).toBeNull();
    expect(notaDe(con({ https: 'cumple', certificado: 'cumple', spf: 'cumple', dmarc: 'cumple' }, 'sin_datos'))).toBeNull();
    expect(notaDe(con({ https: 'falta', spf: 'cumple', dmarc: 'cumple' }, 'sin_datos'))).toBe(TOPE_GRAVE);
    expect(MINIMO_MIRADO).toBeGreaterThan(0.5);
    expect(Object.keys(PESOS).sort()).toEqual([...PUNTOS].sort());
  });

  it('lo que se arregla primero: lo grave, y después por orden', () => {
    expect(porArreglar(con({ version: 'parcial', dmarc: 'falta', certificado: 'falta', claves: 'parcial', dkim: 'sin_datos' }))).toEqual(['certificado', 'claves', 'dmarc', 'version']);
  });
});
