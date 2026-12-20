// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { revelaAlDesplazar } from '../src/scripts/revela';

function ventana(reducir: boolean, observados: Element[]) {
  class Vigia {
    constructor(private cb: (e: { isIntersecting: boolean; target: Element }[]) => void) {}
    observe(el: Element) { observados.push(el); this.cb([{ isIntersecting: true, target: el }]); }
    unobserve() {}
  }
  return { innerHeight: 800, matchMedia: vi.fn(() => ({ matches: reducir })), IntersectionObserver: Vigia } as unknown as Window & typeof globalThis;
}

function pagina() {
  document.body.innerHTML = '<article data-revela id="a"></article><article data-revela id="b"></article>';
  const pos = { a: 100, b: 1500 } as Record<string, number>;
  for (const el of document.querySelectorAll<HTMLElement>('[data-revela]')) el.getBoundingClientRect = () => ({ top: pos[el.id] }) as DOMRect;
}

describe('Entrada suave de las tarjetas', () => {
  it('solo esconde las que aún no se ven y las enseña al llegar', () => {
    pagina();
    const obs: Element[] = [];
    expect(revelaAlDesplazar(document, ventana(false, obs))).toBe(1);
    expect(obs.map((e) => e.id)).toEqual(['b']);
    expect(document.getElementById('a')!.className).toBe('');
    expect(document.getElementById('b')!.classList.contains('revelada')).toBe(true);
  });

  it('con «reducir movimiento» no toca nada', () => {
    pagina();
    expect(revelaAlDesplazar(document, ventana(true, []))).toBe(0);
    expect(document.querySelectorAll('.por-revelar').length).toBe(0);
  });
});
