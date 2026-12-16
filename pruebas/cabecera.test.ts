// @vitest-environment jsdom
// La cabecera (src/scripts/cabecera.ts): lo que hacía el script en línea, ahora en /_astro/ (AS12, sin scripts en línea).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { leeDatos, montaCabecera, type DatosCabecera } from '../src/scripts/cabecera';

const DATOS: DatosCabecera = {
  idiomaPagina: 'es',
  disponibles: ['ca', 'es', 'fr'],
  enlaces: { ca: '/ca/contacte/', es: '/es/contacto/', fr: '/fr/contact/' },
  franjas: {
    ca: { texto: 'Vols veure aquesta pàgina en {idioma}?', idioma: 'català', aceptar: 'Sí, canvia', cerrar: 'No, gràcies' },
    es: null,
    fr: null,
  },
};

function pagina(datos: unknown = DATOS) {
  document.body.innerHTML = `
    <aside id="franja-idioma" hidden><span id="franja-texto"></span><a id="franja-aceptar" href="#">x</a><button id="franja-cerrar">y</button></aside>
    <header class="cabecera"><details class="menu-movil" open></details><details class="idiomas" open></details>
    <a data-idioma="fr" href="/fr/">FR</a></header>
    ${`<script type="application/json" id="datos-cabecera">${typeof datos === 'string' ? datos : JSON.stringify(datos)}</script>`}`;
}

const nav = (l: string) => ({ language: l, languages: [l] });
let almacen: Map<string, string>;

beforeEach(() => {
  almacen = new Map();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => almacen.get(k) ?? null,
    setItem: (k: string, v: string) => void almacen.set(k, v),
  });
  document.cookie = 'lang=; Max-Age=0; Path=/';
});
afterEach(() => vi.unstubAllGlobals());

describe('la cabecera', () => {
  it('se compacta al bajar más de 8 px', () => {
    pagina();
    Object.defineProperty(window, 'scrollY', { value: 20, configurable: true });
    montaCabecera(document, window, nav('es'));
    expect(document.querySelector('.cabecera')!.classList.contains('compacta')).toBe(true);
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    window.dispatchEvent(new Event('scroll'));
    expect(document.querySelector('.cabecera')!.classList.contains('compacta')).toBe(false);
  });

  it('Escape cierra los menús; otra tecla no', () => {
    pagina();
    montaCabecera(document, window, nav('es'));
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(document.querySelectorAll('details[open]')).toHaveLength(2);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(document.querySelectorAll('details[open]')).toHaveLength(0);
  });

  it('el selector guarda la cookie «lang»', () => {
    pagina();
    montaCabecera(document, window, nav('es'));
    document.querySelector<HTMLAnchorElement>('[data-idioma]')!.dispatchEvent(new MouseEvent('click'));
    expect(document.cookie).toContain('lang=fr');
  });

  it('sin la cabecera ni los datos, no falla', () => {
    document.body.innerHTML = '';
    expect(() => montaCabecera(document, window, nav('ca'))).not.toThrow();
  });
});

describe('la franja de idioma', () => {
  it('propone el idioma del navegador, toda en ese idioma, y «Sí» guarda cookie y la marca', () => {
    pagina();
    montaCabecera(document, window, nav('ca-AD'));
    const franja = document.getElementById('franja-idioma')!;
    expect(franja.hidden).toBe(false);
    expect(franja.getAttribute('lang')).toBe('ca');
    expect(document.getElementById('franja-texto')!.textContent).toBe('Vols veure aquesta pàgina en català?');
    const si = document.getElementById('franja-aceptar')!;
    expect(si.getAttribute('href')).toBe('/ca/contacte/');
    expect(si.textContent).toBe('Sí, canvia');
    si.dispatchEvent(new MouseEvent('click'));
    expect(almacen.get('synentor-franja-idioma')).toBe('1');
    expect(document.cookie).toContain('lang=ca');
  });

  it('«No» la cierra y la recuerda', () => {
    pagina();
    montaCabecera(document, window, nav('ca'));
    document.getElementById('franja-cerrar')!.dispatchEvent(new MouseEvent('click'));
    expect(document.getElementById('franja-idioma')!.hidden).toBe(true);
    expect(almacen.get('synentor-franja-idioma')).toBe('1');
  });

  it.each([
    ['ya vista', () => almacen.set('synentor-franja-idioma', '1'), 'ca'],
    ['mismo idioma', () => {}, 'es'],
    ['idioma que la web no tiene', () => {}, 'ja'],
    ['sin texto para ese idioma', () => {}, 'fr'],
    ['navegador sin idioma', () => {}, ''],
  ])('no sale: %s', (_n, prepara, idioma) => {
    pagina();
    prepara();
    montaCabecera(document, window, nav(idioma));
    expect(document.getElementById('franja-idioma')!.hidden).toBe(true);
  });

  it('tras elegir idioma en el selector no sale: quien eligió alemán no recibe la franja en castellano', () => {
    pagina();
    montaCabecera(document, window, nav('ca'));
    expect(document.getElementById('franja-idioma')!.hidden).toBe(false);
    document.querySelector<HTMLAnchorElement>('[data-idioma]')!.dispatchEvent(new MouseEvent('click'));
    expect(almacen.get('synentor-franja-idioma')).toBe('1');
    pagina();
    montaCabecera(document, window, nav('ca'));
    expect(document.getElementById('franja-idioma')!.hidden).toBe(true);
  });

  it('con la cookie «lang» de una elección anterior no sale, aunque no haya marca guardada', () => {
    document.cookie = 'lang=fr; Path=/';
    pagina();
    montaCabecera(document, window, nav('ca'));
    expect(document.getElementById('franja-idioma')!.hidden).toBe(true);
  });

  it('una cookie «lang» con un idioma que la web no tiene no cuenta como elección', () => {
    document.cookie = 'lang=xx; Path=/';
    pagina();
    montaCabecera(document, window, nav('ca'));
    expect(document.getElementById('franja-idioma')!.hidden).toBe(false);
  });

  it('sin almacenamiento (bloqueado), sale igual y no falla al recordar', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('bloqueado');
      },
      setItem: () => {
        throw new Error('bloqueado');
      },
    });
    pagina();
    montaCabecera(document, window, nav('ca'));
    expect(document.getElementById('franja-idioma')!.hidden).toBe(false);
    expect(() => document.getElementById('franja-cerrar')!.dispatchEvent(new MouseEvent('click'))).not.toThrow();
  });

  it('datos ausentes, rotos o incompletos: no hay franja', () => {
    document.body.innerHTML = '';
    expect(leeDatos(document)).toBeNull();
    pagina('{roto');
    expect(leeDatos(document)).toBeNull();
    pagina({ idiomaPagina: 'es' });
    expect(leeDatos(document)).toBeNull();
    montaCabecera(document, window, nav('ca'));
    expect(document.getElementById('franja-idioma')!.hidden).toBe(true);
  });

  it('el idioma del navegador sin «languages» se lee de «language»', () => {
    pagina();
    montaCabecera(document, window, { language: 'ca', languages: [] });
    expect(document.getElementById('franja-idioma')!.hidden).toBe(false);
  });
});
