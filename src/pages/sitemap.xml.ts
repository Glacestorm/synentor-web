// Mapa del sitio (plan, tarea 6): cada página de cada idioma con textos, con sus versiones en los demás idiomas
// (hreflang) y la principal como x-default, igual que las etiquetas de cada página (Base.astro).
import type { APIRoute } from 'astro';
import { TEXTOS } from '../i18n/t';
import { IDIOMA_PRINCIPAL, PAGINAS, ruta, type Idioma } from '../i18n/idiomas';
import { BUSQUEDAS, IDIOMAS_BUSQUEDA, rutaBusqueda } from '../i18n/busquedas';
import { IDIOMAS_AGENDA, rutaAgenda, type IdiomaAgenda } from '../i18n/agenda';
import { IDIOMAS_CALCULADORA, rutaCalculadora, type IdiomaCalculadora } from '../i18n/calculadora';
import { AGENDA } from '../datos/agenda';
import { EMPRESA } from '../datos/empresa';

const absoluta = (camino: string) => new URL(camino, EMPRESA.dominio).toString();

export const GET: APIRoute = () => {
  const idiomas = Object.keys(TEXTOS) as Idioma[];
  const entradas = (de: readonly Idioma[], camino: (i: Idioma) => string) => {
    const alternas = de
      .map((i) => `<xhtml:link rel="alternate" hreflang="${i}" href="${absoluta(camino(i))}"/>`)
      .concat(`<xhtml:link rel="alternate" hreflang="x-default" href="${absoluta(camino(IDIOMA_PRINCIPAL))}"/>`)
      .join('');
    return de.map((i) => `<url><loc>${absoluta(camino(i))}</loc>${alternas}</url>`);
  };
  const urls = [
    ...PAGINAS.flatMap((pagina) => entradas(idiomas, (i) => ruta(pagina, i))),
    ...BUSQUEDAS.flatMap((b) => entradas(IDIOMAS_BUSQUEDA, (i) => rutaBusqueda(b, i as (typeof IDIOMAS_BUSQUEDA)[number]))),
    ...(AGENDA.activa ? entradas(IDIOMAS_AGENDA, (i) => rutaAgenda(i as IdiomaAgenda)) : []),
    ...entradas(IDIOMAS_CALCULADORA, (i) => rutaCalculadora(i as IdiomaCalculadora)),
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
