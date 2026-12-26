// Las páginas construidas (dist/): una por idioma con textos y página, con sus metadatos y sin marcadores sin rellenar.
// Necesita la web construida antes: npm run build (la CI construye antes de las pruebas).
/// <reference types="node" />
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { TEXTOS } from '../src/i18n/t';
import { enlaceDemostracion } from '../src/i18n/agenda';
import { TARIFA } from '../src/lib/precios/tarifa';
import { PAGINAS, ruta, type Idioma } from '../src/i18n/idiomas';
import { TURNSTILE_SITEKEY } from '../src/datos/turnstile';
import { HERRAMIENTAS } from '../src/datos/analitica';
import { COOKIES, PROVEEDORES } from '../src/datos/legal';
import { herramientasValidas } from '../src/lib/consentimiento';
import { EMPRESA } from '../src/datos/empresa';
import { despachosMuv, equiposMuv, licenciaMuv } from '../src/lib/precios/filasTarifa';
import { euros } from '../src/lib/formato';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const idiomas = Object.keys(TEXTOS) as Idioma[];
const fichero = (r: string) => join(DIST, r, 'index.html');
/** El HTML visible: sin scripts ni atributos data-* (donde van los textos que rellena el navegador). */
const visible = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/\sdata-[a-z-]+="[^"]*"/g, '');
/** El texto tal como lo lee una persona: sin las entidades con que Astro escribe «&», «'» o «"». */
const desescapa = (html: string) =>
  html
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

describe('páginas construidas', () => {
  it('la web está construida (si no: npm run build)', () => {
    expect(existsSync(DIST)).toBe(true);
  });

  for (const idioma of idiomas) {
    for (const pagina of PAGINAS) {
      const r = ruta(pagina, idioma);
      it(`${r}: existe, con título, descripción, canónica y enlaces de idioma`, () => {
        expect(existsSync(fichero(r))).toBe(true);
        const html = readFileSync(fichero(r), 'utf8');
        expect(html).toMatch(/<title>[^<]{5,}<\/title>/);
        expect(html).toMatch(/<meta name="description" content="[^"]{10,}"/);
        expect(html).toContain(`<link rel="canonical" href="https://synentor.com${r}">`);
        expect((html.match(/<link rel="alternate" hreflang="/g) ?? []).length).toBe(idiomas.length + 1);
        expect(html).toContain(`<html lang="${idioma}"`);
      });

      it(`${r}: el pie enlaza a la página de LinkedIn de la empresa, en otra pestaña y con su texto para lectores de pantalla`, () => {
        const html = readFileSync(fichero(r), 'utf8');
        const pie = html.slice(html.indexOf('<footer'));
        const escapa = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        // Astro añade su atributo de estilos con ámbito (data-astro-cid-…) a los enlaces del pie.
        expect(pie).toMatch(
          new RegExp(
            `<a href="${escapa(EMPRESA.redes.linkedin)}" target="_blank" rel="noopener noreferrer" ` +
              `aria-label="${escapa(TEXTOS[idioma]!.pie.linkedin)}"( data-astro-cid-[a-z0-9]+)?>LinkedIn</a>`,
          ),
        );
      });

      it(`${r}: título y descripción de buscador (≤60 y ≤160 caracteres), og:locale y un bloque de datos estructurados`, () => {
        const html = readFileSync(fichero(r), 'utf8');
        const titulo = html.match(/<title>([^<]*)<\/title>/)![1]!;
        const descripcion = html.match(/<meta name="description" content="([^"]*)"/)![1]!;
        expect([...desescapa(titulo)].length, titulo).toBeLessThanOrEqual(60);
        expect([...desescapa(descripcion)].length, descripcion).toBeLessThanOrEqual(160);
        expect(html).toMatch(/<meta property="og:locale" content="[a-z]{2}_[A-Z]{2}"/);
        const bloques = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
        expect(bloques).toHaveLength(1);
        const grafo = JSON.parse(bloques[0]![1]!) as { '@context': string; '@graph': { '@type': string; name?: string }[] };
        expect(grafo['@context']).toBe('https://schema.org');
        expect(grafo['@graph'].find((n) => n['@type'] === 'WebPage')?.name).toBe(desescapa(titulo));
      });

      it(`${r}: ningún marcador sin rellenar, «undefined» ni «NaN» a la vista`, () => {
        const v = visible(readFileSync(fichero(r), 'utf8'));
        expect(v.match(/\{[a-zA-Z0-9]+\}/g) ?? []).toEqual([]);
        expect(v).not.toMatch(/\bundefined\b|\bNaN\b/);
      });
    }
  }

  it('los dos botones «Pide una demostración» de la portada llevan data-evento, en todos los idiomas', () => {
    for (const idioma of idiomas) {
      const html = readFileSync(fichero(ruta('inicio', idioma)), 'utf8');
      const botones = html.match(/<a\b[^>]*data-evento="demostracion"[^>]*>/g) ?? [];
      expect(botones.length, idioma).toBe(2);
      for (const b of botones) expect(b, idioma).toContain(`href="${enlaceDemostracion(idioma)}"`);
    }
  });

  it('la portada cuenta los 37 años de banca del fundador, sin su nombre ni la entidad, en todos los idiomas (gerencia, 22/12/2026)', () => {
    for (const i of idiomas) {
      const { titulo, texto } = TEXTOS[i]!.inicio.historia.fundador;
      const html = desescapa(readFileSync(fichero(ruta('inicio', i)), 'utf8'));
      expect(html, i).toContain(`<h3>${titulo}</h3>`);
      expect(html, i).toContain(texto);
      expect(`${titulo} ${texto}`.match(/\d+/g), i).toEqual(['37', '37']);
    }
  });

  it('P06 ninguna página lleva la baliza de Cloudflare escrita en el HTML ni Umami; solo la añade el cargador', () => {
    for (const idioma of idiomas) {
      for (const pagina of PAGINAS) {
        const html = readFileSync(fichero(ruta(pagina, idioma)), 'utf8');
        expect(html.toLowerCase(), ruta(pagina, idioma)).not.toContain('umami');
        // La dirección puede salir dentro del código empaquetado del cargador; lo que no puede haber es una etiqueta script con ella.
        const etiquetas = html.match(/<script\b[^>]*>/g) ?? [];
        for (const e of etiquetas) expect(e, ruta(pagina, idioma)).not.toContain('cloudflareinsights');
      }
    }
    const es = readFileSync(fichero(ruta('inicio', 'es')), 'utf8');
    expect(es.match(/data-evento="demostracion"/g) ?? []).toHaveLength(2);
  });

  it('la portada dice qué es y dónde: Andorra, España y Europa en el título y el antetítulo dentro del H1, en todos los idiomas', () => {
    const espana: Record<string, RegExp> = { ca: /Espanya/, es: /España/, en: /Spain/, fr: /Espagne/, pt: /Espanha/, it: /Spagna/, de: /Spanien/ };
    for (const idioma of idiomas) {
      const html = readFileSync(fichero(ruta('inicio', idioma)), 'utf8');
      const titulo = desescapa(html.match(/<title>([^<]*)<\/title>/)![1]!);
      expect(titulo, idioma).toMatch(/Andorr/);
      expect(titulo, idioma).toMatch(espana[idioma]!);
      expect(titulo, idioma).toMatch(/Europ/);
      // Lo que está disponible cambia de un país a otro: la descripción remite a la web en vez de prometerlo todo.
      expect(desescapa(html.match(/<meta name="description" content="([^"]*)"/)![1]!), idioma).toMatch(espana[idioma]!);
      const h1 = desescapa(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)![1]!.replace(/<[^>]+>/g, ' '));
      expect(h1, idioma).toContain(TEXTOS[idioma]!.inicio.portada.antetitulo);
      expect(h1, idioma).toContain(TEXTOS[idioma]!.inicio.portada.titulo);
      expect((html.match(/<h1\b/g) ?? []).length, idioma).toBe(1);
    }
  });

  it('llms.txt: los datos de la empresa y ningún importe que no esté en las páginas de Precios o Servicios', () => {
    const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
    expect(llms.startsWith(`# ${EMPRESA.marca}\n`)).toBe(true);
    for (const dato of [EMPRESA.razonSocial, EMPRESA.correo, EMPRESA.telefono.texto, EMPRESA.direccion.linea, EMPRESA.redes.linkedin])
      expect(llms, dato).toContain(dato);
    const paginas = ['precios', 'servicios'].map((p) => desescapa(readFileSync(fichero(ruta(p as 'precios', 'es')), 'utf8'))).join('\n');
    const importes = llms.match(/\d[\d.,]* €/g) ?? [];
    expect(importes.length).toBeGreaterThan(10);
    for (const importe of importes) expect(paginas, importe).toContain(importe);
    expect(llms).not.toMatch(/gmail|hotmail|outlook|yahoo/i);
  });

  it('la franja de idioma escribe el nombre del idioma como va en una frase («en español», no «en Español»)', () => {
    const html = readFileSync(fichero(ruta('inicio', 'ca')), 'utf8');
    expect(html).toContain('"idioma":"español"');
    expect(html).not.toContain('nombres[pedido]');
  });

  it('cabeceras de seguridad para todo lo estático (_headers)', () => {
    const cab = readFileSync(join(DIST, '_headers'), 'utf8');
    expect(cab).toMatch(/^\/\*$/m);
    for (const linea of [
      'X-Content-Type-Options: nosniff',
      'Referrer-Policy: strict-origin-when-cross-origin',
      'X-Frame-Options: DENY',
      'Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()',
      'Strict-Transport-Security: max-age=31536000; includeSubDomains; preload',
    ])
      expect(cab).toContain(`  ${linea}`);
  });

  it('lo que Astro genera en /_astro/ (nombre con huella) se guarda un año en el navegador; las páginas, no', () => {
    const cab = readFileSync(join(DIST, '_headers'), 'utf8');
    const bloque = cab.split(/^(?=\/)/m).find((b) => b.startsWith('/_astro/*\n'));
    expect(bloque).toContain('  Cache-Control: public, max-age=31536000, immutable');
    expect(cab.match(/immutable/g)).toHaveLength(1);
  });

  it('la imagen para redes (og:image) declara su tipo, su tamaño real y un texto alternativo en cada idioma', () => {
    const png = readFileSync(join(DIST, 'marca', 'portada.png'));
    const [ancho, alto] = [png.readUInt32BE(16), png.readUInt32BE(20)];
    for (const idioma of idiomas) {
      const html = readFileSync(fichero(ruta('inicio', idioma)), 'utf8');
      expect(html, idioma).toContain('<meta property="og:image:type" content="image/png">');
      expect(html, idioma).toContain(`<meta property="og:image:width" content="${ancho}">`);
      expect(html, idioma).toContain(`<meta property="og:image:height" content="${alto}">`);
      expect(html, idioma).toMatch(/<meta property="og:image:alt" content="Synentor\. [^"]+">/);
    }
  });

  it('el logotipo de la cabecera es la versión reducida en WebP (≤ 10 KB cada una), no el PNG de 780 px del kit', () => {
    for (const n of ['or-fosc-sense-descriptor-336.webp', 'or-fosc-sense-descriptor-504.webp']) {
      const webp = readFileSync(join(DIST, 'marca', n));
      expect(webp.subarray(8, 12).toString('latin1'), n).toBe('WEBP');
      expect(webp.length, n).toBeLessThanOrEqual(10 * 1024);
    }
    for (const html of [...idiomas.map((i) => fichero(ruta('inicio', i))), join(DIST, '404.html')].map((f) => readFileSync(f, 'utf8'))) {
      const logo = html.match(/<a href="[^"]*"[^>]*>\s*<img([^>]*)>/)![1]!;
      expect(logo).toContain('src="/marca/or-fosc-sense-descriptor-336.webp"');
      expect(logo).toContain('/marca/or-fosc-sense-descriptor-504.webp 504w');
      expect(logo).not.toContain('.png');
    }
  });

  it('el selector de idioma se nombra con el texto que se ve (WCAG 2.5.3) y la franja de idioma es una zona con nombre', () => {
    for (const idioma of idiomas) {
      const html = readFileSync(fichero(ruta('inicio', idioma)), 'utf8');
      const resumen = html.match(/<details class="idiomas"[^>]*>\s*<summary([^>]*)>([\s\S]*?)<\/summary>/)!;
      expect(resumen[1], idioma).not.toContain('aria-label');
      expect(resumen[2], idioma).toContain(idioma.toUpperCase());
      expect(html, idioma).toMatch(/<aside class="franja" id="franja-idioma" aria-label="[^"]+"/);
    }
  });

  it('Contacto lleva el widget de Turnstile con la clave del sitio (pública) en todos los idiomas', () => {
    expect(TURNSTILE_SITEKEY).toMatch(/^0x4[A-Za-z0-9_-]{18,}$/);
    for (const idioma of idiomas) {
      const html = readFileSync(fichero(ruta('contacto', idioma)), 'utf8');
      expect(html, idioma).toContain(`data-sitekey="${TURNSTILE_SITEKEY}"`);
      expect(html, idioma).toContain('https://challenges.cloudflare.com/turnstile/v0/api.js');
    }
  });

  it('Servicios explica el control de costes y lleva la tarjeta de gestorías, en todos los idiomas (diseño §18)', () => {
    for (const idioma of idiomas) {
      const html = readFileSync(fichero(ruta('servicios', idioma)), 'utf8');
      const t = TEXTOS[idioma]!.servicios;
      expect(html, idioma).toContain('id="costes"');
      expect(html, idioma).toContain('id="gestorias"');
      expect(html, idioma).toContain(t.modulos.costes.nombre);
      // El principio de cada punto (hasta un apóstrofo o un «&», que Astro escribe como entidad).
      for (const punto of t.costes.puntos) expect(visible(html), idioma).toContain(punto.split(/['’&]/)[0].slice(0, 25));
      expect(html, idioma).toContain(`${ruta('contacto', idioma)}?asunto=gestorias`);
    }
  });

  // AP14 (gerencia, 15/12/2026): la garantía de migración sale en Servicios, en cada idioma, con los días de la tarifa.
  it('Servicios: la garantía de migración, con los días de la tarifa y el primer mes gratis', () => {
    for (const idioma of idiomas) {
      const html = desescapa(readFileSync(fichero(ruta('servicios', idioma)), 'utf8'));
      const t = TEXTOS[idioma]!.servicios.migracion.garantia;
      expect(html, idioma).toContain(t.replace('{dias}', String(TARIFA.garantiaMigracion.dias)));
    }
  });

  it('Servicios: MUV cuenta los plazos y el uso para family offices, y ya no le falta la edición en tiempo real (diseño §7.2)', () => {
    for (const idioma of idiomas) {
      const html = desescapa(readFileSync(fichero(ruta('servicios', idioma)), 'utf8'));
      const muv = html.match(/<section[^>]*id="muv"[\s\S]*?<\/section>/)![0];
      const t = TEXTOS[idioma]!.servicios.muv;
      for (const texto of [t.plazos, t.familyOffices, t.enDesarrollo]) expect(muv, idioma).toContain(texto);
      expect(t.plazos, idioma).toMatch(/Andorr/);
      expect(t.familyOffices, idioma).toMatch(/family offices?/i);
      // La edición en tiempo real ya está en MUV: no puede seguir entre lo que falta.
      expect(t.enDesarrollo, idioma).not.toMatch(/tiempo real|temps real|real-time|temps réel|tempo real|Echtzeit/i);
      // Family offices es un uso de MUV con sus plantillas, no una especialidad de la casa.
      expect(muv, idioma).not.toMatch(/especiali|speciali|spéciali|spezial/i);
    }
    const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
    expect(llms).toContain(TEXTOS.es!.servicios.muv.plazos);
    expect(llms).toContain(TEXTOS.es!.servicios.muv.familyOffices);
  });

  it('Ciberseguridad (gerencia, 22/12/2026): ventajas, «en breve disponible», y la criptografía poscuántica en desarrollo', () => {
    for (const idioma of idiomas) {
      const servicios = desescapa(readFileSync(fichero(ruta('servicios', idioma)), 'utf8'));
      const seccion = (id: string) => servicios.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))![0];
      const t = TEXTOS[idioma]!.servicios.ciberseguridad;
      const modulo = seccion('ciberseguridad');
      for (const x of [t.etiqueta, t.titulo, t.nota, ...t.ventajas.flatMap((v) => [v.titulo, v.texto])]) expect(modulo, idioma).toContain(x);
      expect(modulo, idioma).toContain(`${ruta('contacto', idioma)}?asunto=informacion`);
      const pq = seccion('poscuantica');
      // Lo que aún no existe se dice: su etiqueta y la frase «todavía no la incluye» van juntas.
      for (const x of [t.poscuantica.etiqueta, t.poscuantica.nota, ...t.poscuantica.puntos.map((v) => v.texto)]) expect(pq, idioma).toContain(x);
      expect(t.poscuantica.etiqueta, idioma).not.toBe(t.etiqueta);
      // Es criptografía poscuántica (algoritmos), no «cuántica» (equipos), y no promete nada inviolable.
      expect(t.poscuantica.titulo, idioma).toMatch(/p[oó]st?[- ]?(cu|qu)/i);
      expect(modulo + pq, idioma).not.toMatch(/inviolable|invulnerable|unbreakable|incassable|inviolabile|unknackbar|100\s?%/i);
      const inicio = desescapa(readFileSync(fichero(ruta('inicio', idioma)), 'utf8'));
      const ti = TEXTOS[idioma]!.inicio.ciberseguridad;
      for (const x of [ti.etiqueta, ti.titulo, ti.texto, `${ruta('servicios', idioma)}#ciberseguridad`]) expect(inicio, idioma).toContain(x);
    }
    const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
    const es = TEXTOS.es!.servicios.ciberseguridad;
    for (const x of [`(${es.etiqueta})`, `(${es.poscuantica.etiqueta})`, es.poscuantica.nota]) expect(llms).toContain(x);
  });

  it('Precios lleva las filas del Obrador y de las gestorías y la tarjeta de gestorías (diseño §18)', () => {
    for (const idioma of idiomas) {
      const html = readFileSync(fichero(ruta('precios', idioma)), 'utf8');
      const t = TEXTOS[idioma]!;
      expect(html, idioma).toContain(t.precios.tablas.paqueteObrador);
      expect(html, idioma).toContain(t.precios.tablas.paqueteGestion);
      expect(html, idioma).toContain(t.precios.tablas.paqueteMicro);
      expect(html, idioma).toContain(t.precios.tablas.sinIgi);
      expect(html, idioma).toContain('class="con-igi"');
      expect(html, idioma).toContain(t.precios.tablas.gestorias);
      expect(html, idioma).toContain('id="gestorias"');
      expect(html, idioma).toContain(`${ruta('contacto', idioma)}?asunto=gestorias`);
    }
  });

  it('las páginas legales siguen el modelo de la APDA y solo enseñan lo que está activo (diseño §19)', () => {
    for (const idioma of idiomas) {
      const cookies = readFileSync(fichero(ruta('cookies', idioma)), 'utf8');
      // Las necesarias, siempre; las de una herramienta, solo si la web la tiene activa (src/datos/analitica.ts).
      const activas = herramientasValidas(HERRAMIENTAS);
      const esta = (h: keyof typeof activas | null) => h === null || activas[h] !== null;
      for (const c of COOKIES) {
        const celda = `<code>${c.nombre.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`;
        if (esta(c.herramienta)) expect(cookies, `${idioma} ${c.nombre}`).toContain(celda);
        else expect(cookies, `${idioma} ${c.nombre}`).not.toContain(celda);
      }
      const ninguna = TEXTOS[idioma]!.legal.cookies.ninguna;
      if (Object.values(activas).some((v) => v !== null)) expect(cookies, idioma).not.toContain(ninguna);
      else expect(cookies, idioma).toContain(ninguna);
      expect(cookies, idioma).toContain('href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer"');
      // En el móvil cada fila sale como una ficha: cada celda lleva el nombre de su columna.
      const col = TEXTOS[idioma]!.legal.tablas;
      expect(cookies, idioma).toContain(`data-etiqueta="${col.finalidad}"`);
      expect(cookies, idioma).toContain(`data-etiqueta="${col.duracion}"`);

      const privacidad = readFileSync(fichero(ruta('privacidad', idioma)), 'utf8');
      for (const p of ['Cloudflare', 'Resend']) expect(privacidad, idioma).toContain(p);
      // Cada proveedor de una herramienta, solo si está activa (por su política: la de Microsoft es la misma que la de Clarity).
      for (const p of PROVEEDORES.filter((q) => q.herramienta && !PROVEEDORES.some((o) => o.herramienta === null && o.politica === q.politica))) {
        if (esta(p.herramienta)) expect(privacidad, `${idioma} ${p.id}`).toContain(`href="${p.politica}"`);
        else expect(privacidad, `${idioma} ${p.id}`).not.toContain(`href="${p.politica}"`);
      }
      expect(privacidad, idioma).toContain(`data-etiqueta="${col.garantia}"`);
      expect(privacidad, idioma).toContain('href="https://www.apda.ad/"');
      expect(privacidad, idioma).toContain(`href="${ruta('cookies', idioma)}"`);

      const aviso = readFileSync(fichero(ruta('aviso-legal', idioma)), 'utf8');
      expect(aviso, idioma).toContain(`href="${ruta('privacidad', idioma)}"`);
      expect(visible(aviso), idioma).not.toMatch(/\{[a-zA-Z]+\}/);
      // Textos legales rehechos (gerencia, 16/12/2026): tribunales y leyes de Andorra, cláusula de nulidad parcial, la
      // decisión de adecuación de la UE y sin compromisos de revisión periódica.
      const plano = (h: string) => desescapa(visible(h).replace(/<[^>]+>/g, ' '));
      expect(plano(aviso), idioma).toMatch(/2010\/625|Andorr/);
      expect(plano(aviso).match(/Andorr/g)!.length, idioma).toBeGreaterThanOrEqual(3);
      // 12 desde el 20/12/2026: el apartado de Synentor Facturación.
      expect(aviso.match(/<h2[^>]*>/g)!.length, idioma).toBe(12);
      // El programa, su dirección y el servidor del Pirineo (gerencia, 20/12/2026), en el aviso legal y en la privacidad.
      for (const html of [aviso, privacidad]) {
        expect(html, idioma).toContain('href="https://facturacio.synentor.com"');
        expect(plano(html), idioma).toMatch(/Synentor Factura/);
      }
      expect(plano(privacidad), idioma).toMatch(/Google/);
      expect(plano(privacidad), idioma).toContain('2010/625');
      const cookiesHtml = readFileSync(fichero(ruta('cookies', idioma)), 'utf8');
      expect(plano(cookiesHtml), idioma).not.toMatch(/una vez al año|un cop l’any|once a year|une fois par an|uma vez por ano|una volta all’anno|einmal im Jahr/i);
      // El NRT (gerencia, 16/12/2026) en el aviso legal y en la privacidad, con la dirección nueva; nada «en trámite».
      for (const [nombre, html] of [['aviso', aviso], ['privacidad', privacidad]] as const) {
        const texto = desescapa(visible(html));
        expect(texto, `${idioma} ${nombre}`).toContain(EMPRESA.nrt);
        // Entero en una línea (gerencia, 16/12/2026): el número sin corte y pegado a «NRT…:» con un espacio que no se parte.
        expect(texto, `${idioma} ${nombre}`).toContain(`:\u00a0<span class="sin-corte">${EMPRESA.nrt}</span>`);
        if (nombre === 'privacidad') expect(texto, `${idioma} ${nombre}`).toContain(`:\u00a0<span class="sin-corte">${EMPRESA.telefono.texto}</span>`);
        expect(texto, `${idioma} ${nombre}`).toContain(EMPRESA.direccion.linea);
        expect(texto, `${idioma} ${nombre}`).not.toMatch(/NRT[^.<]{0,45}(tr[aà]mit|pending|en cours|em curso|in corso|Bearbeitung)|Carlemany/i);
      }
    }
  });

  it('el pie de todas las páginas lleva la razón social, el NRT y la dirección nueva (gerencia, 16/12/2026)', () => {
    for (const idioma of idiomas)
      for (const pagina of PAGINAS) {
        const texto = desescapa(visible(readFileSync(fichero(ruta(pagina, idioma)), 'utf8')));
        const pie = texto.match(/<footer[\s\S]*?<\/footer>/)![0];
        expect(pie, `${idioma} ${pagina}`).toMatch(new RegExp(`${EMPRESA.razonSocial.replace(/[.,]/g, '\\$&')} · <span class="sin-corte"[^>]*>NRT ${EMPRESA.nrt}</span>`));
        expect(pie, `${idioma} ${pagina}`).toContain(EMPRESA.direccion.linea);
        expect(pie, `${idioma} ${pagina}`).toMatch(new RegExp(`<a class="sin-corte"[^>]*href="tel:\\${EMPRESA.telefono.enlace}"[^>]*>\\${EMPRESA.telefono.texto}</a>`));
        expect(pie, `${idioma} ${pagina}`).not.toMatch(/NRT (en|in|em) |pending|Carlemany/i);
      }
  });

  it('Precios lleva el configurador con sus textos', () => {
    for (const idioma of idiomas) {
      const html = readFileSync(fichero(ruta('precios', idioma)), 'utf8');
      expect(html).toMatch(/id="configurador"[^>]*data-textos="/);
    }
  });

  // Gerencia, 22/11/2026: tarifa nueva de MUV, jornada a 790 € y paquete Completo a 1.069 €. Las cifras, a mano; cómo
  // se escribe cada importe en cada idioma lo da el formateador.
  it('MUV: Servicios y Precios dicen la licencia desde el primer usuario y los dos equipos, y nada es gratis', () => {
    const llano = (s: string) => s.replace(/[  ]/g, ' ');
    const texto = (html: string) =>
      llano(desescapa(visible(html).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' '))).replace(/\s+/g, ' ');
    const importe = (n: number, idioma: Idioma) => llano(euros(n, idioma));
    const gratis = /gratis|gratu[iï]t|\bfree\b|grátis|kostenlos|de franc/i;
    for (const idioma of idiomas) {
      const servicios = readFileSync(fichero(ruta('servicios', idioma)), 'utf8');
      const muv = texto(servicios.match(/<section[^>]*id="muv"[\s\S]*?<\/section>/)![0]);
      expect(muv, idioma).toContain(llano(licenciaMuv(idioma)));
      expect(muv, idioma).toContain(llano(despachosMuv(idioma)));
      expect(muv, idioma).toContain(llano(equiposMuv(idioma)));
      for (const n of [99, 89, 79, 149, 2390, 6900]) expect(muv, `${idioma} ${n}`).toContain(importe(n, idioma));
      // Ni la tarifa anterior (39 y 32 € por usuario; equipos de 890, 3.200 y 5.900 €) ni nada gratis.
      for (const n of [39, 32, 890, 3200, 5900]) expect(muv, `${idioma} ${n}`).not.toContain(importe(n, idioma));
      expect(muv, idioma).not.toMatch(gratis);
      expect(texto(servicios), idioma).toContain(importe(790, idioma));

      const htmlPrecios = readFileSync(fichero(ruta('precios', idioma)), 'utf8');
      const precios = texto(htmlPrecios);
      // La fila de MUV de la tabla «Todas las tarifas»: la misma frase que en Servicios.
      const filaMuv = htmlPrecios.split('</tr>').map((f) => texto(f).trim()).find((f) => f.startsWith(`${TEXTOS[idioma]!.precios.tablas.muv} `));
      expect(filaMuv, idioma).toBe(`${TEXTOS[idioma]!.precios.tablas.muv} ${llano(licenciaMuv(idioma))}`);
      expect(filaMuv, idioma).not.toMatch(gratis);
      for (const n of [234, 99, 790]) expect(precios, `${idioma} ${n}`).toContain(importe(n, idioma));
      // El paquete Completo ya no vale 469 € ni la jornada 720 €.
      for (const n of [469, 720]) expect(precios, `${idioma} ${n}`).not.toContain(importe(n, idioma));
    }
    expect(licenciaMuv('es')).toBe(
      'Licencia por usuario y mes, con pago anual, desde el primer usuario: del 1.º al 5.º, 99 €; del 6.º al 15.º, 89 €; del 16.º al 100.º, 79 €. Con más de 100 usuarios, a medida.',
    );
    const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
    expect(llano(llms)).toContain(llano(licenciaMuv('es')));
    expect(llms).not.toMatch(/gratis hasta/i);
  });
});
