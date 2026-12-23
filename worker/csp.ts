// Política de contenido (CSP) de la web, en modo INFORME (AS12, auditoría de seguridad W2): el navegador no bloquea nada,
// solo avisa a /api/csp de lo que habría bloqueado. Pasar a obligatoria (cabecera «Content-Security-Policy») es una
// decisión de gerencia tras una semana sin avisos legítimos (docs/SEGURIDAD-CSP.md).
//
// Sin 'unsafe-inline' en script-src: la web no lleva ningún script en línea que se ejecute (los de Astro salen a
// /_astro/, astro.config.mjs; los datos de la cabecera van en un bloque JSON). Lo vigila pruebas/csp.test.ts sobre dist/.
// Los orígenes de fuera son los de Turnstile, la baliza de Cloudflare y las herramientas de cookies de
// src/datos/analitica.ts (solo se cargan si la persona las acepta). Una herramienta nueva = su origen aquí.

const DIRECTIVAS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['default-src', ["'self'"]],
  [
    'script-src',
    [
      "'self'",
      'https://challenges.cloudflare.com',
      'https://static.cloudflareinsights.com',
      'https://www.googletagmanager.com',
      'https://www.clarity.ms',
      'https://scripts.clarity.ms',
      'https://connect.facebook.net',
      'https://snap.licdn.com',
    ],
  ],
  ['style-src', ["'self'", "'unsafe-inline'"]],
  ['img-src', ["'self'", 'data:', 'https://www.googletagmanager.com', 'https://*.google-analytics.com', 'https://*.clarity.ms', 'https://c.bing.com', 'https://www.facebook.com', 'https://px.ads.linkedin.com']],
  ['font-src', ["'self'", 'data:']],
  [
    'connect-src',
    [
      "'self'",
      'https://cloudflareinsights.com',
      'https://*.google-analytics.com',
      'https://*.analytics.google.com',
      'https://www.googletagmanager.com',
      'https://*.clarity.ms',
      'https://www.facebook.com',
      'https://px.ads.linkedin.com',
    ],
  ],
  ['frame-src', ['https://challenges.cloudflare.com']],
  ['frame-ancestors', ["'none'"]],
  ['base-uri', ["'self'"]],
  // El pago con tarjeta (worker/pago.ts) envía el formulario firmado a la página del banco: Redsys real y de pruebas.
  ['form-action', ["'self'", 'https://sis.redsys.es', 'https://sis-t.redsys.es:25443']],
  ['object-src', ["'none'"]],
  ['report-uri', ['/api/csp']],
  ['report-to', ['csp']],
];

export const POLITICA_CSP = DIRECTIVAS.map(([d, v]) => `${d} ${v.join(' ')}`).join('; ');

/** Dónde manda el navegador los avisos con la API de informes moderna (la directiva report-to). */
export const PUNTOS_DE_INFORME = 'csp="/api/csp"';

/** La política de la página del KYC a distancia (docs/BUZON-KYC.md): OBLIGATORIA y solo con lo de la propia web, sin ninguna
 *  herramienta de fuera. La pone public/_headers en /ca/kyc/ y /es/kyc/ (tiene que ser igual: pruebas/kyc-pagina.test.ts). */
export const POLITICA_KYC =
  "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self' data:; connect-src 'self'; " +
  "base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
