// AS13: límite de peticiones por IP en /api/* con el enlace de Cloudflare Rate Limiting. La IP solo es la clave del
// contador: no sale en los registros.
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import worker, { type Env } from '../worker/index';

afterEach(() => vi.restoreAllMocks());

function limite(exito: boolean | 'falla') {
  return {
    limit: vi.fn(async (_o: { key: string }) => {
      if (exito === 'falla') throw new Error('sin contador');
      return { success: exito };
    }),
  };
}

const env = (extra: Partial<Env> = {}): Env =>
  ({ ASSETS: { fetch: vi.fn(async () => new Response('estático')) } as unknown as Fetcher, PUBLIC_TURNSTILE_SITEKEY: '', ...extra }) as Env;

const post = (ruta: string) =>
  new Request(`https://synentor.com${ruta}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://synentor.com', 'CF-Connecting-IP': '203.0.113.44' },
    body: '{}',
  });

describe('límite de peticiones', () => {
  it('el formulario usa su propio contador, con la ruta y la IP como clave → 429 con Retry-After', async () => {
    const LIMITE_FORMULARIO = limite(false);
    const LIMITE_API = limite(true);
    const r = await worker.fetch(post('/api/contacto'), env({ LIMITE_FORMULARIO, LIMITE_API } as unknown as Partial<Env>));
    expect(r.status).toBe(429);
    expect(r.headers.get('Retry-After')).toBe('60');
    expect(r.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(LIMITE_FORMULARIO.limit).toHaveBeenCalledWith({ key: 'contacto:203.0.113.44' });
    expect(LIMITE_API.limit).not.toHaveBeenCalled();
  });

  it.each(['/api/consentimiento', '/api/evento', '/api/csp'])('%s usa el contador general', async (ruta) => {
    const LIMITE_FORMULARIO = limite(true);
    const LIMITE_API = limite(false);
    const r = await worker.fetch(post(ruta), env({ LIMITE_FORMULARIO, LIMITE_API } as unknown as Partial<Env>));
    expect(r.status).toBe(429);
    expect(LIMITE_API.limit).toHaveBeenCalledWith({ key: `${ruta.slice(5)}:203.0.113.44` });
    expect(LIMITE_FORMULARIO.limit).not.toHaveBeenCalled();
  });

  it('dentro del cupo, la petición sigue su camino', async () => {
    const LIMITE_API = limite(true);
    const r = await worker.fetch(post('/api/evento'), env({ LIMITE_API } as unknown as Partial<Env>));
    expect(r.status).toBe(400); // {} no es una acción: llegó al manejador
  });

  it('sin enlace (pruebas, vistas previas) o si el contador falla, se deja pasar sin escribir la IP', async () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect((await worker.fetch(post('/api/evento'), env())).status).toBe(400);
    expect((await worker.fetch(post('/api/evento'), env({ LIMITE_API: limite('falla') } as unknown as Partial<Env>))).status).toBe(400);
    expect(err).toHaveBeenCalledOnce();
    expect(String(err.mock.calls[0]![0])).not.toContain('203.0.113');
  });

  it('sin IP usa una clave común; GET y /api/pais no gastan cupo', async () => {
    const LIMITE_API = limite(true);
    const e = env({ LIMITE_API } as unknown as Partial<Env>);
    await worker.fetch(new Request('https://synentor.com/api/evento', { method: 'POST', headers: { Origin: 'https://synentor.com' }, body: '{}' }), e);
    expect(LIMITE_API.limit).toHaveBeenCalledWith({ key: 'evento:sin-ip' });
    LIMITE_API.limit.mockClear();
    await worker.fetch(new Request('https://synentor.com/api/evento'), e);
    await worker.fetch(new Request('https://synentor.com/api/pais'), e);
    expect(LIMITE_API.limit).not.toHaveBeenCalled();
  });

  it('wrangler.jsonc declara los dos contadores (formulario más estricto)', () => {
    const w = readFileSync('wrangler.jsonc', 'utf8');
    const bloque = w.slice(w.indexOf('"ratelimits"'));
    expect(bloque).toMatch(/"name": "LIMITE_FORMULARIO"[\s\S]*?"limit": 5, "period": 60/);
    expect(bloque).toMatch(/"name": "LIMITE_API"[\s\S]*?"limit": 60, "period": 60/);
  });
});
