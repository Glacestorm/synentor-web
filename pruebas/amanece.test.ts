// @vitest-environment jsdom
// La portada que amanece: la cuenta del día, los mensajes en los siete idiomas y el reloj.
/// <reference types="node" />
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AMANECE } from '../src/i18n/amanece';
import { IDIOMAS, ruta } from '../src/i18n/idiomas';
import { escena, minutoAndorra, reloj, TRAMOS } from '../src/lib/amanece';
import { montaAmanece } from '../src/scripts/amanece';

const raiz = process.cwd();

describe('la cuenta del día', () => {
  it('cada tramo empieza a su hora y, antes de las 5, sigue siendo de noche', () => {
    const tramo = (m: number) => escena(m, false).tramo;
    expect([300, 539, 540, 779, 780, 1079, 1080, 1319, 1320, 1439, 0, 299].map(tramo)).toEqual([0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 4, 4]);
    expect(escena(1440 + 300, false)).toEqual(escena(300, false));
  });

  it('la luz y el anillo pasan de un tramo a otro sin saltos, también a medianoche', () => {
    for (const movil of [false, true]) {
      for (let m = 0; m < 1440; m++) {
        const a = escena(m, movil);
        const b = escena(m + 1, movil);
        expect(a.mezcla, `${m}`).toBeGreaterThanOrEqual(0);
        expect(a.mezcla, `${m}`).toBeLessThanOrEqual(1);
        for (const k of [0, 1] as const) expect(Math.abs(a.anillo[k] - b.anillo[k]), `${m}`).toBeLessThan(1);
        for (const k of ['estrellas', 'halo'] as const) expect(Math.abs(a[k] - b[k]), `${m}`).toBeLessThan(0.02);
        if (a.tramo === b.tramo) expect(b.mezcla, `${m}`).toBeGreaterThanOrEqual(a.mezcla);
      }
    }
  });

  it('la hora es la de Andorra, en invierno y en verano, y se escribe con dos cifras', () => {
    expect(minutoAndorra(new Date('2026-12-28T04:30:00Z'))).toBe(330);
    expect(minutoAndorra(new Date('2026-07-01T04:30:00Z'))).toBe(390);
    expect(minutoAndorra(new Date('2026-12-28T23:05:00Z'))).toBe(5);
    expect([reloj(5), reloj(1439.9), reloj(1440)]).toEqual(['00:05', '23:59', '00:00']);
  });

  it('los diez dibujos existen y ninguno pesa más de 110 KB', () => {
    for (const t of TRAMOS)
      for (const ancho of ['d', 'm']) {
        const f = join(raiz, `public/imagenes/valle/${ancho}${t.fichero}.webp`);
        expect(existsSync(f), f).toBe(true);
        expect(statSync(f).size, f).toBeLessThan(110_000);
      }
  });
});

describe('la portada construida', () => {
  it('en los siete idiomas: sin JavaScript se lee el mensaje de las 9, el valle va antes que el cerebro y sus datos están completos', () => {
    for (const idioma of IDIOMAS) {
      const doc = new DOMParser().parseFromString(readFileSync(join(raiz, 'dist', ruta('inicio', idioma), 'index.html'), 'utf8'), 'text/html');
      const am = AMANECE[idioma];
      expect(am.mensajes, idioma).toHaveLength(TRAMOS.length);
      expect(doc.querySelector('.am-mensaje')!.textContent, idioma).toBe(am.mensajes[1].t.join(' '));
      expect(JSON.parse(doc.getElementById('datos-amanece')!.textContent!), idioma).toEqual(am);
      expect(doc.querySelector('.am-barra')!.getAttribute('aria-label'), idioma).toBe(am.hora);
      const valle = doc.querySelector('[data-amanece]')!;
      const cerebro = doc.querySelector('.ilustracion')!;
      expect(valle.compareDocumentPosition(cerebro) & Node.DOCUMENT_POSITION_FOLLOWING, idioma).toBeTruthy();
      expect(cerebro.querySelectorAll('.nodo'), idioma).toHaveLength(6);
    }
  });
});

describe('el reloj', () => {
  let reducido = false;
  let movil = false;
  const q = <E extends HTMLElement>(s: string) => document.querySelector<E>(s)!;
  const monta = () => {
    const doc = new DOMParser().parseFromString(readFileSync(join(raiz, 'dist/es/index.html'), 'utf8'), 'text/html');
    document.body.innerHTML = doc.querySelector('[data-amanece]')!.outerHTML + doc.getElementById('datos-amanece')!.outerHTML;
    montaAmanece(document);
  };
  const mueve = (m: number) => {
    q<HTMLInputElement>('.am-barra').value = String(m);
    q('.am-barra').dispatchEvent(new Event('input'));
  };

  beforeEach(() => {
    reducido = movil = false;
    vi.useFakeTimers({ now: new Date('2026-12-28T04:30:00Z') });
    window.matchMedia = ((s: string) => ({ matches: s.includes('reduce') ? reducido : movil, addEventListener: () => {} })) as unknown as typeof window.matchMedia;
  });
  afterEach(() => vi.useRealTimers());

  it('al entrar pone la hora y el mensaje de Andorra y solo descarga el dibujo de esa hora', () => {
    monta();
    expect(q('.am-cifra').textContent).toBe('05:30');
    expect(q('.am-donde').textContent).toBe(AMANECE.es.ahora);
    expect(q('.am-mensaje').textContent).toContain('Una sola luz encendida:');
    expect([...document.querySelectorAll('.am-tierra[src]')].map((i) => i.getAttribute('src')).filter((s) => !s!.includes('d09'))).toEqual(['/imagenes/valle/d05.webp']);
    expect(q('.am-volver').hidden).toBe(true);
    expect(q('[data-amanece]').classList.contains('am-lista')).toBe(true);
  });

  it('en el móvil usa los dibujos altos', () => {
    movil = true;
    monta();
    expect(q('.am-tierra').getAttribute('src')).toBe('/imagenes/valle/m05.webp');
  });

  it('mover la barra cambia luz, mensaje y lo que oye un lector de pantalla; «Volver a ahora» regresa', () => {
    monta();
    mueve(1140);
    expect(q('.am-mensaje').textContent).toBe('El precio, a la vista. Antes de la reunión.');
    expect(q('.am-detalle').textContent).toBe(AMANECE.es.mensajes[3].d);
    const [x, y] = escena(1140, false).anillo;
    expect(q('.am-anillo').getAttribute('style')).toBe(`--am-x: ${x}; --am-y: ${y};`);
    expect(q('.am-barra').getAttribute('aria-valuetext')).toBe('19:00, El precio, a la vista. Antes de la reunión.');
    expect(q('.am-donde').textContent).toBe('en Andorra');
    vi.advanceTimersByTime(60_000);
    expect(q('.am-cifra').textContent).toBe('19:00');
    q('.am-volver').click();
    expect(q('.am-cifra').textContent).toBe('05:31');
    expect(q('.am-volver').hidden).toBe(true);
  });

  it('sin tocar nada, el reloj sigue la hora', () => {
    monta();
    vi.advanceTimersByTime(4 * 3600_000);
    expect(q('.am-cifra').textContent).toBe('09:30');
    expect(q('.am-mensaje').textContent).toContain('La factura llega.');
  });

  it('«Ver el día entero» recorre el día, se puede parar y al acabar vuelve a la hora real', () => {
    monta();
    q('.am-ver').click();
    expect(q('.am-ver').textContent).toBe('Parar');
    vi.advanceTimersByTime(10_000);
    expect(q('.am-cifra').textContent).toMatch(/^17:/);
    q('.am-ver').click();
    const parada = q('.am-cifra').textContent;
    vi.advanceTimersByTime(5_000);
    expect(q('.am-cifra').textContent).toBe(parada);
    q('.am-ver').click();
    vi.advanceTimersByTime(21_000);
    expect(q('.am-cifra').textContent).toBe('05:30');
    expect(q('.am-ver').textContent).toBe('Ver el día entero');
  });

  it('con «reducir movimiento» no hay película; sin la portada en la página, no hace nada', () => {
    reducido = true;
    monta();
    expect(q('.am-ver').hidden).toBe(true);
    document.body.innerHTML = '';
    expect(() => montaAmanece(document)).not.toThrow();
  });
});
