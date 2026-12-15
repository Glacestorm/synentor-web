// Cabeceras de seguridad de las respuestas del propio Worker («/» y «/api/*»), que no pasan por public/_headers.
// Son las MISMAS que _headers pone a todo lo estático (lo comprueba pruebas/cabeceras-worker.test.ts): si cambia una,
// cambian las dos. Auditoría de seguridad, W5 (AS15) y W2 (AS12: la política de contenido, en modo informe).
import { POLITICA_CSP, PUNTOS_DE_INFORME } from './csp';

export const CABECERAS_SEGURIDAD: Readonly<Record<string, string>> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Content-Security-Policy-Report-Only': POLITICA_CSP,
  'Reporting-Endpoints': PUNTOS_DE_INFORME,
};

/** La misma respuesta con las cabeceras de seguridad (las que ya traiga una respuesta con otro valor, se sustituyen). */
export function conCabeceras(r: Response): Response {
  const h = new Headers(r.headers);
  for (const [k, v] of Object.entries(CABECERAS_SEGURIDAD)) h.set(k, v);
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
}
