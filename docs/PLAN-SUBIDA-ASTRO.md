# Plan para subir Astro (AS14)

Medido el 15/12/2026 con `npm audit` sobre `main`.

## Dónde estamos

- La web usa Astro 5.18.2, la última de la rama 5. Ya no recibe arreglos: todos los avisos de Astro se arreglan en la 6.x
  o la 7.x (la última, 7.5.2).
- `npm audit --omit=dev` (lo que llega a la web publicada) da **0 vulnerabilidades**: Astro solo se usa para construir;
  la web es HTML estático y no hay servidor de Astro.
- `npm audit` completo da 7 avisos (1 crítico, 2 altos) de Astro y sus dependencias. Por qué hoy no nos tocan:
  - **Crítico, ejecución de código al optimizar imágenes AVIF**, y los de `sharp`: la web no usa `astro:assets`
    (`<Image>` o `<Picture>`); las imágenes van tal cual desde `public/`. No se optimiza ninguna imagen.
  - **XSS en `define:vars`**: la web ya no usa `define:vars` (AS12 lo cambió por un bloque JSON).
  - Islas de servidor, SSR, `@astrojs/node`, transiciones de vista y el error de página prerenderizada: la web es
    estática (`output: 'static'`) y no usa ninguna de esas piezas.
  - `zod`, `esbuild` (servidor de desarrollo) y `css-what`/`svgo`: solo al construir, con contenido nuestro.
- `wrangler` se ha subido a 4.173.1 en la misma propuesta: arregla los dos avisos altos de `miniflare`/`ws`.

## Probado: Astro 7.5.2

Se probó en local el 15/12: construye las 50 páginas y pasan todas las pruebas, pero **cambia el HTML**:

- Quita espacios entre etiquetas (`</svg> Menú` pasa a `</svg>Menú`): en algunos botones el icono queda pegado al
  texto.
- Reparte el CSS en otros ficheros (unos 1.000 bytes distintos).

Por eso no se sube a ciegas.

## Pasos

1. En una rama: `npm install --save-exact astro@7` y `npm run build`.
2. Comparar `dist/` con la versión anterior (normalizando los nombres con huella) y revisar a ojo, en los siete idiomas,
   la cabecera, el menú del móvil, los botones con icono, la portada y el configurador de precios.
3. Arreglar los espacios que se pierdan con un `gap` en el CSS (`src/estilos/marca.css`), nunca con `&nbsp;`.
4. Subir la versión mínima de Node en `package.json` (`engines`) si Astro la pide (la 7.5 pide 22.23.4).
5. Pruebas, construcción y una vista previa en Cloudflare antes de fusionar.

Dependabot no propone subidas mayores de Astro (`.github/dependabot.yml`): se hacen con este plan. Las menores y de
parche sí llegan cada lunes.

**Esfuerzo**: medio día. **Cuándo**: decide gerencia; no hay riesgo hoy para la web publicada.
