// @vitest-environment jsdom
// La agenda en el navegador (src/scripts/agenda.ts), montada sobre la página construida: «Reservada» solo si el Worker lo dice.
/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AGENDA } from '../src/datos/agenda';
import { rutaAgenda, TEXTOS_AGENDA } from '../src/i18n/agenda';
import { montaAgenda, type DatosAgenda } from '../src/scripts/agenda';

const dist = (r: string) => readFileSync(join(process.cwd(), 'dist', r), 'utf8');
const html = dist(`${rutaAgenda('es')}index.html`);
const tx = TEXTOS_AGENDA.es;
const DIAS = [{ fecha: '2027-01-12', horas: ['15:00', '16:30'] }, { fecha: '2027-02-01', horas: ['15:45'] }];

let raiz: HTMLElement;
let huecos: () => Response;
let respuesta: () => Response;
let mandado: Record<string, unknown>[];

beforeEach(() => {
  document.documentElement.innerHTML = html.replace(/<script(?![^>]*json)[\s\S]*?<\/script>/g, '');
  raiz = document.getElementById('agenda')!;
  huecos = () => Response.json({ ok: true, dias: DIAS });
  respuesta = () => Response.json({ ok: true });
  mandado = [];
  vi.stubGlobal('fetch', vi.fn(async (u: string, o?: RequestInit) => {
    if (u.endsWith('/huecos')) return huecos();
    mandado.push(JSON.parse(String(o!.body)));
    return respuesta();
  }));
});

const q = <T extends HTMLElement>(s: string) => raiz.querySelector<T>(s)!;
const monta = () => montaAgenda(raiz, JSON.parse(document.getElementById('datos-agenda')!.textContent!) as DatosAgenda);
const elige = () => {
  q('[data-fecha="2027-01-12"]').click();
  q('[data-hora="16:30"]').click();
};
const rellena = () => {
  q<HTMLInputElement>('#ag-nombre').value = 'Persona <b>Zq</b>';
  q<HTMLInputElement>('#ag-correo').value = 'zq@ejemplo.test';
  q<HTMLInputElement>('[name=consentimiento]').checked = true;
};
const manda = () => q('form').dispatchEvent(new Event('submit', { cancelable: true }));

describe('la agenda', () => {
  it('enseña el mes con solo los días libres y pasa de mes', async () => {
    await monta();
    expect(q('.agenda').hidden).toBe(false);
    expect(q('.ag-mes strong').textContent).toBe('Enero de 2027');
    expect([...raiz.querySelectorAll('.ag-dia:not(:disabled)')].map((b) => b.textContent)).toEqual(['12']);
    // El 1 de enero de 2027 es viernes: siete cabeceras y cuatro huecos antes.
    expect([...q('.ag-rejilla').children].findIndex((x) => x.textContent === '1')).toBe(11);
    expect(q<HTMLButtonElement>('.ag-anterior').disabled).toBe(true);
    q('.ag-siguiente').click();
    expect(q('.ag-mes strong').textContent).toBe('Febrero de 2027');
    expect(q<HTMLButtonElement>('.ag-siguiente').disabled).toBe(true);
  });

  it('día, hora y reserva', async () => {
    await monta();
    expect(q<HTMLButtonElement>('[type=submit]').disabled).toBe(true);
    elige();
    expect(document.activeElement).toBe(q('[data-hora="16:30"]'));
    expect(q('.ag-eleccion').textContent).toMatch(/Martes, 12 de enero\s+16:30 a 17:00/);
    rellena();
    manda();
    await vi.waitFor(() => expect(q('.ag-hecho')).not.toBeNull());
    expect(mandado).toEqual([expect.objectContaining({ fecha: '2027-01-12', hora: '16:30', correo: 'zq@ejemplo.test', consentimiento: true, idioma: 'es', web: '' })]);
    expect(q('.ag-hecho').textContent).toContain('Martes, 12 de enero, de 16:30 a 17:00');
    expect(q('.ag-hecho').textContent).toContain('zq@ejemplo.test');
  });

  it('sin los datos obligatorios no manda nada', async () => {
    await monta();
    elige();
    manda();
    expect(q('.estado-envio').textContent).toBe(tx.errores.datos);
    expect(mandado).toEqual([]);
  });

  it('un fallo nunca es un éxito', async () => {
    for (const [r, texto] of [
      [() => Response.json({ ok: false, error: 'servicio' }, { status: 502 }), tx.errores.servicio],
      [() => new Response('<html>', { status: 200 }), tx.errores.servicio],
      [() => Response.json({ ok: false, error: 'robot' }, { status: 403 }), tx.errores.robot],
      [() => { throw new TypeError('sin conexión'); }, tx.errores.servicio],
    ] as [() => Response, string][]) {
      respuesta = r;
      await monta();
      elige();
      rellena();
      manda();
      await vi.waitFor(() => expect(q('.estado-envio').textContent).toBe(texto));
      expect(q('.ag-hecho')).toBeNull();
    }
  });

  it('si se la han quitado, vuelve a pedir las horas y conserva lo escrito', async () => {
    await monta();
    elige();
    rellena();
    respuesta = () => Response.json({ ok: false, error: 'ocupado' }, { status: 409 });
    huecos = () => Response.json({ ok: true, dias: [{ fecha: '2027-01-12', horas: ['15:00'] }] });
    manda();
    await vi.waitFor(() => expect(q('.estado-envio').textContent).toBe(tx.errores.ocupado));
    expect([...raiz.querySelectorAll('.ag-hora')].map((b) => b.textContent)).toEqual(['15:00']);
    expect(q<HTMLInputElement>('#ag-correo').value).toBe('zq@ejemplo.test');
    expect(q<HTMLButtonElement>('[type=submit]').disabled).toBe(true);
  });

  it('apagada, sin conexión o sin horas, ofrece escribir', async () => {
    for (const [h, texto] of [
      [() => Response.json({ ok: false, error: 'apagada' }, { status: 503 }), tx.errores.apagada],
      [() => { throw new TypeError('sin conexión'); }, tx.errores.apagada],
      [() => Response.json({ ok: true, dias: [] }), tx.errores.vacia],
    ] as [() => Response, string][]) {
      huecos = h;
      await monta();
      expect(q('.agenda').hidden).toBe(true);
      expect(q('.ag-aviso').textContent).toBe(texto.replace('{enlace}', tx.otraEnlace));
      expect(q<HTMLAnchorElement>('.ag-aviso a').getAttribute('href')).toBe('/es/contacto/?asunto=demostracion');
    }
  });
});

describe('la página construida', () => {
  it('se enlaza, sale en el mapa, entra en los buscadores y sale en la política solo si está encendida', () => {
    expect(html.includes('content="noindex"')).toBe(!AGENDA.activa);
    for (const i of ['ca', 'es'] as const) {
      expect(dist('sitemap.xml').includes(rutaAgenda(i))).toBe(AGENDA.activa);
      expect(dist(`${i}/index.html`).includes(rutaAgenda(i))).toBe(AGENDA.activa);
    }
    expect(dist('es/privacidad/index.html').includes('Reserva de una demostración.')).toBe(AGENDA.activa);
  });

  it('su canónica es ella misma y su otro idioma, la catalana', () => {
    expect(html).toContain('<link rel="canonical" href="https://synentor.com/es/reserva-demostracion/"');
    expect(html).toContain('hreflang="ca" href="https://synentor.com/ca/reserva-demostracio/"');
    expect(html).not.toContain('rel="alternate" hreflang="fr"');
  });
});
