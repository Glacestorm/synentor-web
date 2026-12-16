// @vitest-environment jsdom
// El configurador de Precios: pinta y recalcula, y toda cuenta es la de calcula (aquí no hay ninguna).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { montaConfigurador } from '../src/scripts/configurador';
import { textosConfigurador } from '../src/lib/textosConfigurador';
import { calcula } from '../src/lib/precios/calcula';
import { MODULOS } from '../src/lib/precios/tarifa';
import { euros } from '../src/lib/formato';
import { enviaEvento } from '../src/scripts/eventos';

vi.mock('../src/scripts/eventos', () => ({ enviaEvento: vi.fn() }));

function monta(pais: 'AD' | 'ES' = 'AD') {
  document.body.innerHTML = '<div id="conf"></div>';
  const raiz = document.getElementById('conf')!;
  raiz.dataset.textos = JSON.stringify(textosConfigurador('es'));
  raiz.dataset.contacto = '/es/contacto/';
  montaConfigurador(raiz, 'es', pais);
  return raiz;
}

const casilla = (raiz: HTMLElement, empresa: number, modulo: string) =>
  raiz.querySelector<HTMLInputElement>(`input[data-k="modulo-${empresa}-${modulo}"]`)!;

function marca(el: HTMLInputElement) {
  el.checked = !el.checked;
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

/** Elige un paquete en el grupo de opciones. */
function elige(raiz: HTMLElement, valor: 'ninguno' | 'micro' | 'gestion' | 'completo' | 'obrador') {
  const op = raiz.querySelector<HTMLInputElement>(`input[name="conf-paquete"][value="${valor}"]`)!;
  op.checked = true;
  op.dispatchEvent(new Event('change', { bubbles: true }));
}

describe('configurador', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('marcar Prevención del blanqueo marca y bloquea Jurídico, y dice por qué', () => {
    const raiz = monta();
    marca(casilla(raiz, 0, 'pbc'));
    expect(casilla(raiz, 0, 'rrhh').checked).toBe(false);
    for (const m of ['juridico']) {
      const c = casilla(raiz, 0, m);
      expect(c.checked).toBe(true);
      expect(c.disabled).toBe(true);
      expect(c.closest('label')!.textContent).toContain('Añadido: lo requiere otro módulo');
    }
  });

  it('en España, RRHH lleva «En desarrollo inminente» y el botón dice «Pide tu propuesta»', () => {
    const raiz = monta('ES');
    marca(casilla(raiz, 0, 'rrhh'));
    expect(casilla(raiz, 0, 'rrhh').closest('label')!.textContent).toContain('En desarrollo inminente');
    expect(raiz.querySelector('[data-k="cta"]')!.textContent).toBe('Pide tu propuesta');
  });

  it('el botón de demostración lleva data-evento="demostracion"; el de propuesta, no', () => {
    const raiz = monta('AD');
    marca(casilla(raiz, 0, 'rrhh'));
    const cta = raiz.querySelector('[data-k="cta"]')!;
    expect(cta.getAttribute('href')).toContain('asunto=demostracion');
    expect(cta.getAttribute('data-evento')).toBe('demostracion');
    const es = monta('ES');
    marca(casilla(es, 0, 'rrhh'));
    const ctaEs = es.querySelector('[data-k="cta"]')!;
    expect(ctaEs.getAttribute('href')).toContain('asunto=precios');
    expect(ctaEs.hasAttribute('data-evento')).toBe(false);
  });

  it('el total que se ve es el de calcula con los mismos datos', () => {
    const raiz = monta();
    for (const m of ['compras', 'rrhh', 'fiscal', 'productos', 'tpv']) marca(casilla(raiz, 0, m));
    const personas = raiz.querySelector<HTMLInputElement>('input[data-k="personas-0"]')!;
    personas.value = '20';
    personas.dispatchEvent(new Event('change', { bubbles: true }));
    const esperado = calcula({
      pais: 'AD',
      modalidad: 'A',
      pago: 'anual',
      suite: true,
      paquete: 'ninguno',
      empresas: [{ modulos: ['compras', 'rrhh', 'fiscal', 'productos', 'tpv'], personas: 20 }],
      usuarios: 1,
      muvUsuarios: 0,
    });
    expect(esperado.totalMensual).toBe(734.64);
    expect(raiz.querySelector('[data-k="total"]')!.textContent).toBe(euros(esperado.totalMensual, 'es'));
  });

  // AP6 (15/12/2026): con el TPV, el campo de tiendas; la primera va en la cuota y cada una más, 19 €.
  it('TPV: el campo de tiendas sale solo con el módulo, empieza en 1 y cada tienda más suma su línea', () => {
    const raiz = monta();
    expect(raiz.querySelector('input[data-k="tiendas-0"]')).toBeNull();
    marca(casilla(raiz, 0, 'tpv'));
    const tiendas = raiz.querySelector<HTMLInputElement>('input[data-k="tiendas-0"]')!;
    expect(tiendas.value).toBe('1');
    expect(raiz.querySelector('.conf-lineas')!.textContent).not.toContain('Tiendas adicionales del TPV');
    tiendas.value = '3';
    tiendas.dispatchEvent(new Event('change', { bubbles: true }));
    expect(raiz.querySelector('.conf-lineas')!.textContent).toContain('Tiendas adicionales del TPV');
    expect(raiz.querySelector('[data-k="total"]')!.textContent).toBe(euros(calcula({
      pais: 'AD', modalidad: 'A', pago: 'anual', suite: true, paquete: 'ninguno',
      empresas: [{ modulos: ['tpv'], personas: 0, tiendas: 3 }], usuarios: 1, muvUsuarios: 0,
    }).totalMensual, 'es'));
    const enlace = raiz.querySelector<HTMLAnchorElement>('[data-k="pedido"]')!;
    expect(decodeURIComponent(enlace.getAttribute('href')!.split('seleccion=')[1])).toContain('Tiendas con TPV: 3');
    // por debajo de 1, se queda en 1
    const t2 = raiz.querySelector<HTMLInputElement>('input[data-k="tiendas-0"]')!;
    t2.value = '0';
    t2.dispatchEvent(new Event('change', { bubbles: true }));
    expect(raiz.querySelector<HTMLInputElement>('input[data-k="tiendas-0"]')!.value).toBe('1');
  });

  it('«Envía mi selección» lleva al formulario con el resumen y sin datos de nadie', () => {
    const raiz = monta();
    marca(casilla(raiz, 0, 'compras'));
    const enlace = raiz.querySelector<HTMLAnchorElement>('[data-k="pedido"]')!;
    const url = new URL(enlace.href, 'https://synentor.com');
    expect(url.pathname).toBe('/es/contacto/');
    expect(url.searchParams.get('asunto')).toBe('pedido');
    expect(url.searchParams.get('seleccion')).toContain('Compras inteligentes');
    expect(url.searchParams.get('seleccion')).toContain(euros(calcula({
      pais: 'AD', modalidad: 'A', pago: 'anual', suite: true, paquete: 'ninguno',
      empresas: [{ modulos: ['compras'], personas: 0 }], usuarios: 1, muvUsuarios: 0,
    }).totalMensual, 'es'));
  });

  it('con el paquete, sus módulos salen incluidos y no se pueden quitar', () => {
    const raiz = monta();
    elige(raiz, 'completo');
    const c = casilla(raiz, 0, 'compras');
    expect(c.checked).toBe(true);
    expect(c.disabled).toBe(true);
    expect(c.closest('label')!.textContent).toContain('Incluido en el paquete');
  });

  it('el paquete es una elección: sin paquete (al principio), Micro, Gestión, Completo u Obrador', () => {
    const raiz = monta();
    const opciones = [...raiz.querySelectorAll<HTMLInputElement>('input[name="conf-paquete"]')];
    expect(opciones.map((o) => o.value)).toEqual(['ninguno', 'micro', 'gestion', 'completo', 'obrador']);
    expect(opciones.find((o) => o.checked)!.value).toBe('ninguno');
  });

  it('Obrador: incluye Compras, Productos, TPV y RRHH, y el total es el de calcula', () => {
    const raiz = monta();
    elige(raiz, 'obrador');
    for (const m of ['compras', 'productos', 'tpv', 'rrhh']) {
      expect(casilla(raiz, 0, m).checked, m).toBe(true);
      expect(casilla(raiz, 0, m).disabled, m).toBe(true);
    }
    expect(casilla(raiz, 0, 'ventas_crm').checked).toBe(false);
    expect(raiz.querySelector('[data-k="total"]')!.textContent).toBe(euros(calcula({
      pais: 'AD', modalidad: 'A', pago: 'anual', suite: true, paquete: 'obrador',
      empresas: [{ modulos: [], personas: 0 }], usuarios: 1, muvUsuarios: 0,
    }).totalMensual, 'es'));
  });

  it('Obrador: el control de costes se ofrece por la diferencia y, marcado, la línea es la del paquete con costes', () => {
    const raiz = monta();
    elige(raiz, 'obrador');
    const c = casilla(raiz, 0, 'costes');
    expect(c.closest('label')!.textContent).toContain('Con el paquete Obrador');
    expect(c.closest('label')!.textContent).toContain(euros(30, 'es'));
    marca(c);
    expect(raiz.querySelector('.conf-lineas')!.textContent).toContain('Paquete Obrador con control de costes');
    expect(raiz.querySelector('.conf-lineas')!.textContent).not.toContain('Control de costes de compra');
  });

  it('marcar el control de costes sin paquete añade Compras', () => {
    const raiz = monta();
    marca(casilla(raiz, 0, 'costes'));
    expect(casilla(raiz, 0, 'compras').checked).toBe(true);
    expect(casilla(raiz, 0, 'compras').disabled).toBe(true);
  });

  // AP7 (14/12/2026): el paquete Gestión, sin MUV.
  it('Gestión: incluye Compras, Ventas y CRM y Fiscal, MUV sigue aparte y el total es el de calcula', () => {
    const raiz = monta();
    elige(raiz, 'gestion');
    for (const m of ['compras', 'ventas_crm', 'fiscal']) {
      expect(casilla(raiz, 0, m).checked, m).toBe(true);
      expect(casilla(raiz, 0, m).disabled, m).toBe(true);
    }
    expect(casilla(raiz, 0, 'productos').checked).toBe(false);
    expect(raiz.querySelector('input[data-k="muv"]')).not.toBeNull();
    expect(raiz.querySelector('.conf-lineas')!.textContent).toContain('Paquete Gestión');
    expect(raiz.querySelector('[data-k="total"]')!.textContent).toBe(euros(calcula({
      pais: 'AD', modalidad: 'A', pago: 'anual', suite: true, paquete: 'gestion',
      empresas: [{ modulos: [], personas: 0 }], usuarios: 1, muvUsuarios: 0,
    }).totalMensual, 'es'));
    const enlace = raiz.querySelector<HTMLAnchorElement>('[data-k="pedido"]')!;
    expect(decodeURIComponent(enlace.getAttribute('href')!.split('seleccion=')[1])).toContain('Paquete: Paquete Gestión');
  });

  // P2 (16/12/2026): el paquete Micro.
  // Precio por usuario (16/12/2026): con 1 usuario, 91 + 19 = 110 €; los usuarios ya no cambian al elegir el paquete.
  it('Micro: incluye Fiscal, Compras sigue libre y con 1 usuario el total es 110 € más el IGI', () => {
    const raiz = monta();
    elige(raiz, 'micro');
    expect(casilla(raiz, 0, 'fiscal').checked).toBe(true);
    expect(casilla(raiz, 0, 'fiscal').disabled).toBe(true);
    expect(casilla(raiz, 0, 'compras').checked).toBe(false);
    expect(raiz.querySelector('.conf-lineas')!.textContent).toContain('Paquete Micro');
    expect(raiz.querySelector<HTMLInputElement>('input[data-k="usuarios"]')!.value).toBe('1');
    expect(raiz.querySelector('.conf-lineas')!.textContent).toContain('Usuarios');
    expect(raiz.querySelector('[data-k="total"]')!.textContent).toBe(euros(114.95, 'es'));
    const enlace = raiz.querySelector<HTMLAnchorElement>('[data-k="pedido"]')!;
    expect(decodeURIComponent(enlace.getAttribute('href')!.split('seleccion=')[1])).toContain('Paquete: Paquete Micro');
    // Gestión, Obrador y Completo cobran al menos 5 usuarios (Carlos, 16/12/2026, 02:37)
    elige(raiz, 'gestion');
    expect(raiz.querySelector<HTMLInputElement>('input[data-k="usuarios"]')!.value).toBe('5');
    // el Completo cobra al menos 5 usuarios (gerencia, 16/12/2026 02:29): al elegirlo, el campo pasa a 5
    elige(raiz, 'completo');
    expect(raiz.querySelector<HTMLInputElement>('input[data-k="usuarios"]')!.value).toBe('5');
  });

  // P1 (16/12/2026): Jurídico ya no arrastra RRHH.
  it('marcar Jurídico no marca RRHH', () => {
    const raiz = monta();
    marca(casilla(raiz, 0, 'juridico'));
    expect(casilla(raiz, 0, 'rrhh').checked).toBe(false);
    expect(casilla(raiz, 0, 'rrhh').disabled).toBe(false);
  });

  it('el resumen que va al formulario dice el paquete elegido', () => {
    const raiz = monta();
    elige(raiz, 'obrador');
    const enlace = raiz.querySelector<HTMLAnchorElement>('[data-k="pedido"]')!;
    const seleccion = decodeURIComponent(enlace.getAttribute('href')!.split('seleccion=')[1]);
    expect(seleccion).toContain('Paquete: Paquete Obrador');
  });

  it('MUV va incluido solo con el Completo: con el Obrador sigue su campo', () => {
    const raiz = monta();
    elige(raiz, 'completo');
    expect(raiz.querySelector('input[data-k="muv"]')).toBeNull();
    elige(raiz, 'obrador');
    expect(raiz.querySelector('input[data-k="muv"]')).not.toBeNull();
  });

  // Gerencia, 22/11/2026: MUV se paga desde el primer usuario y la jornada de implantación vale 790 €.
  it('solo MUV con 3 usuarios: la línea de MUV son 297 €, sin nada gratis, y la implantación empieza en 790 €', () => {
    const raiz = monta();
    marca(raiz.querySelector<HTMLInputElement>('input[data-k="suite"]')!);
    const muv = raiz.querySelector<HTMLInputElement>('input[data-k="muv"]')!;
    muv.value = '3';
    muv.dispatchEvent(new Event('change', { bubbles: true }));
    const lineas = raiz.querySelector('.conf-lineas')!.textContent!;
    expect(lineas).toContain('MUV × 3');
    expect(lineas).toContain(euros(297, 'es'));
    expect(raiz.querySelector('.conf-implantacion')!.textContent).toContain(euros(790, 'es'));
    expect(raiz.querySelector('[data-k="total"]')!.textContent).toBe(euros(calcula({
      pais: 'AD', modalidad: 'A', pago: 'anual', suite: false, paquete: 'ninguno',
      empresas: [{ modulos: [], personas: 0 }], usuarios: 1, muvUsuarios: 3,
    }).totalMensual, 'es'));
    expect(raiz.textContent).not.toMatch(/gratis/i);
  });

  it('el paquete Completo se ofrece con el precio de la tarifa: 234 € al mes más 99 € por usuario, mínimo 5', () => {
    const raiz = monta();
    const opcion = raiz.querySelector('input[name="conf-paquete"][value="completo"]')!.closest('label')!;
    expect(opcion.textContent).toContain(`${euros(234, 'es')} al mes más ${euros(99, 'es')} por usuario`);
    expect(opcion.textContent).toContain('con un mínimo de 5');
    expect(opcion.textContent).toContain('MUV');
  });

  describe('acciones del contador', () => {
    beforeEach(() => vi.mocked(enviaEvento).mockClear());

    it('«calculadora» sale una sola vez por visita, en el primer cambio', () => {
      const raiz = monta();
      expect(enviaEvento).not.toHaveBeenCalled();
      marca(casilla(raiz, 0, 'compras'));
      marca(casilla(raiz, 0, 'fiscal'));
      elige(raiz, 'completo');
      expect(vi.mocked(enviaEvento).mock.calls.filter((c) => c[0] === 'calculadora')).toHaveLength(1);
    });

    it('«Envía mi selección» lleva data-evento=«pedido-calculadora»', () => {
      const raiz = monta();
      expect(raiz.querySelector('[data-k="pedido"]')!.getAttribute('data-evento')).toBe('pedido-calculadora');
    });
  });

  it('«Empezar de nuevo» vuelve a la selección de partida, con el país de la página', () => {
    const raiz = monta('ES');
    const totalInicial = raiz.querySelector('[data-k="total"]')!.textContent;
    const pais = raiz.querySelector<HTMLInputElement>('select[data-k="pais"]')!;
    pais.value = 'AD';
    pais.dispatchEvent(new Event('change', { bubbles: true }));
    elige(raiz, 'completo');
    marca(casilla(raiz, 0, 'rrhh'));
    raiz.querySelector<HTMLButtonElement>('[data-k="anadir"]')!.click();
    const muv = raiz.querySelector<HTMLInputElement>('input[data-k="muv"]');
    expect(muv).toBeNull();
    expect(raiz.querySelector('[data-k="total"]')!.textContent).not.toBe(totalInicial);

    const boton = raiz.querySelector<HTMLButtonElement>('[data-k="reiniciar"]')!;
    expect(boton.textContent).toBe('Empezar de nuevo');
    boton.click();

    expect(raiz.querySelector('[data-k="total"]')!.textContent).toBe(totalInicial);
    expect(raiz.querySelector<HTMLInputElement>('select[data-k="pais"]')!.value).toBe('ES');
    expect(raiz.querySelector<HTMLInputElement>('input[name="conf-paquete"][value="ninguno"]')!.checked).toBe(true);
    expect(casilla(raiz, 0, 'rrhh').checked).toBe(false);
    expect(raiz.querySelectorAll('fieldset.conf-empresa')).toHaveLength(1);
    expect(raiz.querySelector<HTMLInputElement>('input[data-k="usuarios"]')!.value).toBe('1');
    expect(raiz.querySelector<HTMLInputElement>('input[data-k="muv"]')!.value).toBe('0');
    expect(document.activeElement).toBe(raiz.querySelector('select[data-k="pais"]'));
  });

  it('«Empezar de nuevo» está en los siete idiomas', async () => {
    for (const idioma of ['es', 'ca', 'en', 'fr', 'pt', 'it', 'de'] as const) {
      expect(textosConfigurador(idioma).conf.reiniciar).toMatch(/\S/);
    }
  });
});

describe('qué incluye tu selección', () => {
  const claves = (raiz: HTMLElement) =>
    [...raiz.querySelectorAll<HTMLElement>('.conf-incluye details[data-grupo="sel"]')].map((d) => d.dataset.incluye);
  const otros = (raiz: HTMLElement) =>
    [...raiz.querySelectorAll<HTMLElement>('.conf-incluye details[data-grupo="otros"]')].map((d) => d.dataset.incluye);

  // Carlos (16/12/2026, 02:32): el detalle de TODOS los módulos de la calculadora, no solo de los elegidos.
  it('enseña el detalle de todo lo que se puede elegir: lo elegido abierto y los demás módulos cerrados debajo', () => {
    const raiz = monta();
    expect(claves(raiz)).toEqual(['base']);
    expect(otros(raiz)).toEqual([...MODULOS, 'muv']);
    expect(raiz.querySelector('.conf-incluye h4')!.textContent).toBe('Qué hace cada uno de los demás módulos');
    expect(raiz.querySelector<HTMLDetailsElement>('details[data-incluye="base"]')!.open).toBe(true);
    expect([...raiz.querySelectorAll<HTMLDetailsElement>('details[data-grupo="otros"]')].every((d) => !d.open)).toBe(true);
    for (const d of raiz.querySelectorAll('.conf-incluye details')) expect(d.querySelectorAll('li').length).toBeGreaterThan(0);
    marca(casilla(raiz, 0, 'compras'));
    expect(otros(raiz)).not.toContain('compras');
    expect(raiz.querySelector<HTMLDetailsElement>('details[data-incluye="compras"]')!.open).toBe(true);
  });


  it('con la Base sola enseña la Base; al marcar Compras añade Compras con sus puntos', () => {
    const raiz = monta();
    expect(claves(raiz)).toEqual(['base']);
    marca(casilla(raiz, 0, 'compras'));
    expect(claves(raiz)).toEqual(['base', 'compras']);
    const det = raiz.querySelector<HTMLDetailsElement>('details[data-incluye="compras"]')!;
    expect(det.querySelectorAll('li').length).toBeGreaterThanOrEqual(5);
    expect(det.querySelector('summary')!.textContent).toBe(textosConfigurador('es').modulos.compras);
  });

  // Carlos (16/12/2026, 02:50): con España, lo que incluye cada módulo habla de España.
  it('el detalle cambia con el país: España con el PGC español, Andorra con el plan andorrano', () => {
    const raiz = monta('ES');
    const base = () => raiz.querySelector('details[data-incluye="base"]')!.textContent!;
    const fiscal = () => raiz.querySelector('details[data-incluye="fiscal"]')!.textContent!;
    expect(base()).toContain('Plan General de Contabilidad de pymes español');
    expect(fiscal()).toContain('303');
    const pais = raiz.querySelector<HTMLSelectElement>('select[data-k="pais"]')!;
    pais.value = 'AD';
    pais.dispatchEvent(new Event('change', { bubbles: true }));
    expect(base()).toContain('plan contable andorrano');
    expect(fiscal()).toContain('Model 900');
    const pais2 = raiz.querySelector<HTMLSelectElement>('select[data-k="pais"]')!;
    pais2.value = 'FR';
    pais2.dispatchEvent(new Event('change', { bubbles: true }));
    expect(base()).toContain('plan contable de tu país');
  });

  it('el paquete Completo enseña sus módulos y MUV', () => {
    const raiz = monta();
    elige(raiz, 'completo');
    expect(claves(raiz)).toEqual(['base', 'compras', 'ventas_crm', 'fiscal', 'muv']);
  });

  // Gerencia (16/12/2026, 02:31): el detalle de cada módulo se ve sin buscarlo.
  it('cada bloque sale abierto, el resumen enlaza con la sección y lo que la persona cierra sigue cerrado', () => {
    const raiz = monta();
    elige(raiz, 'completo');
    const det = [...raiz.querySelectorAll<HTMLDetailsElement>('.conf-incluye details[data-grupo="sel"]')];
    expect(det.length).toBe(5);
    expect(det.every((d) => d.open)).toBe(true);
    const enlace = raiz.querySelector<HTMLAnchorElement>('[data-k="ver-incluye"]')!;
    expect(enlace.getAttribute('href')).toBe('#incluye-configurador');
    expect(raiz.querySelector('#incluye-configurador')).not.toBeNull();
    raiz.querySelector<HTMLDetailsElement>('details[data-incluye="fiscal"]')!.open = false;
    marca(casilla(raiz, 0, 'rrhh'));
    expect(raiz.querySelector<HTMLDetailsElement>('details[data-incluye="fiscal"]')!.open).toBe(false);
    expect(raiz.querySelector<HTMLDetailsElement>('details[data-incluye="rrhh"]')!.open).toBe(true);
  });

  it('no cierra lo que la persona tiene abierto si cambia algo que no son las opciones', () => {
    const raiz = monta();
    marca(casilla(raiz, 0, 'compras'));
    raiz.querySelector<HTMLDetailsElement>('details[data-incluye="compras"]')!.open = true;
    const pago = raiz.querySelector<HTMLInputElement>('input[name="conf-pago"][value="mensual"]')!;
    pago.checked = true;
    pago.dispatchEvent(new Event('change', { bubbles: true }));
    expect(raiz.querySelector<HTMLDetailsElement>('details[data-incluye="compras"]')!.open).toBe(true);
    marca(casilla(raiz, 0, 'ventas_crm'));
    expect(raiz.querySelector<HTMLDetailsElement>('details[data-incluye="compras"]')!.open).toBe(true);
  });
});

describe('usuarios del programa (Carlos, 16/12/2026)', () => {
  const usuarios = (raiz: HTMLElement) => raiz.querySelector<HTMLInputElement>('input[data-k="usuarios"]')!;

  it('empiezan en 1 y se puede bajar hasta 1', () => {
    const raiz = monta();
    expect(usuarios(raiz).value).toBe('1');
    expect(usuarios(raiz).min).toBe('1');
    expect(raiz.querySelector('[data-k="minimo-usuarios"]')).toBeNull();
  });

  // Gerencia (16/12/2026, 02:29): el Completo empieza en 5 usuarios, 729 € (234 € más 5 × 99 €).
  it('con el Completo suben a 5 (729 €), dice el mínimo y no dejan bajar; al salir, vuelven a 1', () => {
    const raiz = monta();
    elige(raiz, 'completo');
    expect(usuarios(raiz).value).toBe('5');
    expect(usuarios(raiz).min).toBe('5');
    expect(raiz.querySelector('[data-k="minimo-usuarios"]')!.textContent).toMatch(/^Mínimo 5 usuarios con este paquete\. /);
    expect(raiz.querySelector('[data-k="total"]')!.textContent).toBe(euros(729 * 1.045, 'es'));
    raiz.querySelector<HTMLButtonElement>('[data-k="menos-usuarios"]')!.click();
    expect(usuarios(raiz).value).toBe('5');
    const u = usuarios(raiz);
    u.value = '2';
    u.dispatchEvent(new Event('change', { bubbles: true }));
    expect(usuarios(raiz).value).toBe('5');
    elige(raiz, 'micro');
    expect(usuarios(raiz).value).toBe('1');
    expect(usuarios(raiz).min).toBe('1');
    expect(raiz.querySelector('[data-k="minimo-usuarios"]')).toBeNull();
  });

  // Carlos (16/12/2026, 02:37): Gestión y Obrador también empiezan en 5 y no bajan; sin paquete y el Micro, desde 1.
  it('Gestión y Obrador suben a 5 con su nota; de uno a otro se quedan en 5; a la carta vuelven a 1', () => {
    const raiz = monta();
    for (const p of ['gestion', 'obrador'] as const) {
      elige(raiz, p);
      expect(usuarios(raiz).value, p).toBe('5');
      expect(usuarios(raiz).min, p).toBe('5');
      expect(raiz.querySelector('[data-k="minimo-usuarios"]')!.textContent, p).toMatch(/^Mínimo 5 usuarios con este paquete\. /);
    }
    elige(raiz, 'completo');
    expect(usuarios(raiz).value).toBe('5');
    elige(raiz, 'ninguno');
    expect(usuarios(raiz).value).toBe('1');
    const gestion = raiz.querySelector('input[name="conf-paquete"][value="gestion"]')!.closest('label')!;
    expect(gestion.textContent).toContain('con un mínimo de 5');
  });

  // Gerencia (16/12/2026, 02:30): junto al mínimo, la permanencia del pago elegido.
  it('la nota del mínimo del Completo dice la permanencia: 12 meses con pago anual, sin permanencia con mensual', () => {
    const raiz = monta();
    elige(raiz, 'completo');
    const nota = () => raiz.querySelector('[data-k="minimo-usuarios"]')!.textContent!;
    expect(nota()).toContain('Mínimo 5 usuarios con este paquete.');
    expect(nota()).toContain('compromiso de 12 meses');
    const mensual = raiz.querySelector<HTMLInputElement>('input[name="conf-pago"][value="mensual"]')!;
    mensual.checked = true;
    mensual.dispatchEvent(new Event('change', { bubbles: true }));
    expect(nota()).toContain('sin permanencia');
    expect(nota()).not.toContain('12 meses');
  });

  it('si la persona cambió los usuarios en el Completo, al salir se quedan los suyos', () => {
    const raiz = monta();
    elige(raiz, 'completo');
    const u = usuarios(raiz);
    u.value = '8';
    u.dispatchEvent(new Event('change', { bubbles: true }));
    elige(raiz, 'ninguno');
    expect(usuarios(raiz).value).toBe('8');
  });

  it('«Empezar de nuevo» vuelve a 1 también desde el Completo', () => {
    const raiz = monta();
    elige(raiz, 'completo');
    raiz.querySelector<HTMLButtonElement>('[data-k="reiniciar"]')!.click();
    expect(usuarios(raiz).value).toBe('1');
  });
});
