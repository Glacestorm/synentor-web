// @vitest-environment jsdom
// El examen en el navegador (src/scripts/examen.ts), montado sobre la página construida: el dominio nunca va en la dirección y
// «enviado» solo si el Worker lo dice.
/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TEXTOS_EXAMEN } from '../src/i18n/examen/pagina';
import { IDIOMAS, ruta } from '../src/i18n/idiomas';
import { montaExamen, type DatosExamen } from '../src/scripts/examen';
import type { Resultado } from '../worker/examen';

const dist = (r: string) => readFileSync(join(process.cwd(), 'dist', r, 'index.html'), 'utf8');
const html = dist(ruta('examen', 'es'));
const tx = TEXTOS_EXAMEN.es;
const arreglo = (n: number) => ({ nombre: `Punto ${n}`, urgente: n === 1, visto: `<img src=x>${n}`, hacer: `Haz ${n}` });
const RESULTADO: Resultado = {
  ok: true, dominio: 'zq-empresa.ad', nota: '4,5', bien: 8, mejorar: 5, sin: 1, arreglos: [arreglo(1), arreglo(2), arreglo(3)], aviso: '', llevaA: '',
};

let raiz: HTMLElement;
let contesta: () => Response;
let mandado: [string, Record<string, unknown>][];
let robot: { render: ReturnType<typeof vi.fn>; getResponse: ReturnType<typeof vi.fn>; reset: ReturnType<typeof vi.fn> };

const q = <T extends HTMLElement>(s: string) => raiz.querySelector<T>(s)!;
const envia = (s: string) => q(s).dispatchEvent(new Event('submit', { cancelable: true }));
const examina = async (dominio = 'zq-empresa.ad') => {
  q<HTMLInputElement>('#ex-dominio').value = dominio;
  envia('.ex-pide');
  await vi.waitFor(() => expect(q<HTMLButtonElement>('.ex-pide button').disabled).toBe(false));
};

beforeEach(() => {
  document.documentElement.innerHTML = html.replace(/<script(?![^>]*json)[\s\S]*?<\/script>/g, '');
  raiz = document.getElementById('examen')!;
  contesta = () => Response.json(RESULTADO);
  mandado = [];
  vi.stubGlobal('fetch', vi.fn(async (u: string, o: RequestInit) => {
    mandado.push([u, JSON.parse(String(o.body))]);
    return contesta();
  }));
  let n = 0;
  robot = { render: vi.fn(() => `w${++n}`), getResponse: vi.fn((id: string) => `testigo-${id}`), reset: vi.fn() };
  vi.stubGlobal('turnstile', robot);
  montaExamen(raiz, JSON.parse(document.getElementById('datos-examen')!.textContent!) as DatosExamen, 0);
});

describe('el examen', () => {
  it('al entrar solo se ve la casilla del dominio, y no se ha pedido nada', () => {
    expect(q('.ex-resultado').hidden).toBe(true);
    expect(mandado).toEqual([]);
    expect(robot.render).not.toHaveBeenCalled();
  });

  it('enseña la nota, el recuento y tres arreglos, con lo de fuera como texto', async () => {
    await examina();
    expect(mandado).toEqual([['/api/examen', { dominio: 'zq-empresa.ad', idioma: 'es', turnstile: 'testigo-w1' }]]);
    expect(q('.ex-resultado').hidden).toBe(false);
    expect(q('.ex-nota').textContent).toContain('4,5');
    expect(q('.ex-sin-nota').hidden).toBe(true);
    expect(q('.ex-recuento').textContent).toBe('Bien: 8 · Por mejorar: 5 · Sin poder mirar: 1');
    expect(raiz.querySelectorAll('.ex-arreglos li')).toHaveLength(3);
    expect(raiz.querySelectorAll('.ex-urgente')).toHaveLength(1);
    expect(raiz.querySelector('.ex-arreglos img')).toBeNull();
    expect(q('.ex-arreglos li').textContent).toBe(`Punto 1 ${tx.urgente}<img src=x>1${tx.como} Haz 1`);
    expect(q('.ex-mas').textContent).toContain('2');
    expect(q('.ex-otro').hidden).toBe(true);
    expect(document.activeElement).toBe(q('.ex-resumen h2'));
    expect(robot.reset).toHaveBeenCalledWith('w1');
  });

  it('sin nota, lo dice; y sin nada mirado no ofrece el informe', async () => {
    contesta = () => Response.json({ ...RESULTADO, nota: '', bien: 0, mejorar: 0, sin: 14, arreglos: [], aviso: 'El dominio no existe o no tiene web.' });
    await examina();
    expect(q('.ex-nota').hidden).toBe(true);
    expect(q('.ex-sin-nota').hidden).toBe(false);
    expect(q('.ex-aviso').textContent).toBe('El dominio no existe o no tiene web.');
    expect(q('.ex-arreglos').hidden).toBe(true);
    expect(q('.ex-informe').hidden).toBe(true);
  });

  it('sin nada que arreglar, lo dice y ofrece el informe', async () => {
    contesta = () => Response.json({ ...RESULTADO, nota: '10', bien: 14, mejorar: 0, sin: 0, arreglos: [] });
    await examina();
    expect(q('.ex-nada').hidden).toBe(false);
    expect(q('.ex-arreglos h3').hidden).toBe(true);
    expect(q('.ex-mas').hidden).toBe(true);
    expect(q('.ex-informe').hidden).toBe(false);
  });

  it('si el dominio lleva a otro, un botón lo examina', async () => {
    contesta = () => Response.json({ ...RESULTADO, aviso: 'Lleva a otra.', llevaA: 'otra.ad' });
    await examina();
    expect(q('.ex-otro').textContent).toBe('Examinar otra.ad');
    q('.ex-otro').click();
    await vi.waitFor(() => expect(mandado).toHaveLength(2));
    expect(mandado[1]![1].dominio).toBe('otra.ad');
  });

  it.each([
    [() => Response.json({ ok: false, error: 'dominio' }, { status: 400 }), tx.errores.dominio],
    [() => Response.json({ ok: false, error: 'robot' }, { status: 403 }), tx.errores.robot],
    [() => new Response(null, { status: 429 }), tx.errores.limite],
    [() => Response.json({ ok: false, error: 'servicio' }, { status: 502 }), tx.errores.servicio],
    [() => new Response('<html>'), tx.errores.servicio],
    [() => { throw new TypeError('sin red'); }, tx.errores.servicio],
  ])('un fallo se dice con sus palabras y no enseña resultado (%#)', async (respuesta, dicho) => {
    contesta = respuesta as () => Response;
    await examina();
    expect(q('.ex-pide .estado-envio').textContent).toBe(dicho);
    expect(q('.ex-pide .estado-envio').classList.contains('error')).toBe(true);
    expect(q('.ex-resultado').hidden).toBe(true);
  });

  it('con la casilla vacía no pide nada', async () => {
    await examina('  ');
    expect(mandado).toEqual([]);
    expect(q('.ex-pide .estado-envio').textContent).toBe(tx.errores.dominio);
  });
});

describe('el informe', () => {
  const pideInforme = async (contactar = false) => {
    q<HTMLInputElement>('#ex-correo').value = 'zq@ejemplo.test';
    q<HTMLInputElement>('[name=consentimiento]').checked = true;
    q<HTMLInputElement>('[name=contactar]').checked = contactar;
    envia('.ex-informe');
    await vi.waitFor(() => expect(q<HTMLButtonElement>('.ex-informe button').disabled).toBe(false));
  };

  it('las casillas llegan sin marcar, y sin aceptar la privacidad no se envía', async () => {
    await examina();
    expect(q<HTMLInputElement>('[name=consentimiento]').checked).toBe(false);
    expect(q<HTMLInputElement>('[name=contactar]').checked).toBe(false);
    q<HTMLInputElement>('#ex-correo').value = 'zq@ejemplo.test';
    envia('.ex-informe');
    expect(q('.ex-informe .estado-envio').textContent).toBe(tx.errores.datos);
    expect(mandado).toHaveLength(1);
  });

  it('se pide del dominio que se ha examinado, no del que haya ahora en la casilla, y dice «enviado»', async () => {
    await examina();
    q<HTMLInputElement>('#ex-dominio').value = 'otra-cosa.ad';
    contesta = () => Response.json({ ok: true });
    await pideInforme();
    expect(mandado[1]).toEqual([
      '/api/examen/informe',
      { dominio: 'zq-empresa.ad', correo: 'zq@ejemplo.test', web: '', consentimiento: true, contactar: false, idioma: 'es', turnstile: 'testigo-w2' },
    ]);
    expect(q('.ex-informe').classList.contains('enviado')).toBe(true);
    expect(q('.ex-informe .estado-envio').textContent).toContain('zq@ejemplo.test');
    expect(q<HTMLInputElement>('#ex-correo').value).toBe('');
  });

  it('si el Worker no lo confirma, no dice «enviado» y deja lo escrito', async () => {
    await examina();
    contesta = () => Response.json({ ok: false, error: 'servicio' }, { status: 502 });
    await pideInforme(true);
    expect(mandado[1]![1].contactar).toBe(true);
    expect(q('.ex-informe').classList.contains('enviado')).toBe(false);
    expect(q('.ex-informe .estado-envio').textContent).toBe(tx.errores.servicio);
    expect(q<HTMLInputElement>('#ex-correo').value).toBe('zq@ejemplo.test');
  });
});

describe('las páginas construidas', () => {
  it.each(IDIOMAS)('%s: lleva sus textos, la explicación entera y el enlace a la privacidad; Servicios y el pie la enlazan', (idioma) => {
    const d = new DOMParser().parseFromString(dist(ruta('examen', idioma)), 'text/html');
    const t = TEXTOS_EXAMEN[idioma];
    expect(d.querySelector('h1')!.textContent).toBe(t.encabezado);
    expect(d.querySelectorAll('.claro article')).toHaveLength(4);
    expect(d.querySelector(`.ex-informe a[href="${ruta('privacidad', idioma)}"]`)).not.toBeNull();
    const inicio = new DOMParser().parseFromString(dist(ruta('inicio', idioma)), 'text/html');
    expect(inicio.querySelector(`footer a[href="${ruta('examen', idioma)}"]`)!.textContent).toBe(t.enlace);
    const servicios = new DOMParser().parseFromString(dist(ruta('servicios', idioma)), 'text/html');
    expect(servicios.querySelector(`#ciberseguridad a[href="${ruta('examen', idioma)}"]`)).not.toBeNull();
  });
});
