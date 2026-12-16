// @ts-check
import { defineConfig } from 'astro/config';

// Web estática: Astro genera dist/ y Cloudflare Workers la sirve (wrangler.jsonc).
export default defineConfig({
  site: 'https://synentor.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Ningún script en línea (AS12): Astro mete en la página los scripts pequeños si caben en este límite; con 0, todos
  // salen a /_astro/ y la política de contenido no necesita 'unsafe-inline' (lo vigila pruebas/csp.test.ts).
  vite: { build: { assetsInlineLimit: 0 } },
});
