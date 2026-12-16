// La cabecera de todas las páginas: se compacta al desplazarse, Escape cierra los menús, el selector guarda el idioma
// (cookie técnica «lang») y la franja sugiere UNA vez el idioma del navegador. Antes era un script en línea con
// define:vars; ahora sale a /_astro/ para que la política de contenido (AS12) no necesite 'unsafe-inline' ni huellas.
// Los datos de la página van en <script type="application/json" id="datos-cabecera"> (un bloque de datos, que no se ejecuta).

export interface Franja {
  texto: string;
  idioma: string;
  aceptar: string;
  cerrar: string;
}

export interface DatosCabecera {
  idiomaPagina: string;
  disponibles: string[];
  enlaces: Record<string, string>;
  franjas: Record<string, Franja | null>;
}

const CLAVE_FRANJA = 'synentor-franja-idioma';
const cookieIdioma = (i: string) => `lang=${i}; Max-Age=31536000; Path=/; SameSite=Lax; Secure`;

/** Lee los datos de la página; null si no están o no son válidos (la cabecera sigue funcionando sin la franja). */
export function leeDatos(doc: Document): DatosCabecera | null {
  const bloque = doc.getElementById('datos-cabecera');
  if (!bloque?.textContent) return null;
  try {
    const d = JSON.parse(bloque.textContent) as Partial<DatosCabecera>;
    if (typeof d.idiomaPagina !== 'string' || !Array.isArray(d.disponibles) || !d.enlaces || !d.franjas) return null;
    return d as DatosCabecera;
  } catch {
    return null;
  }
}

export function montaCabecera(doc: Document, win: Window, nav: Pick<Navigator, 'language' | 'languages'>): void {
  // La cabecera se compacta (y gana sombra) al desplazarse más de 8 px.
  const cab = doc.querySelector('.cabecera');
  if (cab) {
    const mira = () => cab.classList.toggle('compacta', win.scrollY > 8);
    win.addEventListener('scroll', mira, { passive: true });
    mira();
  }
  // Escape cierra el menú del móvil y el de idiomas.
  doc.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    doc.querySelectorAll('details.menu-movil[open], details.idiomas[open]').forEach((d) => d.removeAttribute('open'));
  });
  // Guarda la elección de idioma (cookie técnica «lang», un año) al usar el selector. Quien elige un idioma ya ha
  // decidido: la franja no vuelve a proponerle el del navegador (antes, quien elegía Deutsch con un navegador en
  // castellano veía en cada página «¿Quieres ver esta página en español?» y, si pulsaba «Sí», volvía al castellano).
  doc.querySelectorAll('[data-idioma]').forEach((a) => {
    a.addEventListener('click', () => {
      doc.cookie = cookieIdioma(a.getAttribute('data-idioma') ?? '');
      recuerdaFranja(win);
    });
  });
  const datos = leeDatos(doc);
  if (datos) franja(doc, win, nav, datos);
}

function recuerdaFranja(win: Window): void {
  try {
    win.localStorage.setItem(CLAVE_FRANJA, '1');
  } catch {
    /* sin almacenamiento: la cookie «lang» basta para no volver a sacarla */
  }
}

/** El idioma que la persona eligió antes (cookie «lang»), si es uno de los que tiene la web. */
function idiomaElegido(doc: Document, disponibles: string[]): string | null {
  const m = /(?:^|;\s*)lang=([a-z]{2})(?:;|$)/.exec(doc.cookie);
  return m && disponibles.includes(m[1]!) ? m[1]! : null;
}

/** La franja sugiere UNA vez el idioma del navegador si es otro y la web lo tiene, toda en el idioma que propone. */
function franja(doc: Document, win: Window, nav: Pick<Navigator, 'language' | 'languages'>, d: DatosCabecera): void {
  let vista: string | null = null;
  try {
    vista = win.localStorage.getItem(CLAVE_FRANJA);
  } catch {
    /* sin almacenamiento: se trata como no vista */
  }
  if (vista || idiomaElegido(doc, d.disponibles)) return;
  const pedido = ((nav.languages && nav.languages[0]) || nav.language || '').toLowerCase().split('-')[0] ?? '';
  if (!pedido || pedido === d.idiomaPagina || !d.disponibles.includes(pedido)) return;
  const f = d.franjas[pedido];
  const caja = doc.getElementById('franja-idioma');
  const texto = doc.getElementById('franja-texto');
  const aceptar = doc.getElementById('franja-aceptar');
  const cerrar = doc.getElementById('franja-cerrar');
  if (!f || !caja || !texto || !aceptar || !cerrar) return;
  texto.textContent = f.texto.replace('{idioma}', f.idioma);
  aceptar.textContent = f.aceptar;
  cerrar.textContent = f.cerrar;
  caja.setAttribute('lang', pedido);
  aceptar.setAttribute('href', d.enlaces[pedido] ?? '#');
  aceptar.setAttribute('lang', pedido);
  const recuerda = () => recuerdaFranja(win);
  aceptar.addEventListener('click', () => {
    recuerda();
    doc.cookie = cookieIdioma(pedido);
  });
  cerrar.addEventListener('click', () => {
    recuerda();
    caja.hidden = true;
  });
  caja.hidden = false;
}
