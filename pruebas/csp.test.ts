// AS12 (auditoría de seguridad, W2): la política de contenido en modo informe, que la web no lleve scripts en línea que
// se ejecuten (así no hace falta 'unsafe-inline') y el punto que recibe los avisos sin guardar datos de las personas.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import worker, { type Env } from '../worker/index';
import { POLITICA_CSP } from '../worker/csp';
import { leeAvisos, soloOrigen } from '../worker/informeCsp';
import { HERRAMIENTAS } from '../src/datos/analitica';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const paginas = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? paginas(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
  );
const directiva = (d: string) =>
  POLITICA_CSP.split('; ')
    .find((p) => p.startsWith(`${d} `))
    ?.split(' ')
    .slice(1) ?? [];

afterEach(() => vi.restoreAllMocks());

describe('la política', () => {
  it('sin unsafe-inline ni unsafe-eval en los scripts, y sin comodín', () => {
    expect(directiva('script-src')).toContain("'self'");
    expect(POLITICA_CSP).not.toMatch(/script-src[^;]*'unsafe-(inline|eval)'/);
    expect(POLITICA_CSP).not.toMatch(/(^|\s)\*(\s|;|$)/);
    expect(POLITICA_CSP).not.toContain('http:');
  });

  it('cierra lo que la auditoría pide: marcos, base, formularios y objetos', () => {
    expect(directiva('frame-ancestors')).toEqual(["'none'"]);
    expect(directiva('base-uri')).toEqual(["'self'"]);
    expect(directiva('form-action')).toEqual(["'self'", 'https://sis.redsys.es', 'https://sis-t.redsys.es:25443']);
    expect(directiva('object-src')).toEqual(["'none'"]);
    expect(directiva('default-src')).toEqual(["'self'"]);
  });

  it('deja pasar Turnstile y la baliza de Cloudflare', () => {
    expect(directiva('script-src')).toEqual(expect.arrayContaining(['https://challenges.cloudflare.com', 'https://static.cloudflareinsights.com']));
    expect(directiva('frame-src')).toEqual(['https://challenges.cloudflare.com']);
    expect(directiva('connect-src')).toContain('https://cloudflareinsights.com');
  });

  it('cada herramienta de cookies puesta tiene su origen (si no, la política la marcaría al aceptarla)', () => {
    const origen = { ga4: 'https://www.googletagmanager.com', clarity: 'https://www.clarity.ms', metaPixel: 'https://connect.facebook.net', linkedin: 'https://snap.licdn.com' } as const;
    for (const k of Object.keys(HERRAMIENTAS) as (keyof typeof HERRAMIENTAS)[]) expect(directiva('script-src'), k).toContain(origen[k]);
  });

  it('manda los avisos a /api/csp, con los dos formatos', () => {
    expect(directiva('report-uri')).toEqual(['/api/csp']);
    expect(directiva('report-to')).toEqual(['csp']);
  });
});

describe('las páginas construidas (dist/)', () => {
  const ficheros = paginas(DIST);

  it('hay páginas que mirar', () => {
    expect(ficheros.length).toBeGreaterThan(40);
  });

  it('ningún script en línea que se ejecute: todos con src o son bloques de datos JSON', () => {
    const malos: string[] = [];
    for (const f of ficheros) {
      const html = readFileSync(f, 'utf8');
      for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
        const attrs = m[1]!;
        const datos = /type="application\/(ld\+)?json"/.test(attrs);
        const externo = /\ssrc="/.test(attrs) && m[2]!.trim() === '';
        if (!datos && !externo) malos.push(`${f}: <script${attrs}>`);
      }
    }
    expect(malos).toEqual([]);
  });

  it('ningún manejador en línea (onclick=…) ni enlace javascript:', () => {
    for (const f of ficheros) {
      const html = readFileSync(f, 'utf8');
      expect(html, f).not.toMatch(/<[^>]+\son[a-z]+=/i);
      expect(html, f).not.toMatch(/javascript:/i);
    }
  });

  it('los scripts externos son de la propia web o de un origen de la política', () => {
    const permitidos = directiva('script-src').filter((o) => o.startsWith('https://'));
    for (const f of ficheros) {
      for (const m of readFileSync(f, 'utf8').matchAll(/<script\b[^>]*\ssrc="([^"]+)"/g)) {
        const src = m[1]!;
        if (src.startsWith('/')) continue;
        expect(permitidos, `${f}: ${src}`).toContain(new URL(src).origin);
      }
    }
  });

  it('los datos de la cabecera van en un bloque JSON que se puede leer', () => {
    const html = readFileSync(join(DIST, 'es', 'index.html'), 'utf8');
    const m = html.match(/<script type="application\/json" id="datos-cabecera">([\s\S]*?)<\/script>/);
    expect(m).not.toBeNull();
    const d = JSON.parse(m![1]!);
    expect(d.idiomaPagina).toBe('es');
    expect(d.enlaces.ca).toBe('/ca/');
  });
});

describe('POST /api/csp', () => {
  const env = (): Env => ({ ASSETS: { fetch: vi.fn() } as unknown as Fetcher, PUBLIC_TURNSTILE_SITEKEY: '' });
  const post = (cuerpo: string, tipo = 'application/csp-report') =>
    new Request('https://synentor.com/api/csp', { method: 'POST', headers: { 'Content-Type': tipo, 'CF-Connecting-IP': '203.0.113.5' }, body: cuerpo });

  it('formato antiguo: una línea con directiva, ORIGEN y RUTA; sin parámetros, IP ni navegador → 204', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const r = await worker.fetch(
      post(
        JSON.stringify({
          'csp-report': {
            'document-uri': 'https://synentor.com/es/contacto/?correo=persona.sintetica.zq%40ejemplo.test',
            'effective-directive': 'script-src-elem',
            'blocked-uri': 'https://malo.example/x.js?token=secreto-sintetico-zq',
          },
        }),
      ),
      env(),
    );
    expect(r.status).toBe(204);
    expect(log).toHaveBeenCalledOnce();
    const linea = String(log.mock.calls[0]![0]);
    expect(linea).toBe('csp: script-src-elem https://malo.example /es/contacto/');
    expect(linea).not.toMatch(/correo|token|secreto|203\.0\.113/);
  });

  it('formato de la API de informes (lista), solo los csp-violation', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const r = await worker.fetch(
      post(
        JSON.stringify([
          { type: 'csp-violation', body: { documentURL: 'https://synentor.com/ca/', effectiveDirective: 'script-src-elem', blockedURL: 'inline' } },
          { type: 'deprecation', body: { id: 'x' } },
        ]),
        'application/reports+json',
      ),
      env(),
    );
    expect(r.status).toBe(204);
    expect(log.mock.calls.map((c) => c[0])).toEqual(['csp: script-src-elem inline /ca/']);
  });

  it('otro método 405, JSON roto o sin avisos 400, más de 8 KB 413', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    expect((await worker.fetch(new Request('https://synentor.com/api/csp'), env())).status).toBe(405);
    expect((await worker.fetch(post('{roto'), env())).status).toBe(400);
    expect((await worker.fetch(post('{"otra":1}'), env())).status).toBe(400);
    expect((await worker.fetch(post('[]'), env())).status).toBe(400);
    expect((await worker.fetch(post('x'.repeat(9000)), env())).status).toBe(413);
    const grande = new Request('https://synentor.com/api/csp', { method: 'POST', headers: { 'Content-Length': '99999' }, body: '{}' });
    expect((await worker.fetch(grande, env())).status).toBe(413);
  });

  it('saneado: directivas raras, orígenes data/blob y textos que no son dirección', () => {
    expect(soloOrigen('data:image/png;base64,AAAA')).toBe('data');
    expect(soloOrigen('blob:https://synentor.com/uuid')).toBe('blob');
    expect(soloOrigen('eval')).toBe('eval');
    expect(soloOrigen('no es una dirección')).toBe('otro');
    expect(soloOrigen('')).toBe('ninguno');
    expect(soloOrigen(7)).toBe('ninguno');
    expect(soloOrigen('about:blank')).toBe('otro');
    const [a] = leeAvisos({ 'csp-report': { 'violated-directive': 'img-src <x>', 'blocked-uri': 'https://a.example/p', 'document-uri': 7 } });
    expect(a).toEqual({ directiva: 'otra', bloqueado: 'https://a.example', pagina: 'ninguna' });
    expect(leeAvisos({ 'csp-report': { 'document-uri': 'no-url' } })[0]!.pagina).toBe('ninguna');
    expect(leeAvisos([null, { type: 'csp-violation', body: null }, { type: 'csp-violation' }])).toEqual([]);
    expect(leeAvisos({ 'csp-report': 'texto' })).toEqual([]);
    expect(leeAvisos(Array.from({ length: 30 }, () => ({ type: 'csp-violation', body: {} })))).toHaveLength(20);
  });
});
