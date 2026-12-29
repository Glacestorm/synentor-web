// @vitest-environment jsdom
// La calculadora de la nómina andorrana: la cuenta (casos de la ley que ya usa Synentor), el importe que escribe una persona
// y la página construida en catalán y castellano. Necesita la web construida.
/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { IDIOMAS_CALCULADORA, TEXTOS_CALCULADORA, rutaCalculadora, tieneCalculadora } from '../src/i18n/calculadora';
import { rutaBusqueda } from '../src/i18n/busquedas';
import { enlaceDemostracion } from '../src/i18n/agenda';
import { IDIOMAS, PAGINAS, ruta } from '../src/i18n/idiomas';
import { fechaConsulta } from '../src/lib/calculadoraPagina';
import { grafoPagina } from '../src/lib/datosEstructurados';
import { euros } from '../src/lib/formato';
import { calculaNomina, cuotaIrpf, leeImporte, type Situacion } from '../src/lib/nominaAndorra';
import { montaCalculadora } from '../src/scripts/calculadora';

const dist = (r: string) => readFileSync(join(process.cwd(), 'dist', r), 'utf8');

describe('la cuenta', () => {
  it.each<[number, Situacion, number]>([
    [0, 'general', 0], [24000, 'general', 0], [30000, 'general', 300], [40000, 'general', 800], [60000, 'general', 2800],
    [50000, 'incapacidad', 1200], [50000, 'conyuge', 200], [30000, 'conyuge', 0], [40000, 'conyuge', 0],
  ])('IRPF de una base de %d (%s): %d', (base, situacion, cuota) => expect(cuotaIrpf(base, situacion)).toBe(cuota));

  it('un sueldo de 36.000: cada línea, hecha a mano', () => {
    // CASS 2.340; gastos 1.080; base 32.580; íntegra 858; bonificación 429.
    expect(calculaNomina(36000, 'general')).toEqual({ bruto: 36000, cass: 2340, irpf: 429, neto: 33231, netoMes: 2769.25, cassEmpresa: 5580, coste: 41580 });
  });

  it('los gastos del 3 % se paran en 2.500 €', () => {
    // 100.000 − 6.500 − 2.500 = 91.000 → 6.700 − 800.
    expect(calculaNomina(100000, 'general').irpf).toBe(5900);
  });

  it('ganar más nunca deja menos neto, y las partes suman el bruto', () => {
    for (const s of ['general', 'conyuge', 'incapacidad'] as const) {
      let antes = 0;
      for (let b = 6000; b <= 150000; b += 137) {
        const n = calculaNomina(b, s);
        expect(n.neto).toBeGreaterThan(antes);
        expect(n.cass + n.irpf + n.neto).toBeCloseTo(n.bruto, 2);
        antes = n.neto;
      }
    }
  });
});

describe('el importe escrito', () => {
  it.each<[string, number | null]>([
    ['2500', 2500], ['2.500', 2500], ['2,500', 2500], ['2 500 €', 2500], ['2500,5', 2500.5], ['2.500,50', 2500.5], ['2,500.50', 2500.5], ['1.000.000', 1000000],
    ['', null], ['0', null], ['-5', null], ['hola', null], ['25,00,1', null], ['2.50.0', null], ['1.500.50', null], ['1000001', null], ['1e9', null],
  ])('«%s» → %s', (texto, n) => expect(leeImporte(texto)).toBe(n));
});

describe('la página', () => {
  const monta = (i: 'ca' | 'es') => {
    document.documentElement.innerHTML = dist(`${rutaCalculadora(i)}index.html`).replace(/<script(?![^>]*json)[\s\S]*?<\/script>/g, '');
    const raiz = document.getElementById('calculadora')!;
    montaCalculadora(raiz, i);
    const pon = (nombre: string, valor: string) => {
      const c = raiz.querySelector<HTMLInputElement>(`[name="${nombre}"]`)!;
      c.value = valor;
      c.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const lee = (v: string) => raiz.querySelector(`[data-valor="${v}"]`)!.textContent;
    return { raiz, pon, lee };
  };

  for (const i of IDIOMAS_CALCULADORA) {
    const r = rutaCalculadora(i);
    const t = TEXTOS_CALCULADORA[i];

    it(`${r}: título y descripción que caben, un solo H1, canónica y sus dos idiomas`, () => {
      const html = dist(`${r}index.html`);
      expect(html).toContain(`<title>${t.titulo}</title>`);
      expect([...t.titulo].length).toBeLessThanOrEqual(60);
      expect([...t.descripcion].length).toBeGreaterThan(110);
      expect([...t.descripcion].length).toBeLessThanOrEqual(160);
      expect(html.match(/<h1\b/g)).toHaveLength(1);
      expect(html).toContain(`<link rel="canonical" href="https://synentor.com${r}">`);
      const alternas = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
      expect(alternas).toEqual([...IDIOMAS_CALCULADORA.map((x) => [x, `https://synentor.com${rutaCalculadora(x)}`]), ['x-default', `https://synentor.com${rutaCalculadora('ca')}`]]);
      for (const x of IDIOMAS) expect(html).toMatch(new RegExp(`<a href="${tieneCalculadora(x) ? rutaCalculadora(x) : ruta('servicios', x)}" hreflang="${x}"`));
    });

    it(`${r}: sin JavaScript ya trae el ejemplo bien, enlaza al programa y a la demostración, y no deja marcadores`, () => {
      const html = dist(`${r}index.html`);
      const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
      const n = calculaNomina(30000, 'general');
      expect(main).toContain(`data-valor="netoMes">${euros(n.netoMes, i)}</`);
      expect(main).toContain(`data-valor="coste">${euros(n.coste, i)}</`);
      expect(main).toContain(`href="${rutaBusqueda('nominas', i)}"`);
      expect(main).toContain(`href="${enlaceDemostracion(i)}"`);
      expect(main).toContain(fechaConsulta(i));
      expect(main.replace(/<script[\s\S]*?<\/script>/g, '')).not.toMatch(/\{[a-zA-Z]+\}|undefined|NaN/);
      // Lo escrito no viaja: el formulario no tiene destino.
      expect(main).not.toMatch(/<form[^>]*\baction=/);
      expect(main).toMatch(/id="calculadora"[^>]*data-clarity-mask="true"/);
    });

    it(`${r}: ningún importe ni porcentaje de la ley escrito a mano`, () => {
      expect(JSON.stringify(t)).not.toMatch(/\d\s?€|\d\s?%/);
    });

    it(`${r}: datos estructurados con las preguntas que se ven`, () => {
      const g = grafoPagina({ idioma: i, pagina: 'servicios', titulo: t.titulo, descripcion: t.descripcion, calculadora: true })['@graph'] as Record<string, any>[];
      expect(g.find((x) => x['@type'] === 'WebPage')!.url).toBe(`https://synentor.com${r}`);
      expect(g.find((x) => x['@type'] === 'WebApplication')!.offers.price).toBe(0);
      const faq = g.find((x) => x['@type'] === 'FAQPage')!;
      expect(faq.mainEntity.map((x: any) => x.name)).toEqual(t.preguntas.lista.map((x) => x.p));
      expect(JSON.stringify(faq)).not.toMatch(/\{[a-zA-Z]+\}/);
    });
  }

  it('repinta al escribir, al cambiar de periodo y de situación, sin llamar a nadie', () => {
    const red = vi.fn();
    vi.stubGlobal('fetch', red);
    const { pon, lee } = monta('es');
    pon('sueldo', '3.000');
    expect(lee('neto')).toBe(euros(33231, 'es'));
    pon('periodo', 'anio');
    pon('sueldo', '60000');
    expect(lee('irpf')).toBe(euros(calculaNomina(60000, 'general').irpf, 'es'));
    pon('situacion', 'conyuge');
    expect(lee('irpf')).toBe(euros(calculaNomina(60000, 'conyuge').irpf, 'es'));
    pon('situacion', 'otra');
    expect(lee('irpf')).toBe(euros(calculaNomina(60000, 'general').irpf, 'es'));
    expect(red).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it('un importe que no vale esconde el resultado anterior y lo dice; uno bueno lo devuelve', () => {
    const { raiz, pon } = monta('ca');
    const error = raiz.querySelector<HTMLElement>('[data-error]')!;
    const resultado = raiz.querySelector<HTMLElement>('[data-resultado]')!;
    expect([error.hidden, resultado.hidden]).toEqual([true, false]);
    pon('sueldo', 'dos mil');
    expect([error.hidden, resultado.hidden]).toEqual([false, true]);
    expect(raiz.querySelector('[name="sueldo"]')!.getAttribute('aria-invalid')).toBe('true');
    pon('sueldo', '2.000');
    expect([error.hidden, resultado.hidden]).toEqual([true, false]);
    const envio = new Event('submit', { cancelable: true, bubbles: true });
    raiz.querySelector('form')!.dispatchEvent(envio);
    expect(envio.defaultPrevented).toBe(true);
  });

  it('se llega desde el pie en catalán y castellano, desde la página de nóminas, el mapa del sitio y llms.txt', () => {
    for (const i of IDIOMAS)
      for (const p of PAGINAS) {
        const html = dist(`${ruta(p, i)}index.html`);
        if (tieneCalculadora(i)) expect(html.slice(html.indexOf('<footer')), `${i} ${p}`).toContain(`href="${rutaCalculadora(i)}"`);
        else expect(html, `${i} ${p}`).not.toContain('calculadora-sou');
      }
    for (const i of IDIOMAS_CALCULADORA) {
      const nominas = dist(`${rutaBusqueda('nominas', i)}index.html`);
      expect(nominas.slice(nominas.indexOf('<main'), nominas.indexOf('</main>'))).toContain(`href="${rutaCalculadora(i)}"`);
      expect(dist('sitemap.xml')).toContain(`<loc>https://synentor.com${rutaCalculadora(i)}</loc>`);
    }
    expect(dist('llms.txt')).toContain(`https://synentor.com${rutaCalculadora('es')}`);
  });
});
