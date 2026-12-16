// Rellena un texto con {marcadores} para pintarlo como HTML (los textos legales llevan enlaces). Todo el texto y los
// valores se escapan; solo los enlaces declarados entran como HTML, y sus partes también escapadas.

export interface Enlace {
  href: string;
  texto: string;
  /** Una web de fuera: se abre en otra pestaña y sin decirle de dónde vienes. */
  externo?: boolean;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** `sinCorte`: los valores que no se pueden partir en dos líneas (el NRT, que lleva guiones): van en `<span class="sin-corte">`. */
export function rellenaHtml(
  texto: string,
  valores: Record<string, string | number>,
  enlaces: Record<string, Enlace> = {},
  sinCorte: readonly string[] = [],
): string {
  return texto
    .split(/(\{[a-zA-Z0-9]+\})/)
    .map((trozo) => {
      const m = trozo.match(/^\{([a-zA-Z0-9]+)\}$/);
      if (!m) return esc(trozo);
      const clave = m[1];
      const enlace = enlaces[clave];
      if (enlace) {
        const fuera = enlace.externo ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a class="enlace" href="${esc(enlace.href)}"${fuera}>${esc(enlace.texto)}</a>`;
      }
      if (clave in valores) {
        const v = esc(String(valores[clave]));
        return sinCorte.includes(clave) ? `<span class="sin-corte">${v}</span>` : v;
      }
      throw new Error(`Falta el valor de {${clave}} en «${texto}»`);
    })
    .join('');
}
