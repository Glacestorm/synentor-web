// AS15 (auditoría de seguridad, W5): las respuestas del propio Worker («/» y «/api/*») llevan las mismas cabeceras de
// seguridad que public/_headers pone a lo estático, con HSTS completo; y la CI usa acciones fijadas por huella.
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import worker, { type Env } from '../worker/index';
import { CABECERAS_SEGURIDAD, conCabeceras } from '../worker/cabeceras';

function entorno(): Env {
  return {
    ASSETS: { fetch: vi.fn(async () => new Response('estático', { status: 200, headers: { 'X-Desde': 'almacen' } })) } as unknown as Fetcher,
    PUBLIC_TURNSTILE_SITEKEY: '',
  };
}

function bloqueTodo(): Record<string, string> {
  const cab = readFileSync('public/_headers', 'utf8');
  const bloque = cab.split(/^(?=\/)/m).find((b) => b.startsWith('/*\n'));
  const r: Record<string, string> = {};
  for (const l of (bloque ?? '').split('\n').slice(1)) {
    const m = l.match(/^ {2}([A-Za-z-]+): (.+)$/);
    if (m) r[m[1]] = m[2];
  }
  return r;
}

describe('cabeceras de seguridad del Worker', () => {
  it('son las mismas que _headers pone a lo estático', () => {
    expect(CABECERAS_SEGURIDAD).toEqual(bloqueTodo());
  });

  it('HSTS completo: un año, subdominios y precarga', () => {
    expect(CABECERAS_SEGURIDAD['Strict-Transport-Security']).toBe('max-age=31536000; includeSubDomains; preload');
  });

  it.each([
    ['https://synentor.com/', 302],
    ['https://synentor.com/api/pais', 200],
    ['https://synentor.com/api/no-existe', 200],
  ])('%s las lleva todas', async (url, estado) => {
    const r = await worker.fetch(new Request(url), entorno());
    expect(r.status).toBe(estado);
    for (const [k, v] of Object.entries(CABECERAS_SEGURIDAD)) expect(r.headers.get(k)).toBe(v);
  });

  it('el formulario también, incluso cuando rechaza la petición', async () => {
    const r = await worker.fetch(new Request('https://synentor.com/api/contacto', { method: 'GET' }), entorno());
    expect(r.status).toBeGreaterThanOrEqual(400);
    expect(r.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(r.headers.get('Strict-Transport-Security')).toContain('includeSubDomains');
  });

  it('conserva estado, cuerpo y las cabeceras propias de la respuesta', async () => {
    const r = conCabeceras(new Response('hola', { status: 418, statusText: 'tetera', headers: { 'Cache-Control': 'no-store', 'X-Frame-Options': 'SAMEORIGIN' } }));
    expect(r.status).toBe(418);
    expect(r.statusText).toBe('tetera');
    expect(await r.text()).toBe('hola');
    expect(r.headers.get('Cache-Control')).toBe('no-store');
    expect(r.headers.get('X-Frame-Options')).toBe('DENY');
  });

  it('lo estático lo sirve el almacén tal cual (ya trae las de _headers)', async () => {
    const env = entorno();
    const r = await worker.fetch(new Request('https://synentor.com/es/'), env);
    expect(env.ASSETS.fetch).toHaveBeenCalledOnce();
    expect(r.headers.get('X-Desde')).toBe('almacen');
  });
});

describe('acciones de la CI', () => {
  it('cada «uses:» va fijado por huella de 40 caracteres, con su versión al lado', () => {
    const yml = readFileSync('.github/workflows/ci.yml', 'utf8');
    const usos = [...yml.matchAll(/uses:\s*(\S+)(.*)$/gm)];
    expect(usos.length).toBeGreaterThan(0);
    for (const [, accion, resto] of usos) {
      expect(accion).toMatch(/^[\w.-]+\/[\w.-]+@[0-9a-f]{40}$/);
      expect(resto).toMatch(/# v\d+\.\d+\.\d+/);
    }
  });
});

describe('dependencias (AS14)', () => {
  it('Dependabot vigila npm y las acciones de la CI cada semana, sin subidas mayores de Astro', () => {
    const d = readFileSync('.github/dependabot.yml', 'utf8');
    expect(d).toMatch(/package-ecosystem: npm[\s\S]*?interval: weekly/);
    expect(d).toMatch(/package-ecosystem: github-actions[\s\S]*?interval: weekly/);
    expect(d).toMatch(/dependency-name: astro\s+update-types: \['version-update:semver-major'\]/);
  });

  it('la CI corta si lo que se publica tiene una vulnerabilidad alta o crítica', () => {
    expect(readFileSync('.github/workflows/ci.yml', 'utf8')).toContain('run: npm audit --audit-level=high --omit=dev');
  });
});
