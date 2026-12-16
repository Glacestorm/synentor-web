# Política de contenido (CSP), formulario y límites de la web (AS12, AS13)

Auditoría de seguridad de diciembre de 2026, apartados W2 y W6. Estado al subirlo: **modo informe**.

## Política de contenido (AS12)

- Un solo origen: `worker/csp.ts`. La misma línea va en `public/_headers` (lo estático) y en `worker/cabeceras.ts`
  (las respuestas del Worker); `pruebas/cabeceras-worker.test.ts` comprueba que son iguales.
- Va en la cabecera `Content-Security-Policy-Report-Only`: el navegador **no bloquea nada**, solo avisa a `/api/csp`.
- Sin `'unsafe-inline'` en los scripts: la web no tiene scripts en línea que se ejecuten. Astro saca todos a `/_astro/`
  (`assetsInlineLimit: 0` en `astro.config.mjs`) y los datos de la cabecera van en un bloque
  `<script type="application/json" id="datos-cabecera">`, que el navegador no ejecuta. `pruebas/csp.test.ts` recorre
  `dist/` y falla si aparece un script en línea, un `onclick=` o un `javascript:`.
- Los estilos sí llevan `'unsafe-inline'` (hay `style="…"` en las ilustraciones): no ejecutan código.
- Orígenes de fuera: Turnstile, la baliza de Cloudflare y las herramientas de cookies de `src/datos/analitica.ts`
  (Google Analytics, Clarity y, si se ponen, Meta y LinkedIn). **Una herramienta nueva = su origen en `worker/csp.ts`**
  (la prueba lo exige para las cuatro).

### Los avisos

`POST /api/csp` (`worker/informeCsp.ts`) escribe una línea por aviso en los registros del Worker (Cloudflare →
Workers → synentor-web → Logs): `csp: <directiva> <origen bloqueado> <ruta de la página>`. Nunca la dirección completa
(puede llevar parámetros), la IP ni el navegador. No se guarda en ninguna base.

### Pasar a obligatoria (decisión de gerencia)

1. Dejarla una semana en informe y mirar los registros: buscar `csp:`.
2. Si solo salen extensiones del navegador (`chrome-extension`, `moz-extension`) o nada, cambiar en `worker/cabeceras.ts`
   y en `public/_headers` el nombre de la cabecera a `Content-Security-Policy` (la política no cambia).
3. Si sale un origen legítimo, añadirlo en `worker/csp.ts` y volver a empezar la semana.

## Formulario y avisos solo desde la web (AS13)

- `/api/contacto` y `/api/consentimiento` exigen `Origin` (o, si no viene, `Referer`) de `synentor.com` o
  `www.synentor.com`, con la misma regla que ya tenía `/api/evento` (`origenPermitido`, `src/lib/eventos.ts`). Si no,
  403 `origen`, sin mirar Turnstile ni escribir nada.
- Turnstile: además de `success`, el `hostname` de la respuesta tiene que ser uno de los dominios de producción. Un
  testigo resuelto en otra web con nuestra clave pública no vale.

## Límite de peticiones (AS13)

- Enlace «Rate Limiting» de Cloudflare (`ratelimits` en `wrangler.jsonc`; `worker/limite.ts`): el formulario, 5
  peticiones por minuto e IP (`LIMITE_FORMULARIO`); consentimiento, contador y avisos, 60 por minuto (`LIMITE_API`).
  El pago con tarjeta (`/api/pago/tarifa` y `/api/pago/encargo`) usa el contador del formulario con su propia clave
  (`pago:<ip>`); el aviso del banco (`/api/pago/aviso`) no tiene límite ni pide el origen de la web: lo manda el servidor de
  Redsys y vale por su firma.
- `form-action` deja enviar formularios a la propia web y a Redsys (`https://sis.redsys.es` y el entorno de pruebas
  `https://sis-t.redsys.es:25443`): el pago con tarjeta lleva al cliente a la página del banco (`docs/PAGO-CON-TARJETA.md`).
  Pasado el cupo, 429 con `Retry-After: 60`. Solo cuentan los POST.
- La IP solo es la clave del contador; no se escribe en los registros.
- Sin el enlace (vistas previas, pruebas) o si el contador de Cloudflare falla, se deja pasar: el formulario sigue
  protegido por el origen y Turnstile.
