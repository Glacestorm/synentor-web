// @vitest-environment jsdom
// El pago con tarjeta en la página de Precios (src/scripts/pago.ts y src/scripts/precios.ts): solo con el pago
// encendido, el importe que se enseña es el de importeTarifa, nunca se manda un importe de la tarifa, los errores se
// dicen tal cual y lo firmado se envía al banco con un formulario.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  avisoVuelta, enviaAlBanco, leeImporte, mensajeError, montaPagoEncargo, montaPagoTarifa, pagoActivo, pideOperacion,
} from '../src/scripts/pago';
import { arrancaPrecios } from '../src/scripts/precios';
import { importeTarifa } from '../src/lib/precios/pagable';
import { euros } from '../src/lib/formato';
import { rellena } from '../src/i18n/rellena';
import { textos } from '../src/i18n/t';
import { textosConfigurador } from '../src/lib/textosConfigurador';
import type { Seleccion } from '../src/lib/precios/calcula';

vi.mock('../src/scripts/eventos', () => ({ enviaEvento: vi.fn() }));

const t = textos('es').precios.pago;
const SEL: Seleccion = {
  pais: 'AD', modalidad: 'A', pago: 'anual', suite: true, paquete: 'ninguno',
  empresas: [{ modulos: ['ventas_crm'], personas: 0, tiendas: 1 }], usuarios: 3, muvUsuarios: 0,
};
const CAMPOS = { Ds_SignatureVersion: 'HMAC_SHA256_V1', Ds_MerchantParameters: 'cGFy', Ds_Signature: 'ZmlybWE=' };

const respuesta = (status: number, cuerpo: unknown) =>
  new Response(typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo), { status });

let submit: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  document.body.innerHTML = '';
  submit = vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

const espera = () => new Promise((r) => setTimeout(r, 0));
function escribe(raiz: HTMLElement, nombre: string, valor: string) {
  const el = raiz.querySelector<HTMLInputElement>(`[name="${nombre}"]`)!;
  el.value = valor;
}
function marca(raiz: HTMLElement) {
  raiz.querySelector<HTMLInputElement>('[name="condiciones"]')!.checked = true;
}
function envia(raiz: HTMLElement) {
  raiz.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
}

describe('pagoActivo', () => {
  it('solo con {activo: true}; cualquier fallo, apagado', async () => {
    expect(await pagoActivo(vi.fn(async () => respuesta(200, { activo: true })))).toBe(true);
    expect(await pagoActivo(vi.fn(async () => respuesta(200, { activo: 'si' })))).toBe(false);
    expect(await pagoActivo(vi.fn(async () => respuesta(500, {})))).toBe(false);
    expect(await pagoActivo(vi.fn(async () => respuesta(200, 'null')))).toBe(false);
    expect(await pagoActivo(vi.fn(async () => { throw new Error('red'); }))).toBe(false);
  });
});

describe('piezas', () => {
  it('enviaAlBanco: un formulario POST a Redsys con los tres campos y nada más', () => {
    const form = enviaAlBanco('https://sis-t.redsys.es:25443/sis/realizarPago', { ...CAMPOS, otro: 'x' });
    expect(form.method).toBe('post');
    expect(form.action).toBe('https://sis-t.redsys.es:25443/sis/realizarPago');
    expect([...form.querySelectorAll('input')].map((i) => [i.name, i.value])).toEqual(Object.entries(CAMPOS));
    expect(submit).toHaveBeenCalledOnce();
    const sinCampos = enviaAlBanco('https://sis.redsys.es/sis/realizarPago', {});
    expect([...sinCampos.querySelectorAll('input')].every((i) => i.value === '')).toBe(true);
  });

  it('mensajeError: cada respuesta del Worker con su texto', () => {
    expect(mensajeError(429, undefined, t)).toBe(t.eLimite);
    expect(mensajeError(400, 'datos', t)).toBe(t.eDatos);
    expect(mensajeError(400, 'propuesta', t)).toBe(t.ePropuesta);
    expect(mensajeError(503, 'apagado', t)).toBe(t.eApagado);
    expect(mensajeError(403, 'origen', t)).toBe(t.eRed);
  });

  it('pideOperacion: solo vale una respuesta completa', async () => {
    const ok = await pideOperacion('/api/pago/encargo', {}, t, vi.fn(async () => respuesta(200, { ok: true, url: 'u', campos: CAMPOS })));
    expect(ok).toEqual({ ok: true, url: 'u', campos: CAMPOS });
    expect(await pideOperacion('/x', {}, t, vi.fn(async () => respuesta(200, { ok: true, url: 'u' })))).toEqual({ mensaje: t.eRed });
    expect(await pideOperacion('/x', {}, t, vi.fn(async () => respuesta(400, { ok: false, error: 'datos' })))).toEqual({ mensaje: t.eDatos });
    expect(await pideOperacion('/x', {}, t, vi.fn(async () => respuesta(502, 'no json')))).toEqual({ mensaje: t.eRed });
    expect(await pideOperacion('/x', {}, t, vi.fn(async () => { throw new Error('red'); }))).toEqual({ mensaje: t.eRed });
  });

  it.each([
    ['1210,50', 1210.5], ['1.210,50', 1210.5], ['1,210.50', 1210.5], ['1210.5', 1210.5], [' 99 € ', 99], ['1210', 1210],
    ['0', null], ['abc', null], ['10,123', 10123], ['10.123,4', 10123.4], ['1.2.3', null], ['', null], ['-5', null],
  ])('leeImporte(%j) = %j', (v, esperado) => {
    expect(leeImporte(v)).toBe(esperado);
  });

  it('avisoVuelta: solo con ?pago=ok o ?pago=ko', () => {
    const caja = document.createElement('p');
    caja.hidden = true;
    avisoVuelta(caja, new URLSearchParams('pago=raro'), t);
    expect(caja.hidden).toBe(true);
    avisoVuelta(caja, new URLSearchParams('pago=ok'), t);
    expect(caja.hidden).toBe(false);
    expect(caja.textContent).toBe(t.ok);
    expect(caja.classList.contains('pago-ok')).toBe(true);
    const ko = document.createElement('p');
    avisoVuelta(ko, new URLSearchParams('pago=ko'), t);
    expect(ko.textContent).toBe(t.ko);
    expect(ko.classList.contains('pago-ko')).toBe(true);
  });
});

describe('pago de la calculadora', () => {
  function zona() {
    document.body.innerHTML = '<div id="z"></div>';
    return document.getElementById('z')!;
  }

  it('enseña el importe de importeTarifa (anual, con IGI) y nunca pinta nada si no se puede pagar', () => {
    const z = zona();
    const actualiza = montaPagoTarifa(z, t, 'es', vi.fn());
    actualiza(SEL);
    const importe = euros(importeTarifa(SEL)!.centimos / 100, 'es');
    expect(z.querySelector('[data-p="abre"]')!.textContent).toBe(rellena(t.boton, { importe }));
    expect(z.textContent).toContain(rellena(t.primeroAnual, { importe }));
    expect(z.textContent).toContain(t.conIgi);
    expect(z.textContent).toContain(t.implantacion);
    actualiza({ ...SEL, pago: 'mensual' });
    expect(z.textContent).toContain(rellena(t.primeroMensual, { importe: euros(importeTarifa({ ...SEL, pago: 'mensual' })!.centimos / 100, 'es') }));
    actualiza({ ...SEL, pais: 'ES', suite: false, muvUsuarios: 2 });
    expect(z.textContent).toContain(t.sinImpuesto);
    actualiza({ ...SEL, pais: 'ES' });
    expect(z.querySelector('button')).toBeNull();
    expect(z.textContent).toContain(t.noPagable);
  });

  it('abre el formulario (NRT en Andorra, número de IVA fuera), conserva lo escrito y se cancela', () => {
    const z = zona();
    const actualiza = montaPagoTarifa(z, t, 'es', vi.fn());
    actualiza(SEL);
    z.querySelector<HTMLElement>('[data-p="abre"]')!.click();
    expect(z.querySelector('form')).not.toBeNull();
    expect(z.textContent).toContain(t.nrt);
    escribe(z, 'empresa', 'Empresa de prova, SL');
    escribe(z, 'cuotas', 'sepa');
    marca(z);
    actualiza({ ...SEL, pais: 'ES', suite: false, muvUsuarios: 2 });
    expect(z.textContent).toContain(t.nifIva);
    expect(z.querySelector<HTMLInputElement>('[name="empresa"]')!.value).toBe('Empresa de prova, SL');
    expect(z.querySelector<HTMLInputElement>('[name="cuotas"]')!.value).toBe('sepa');
    expect(z.querySelector<HTMLInputElement>('[name="condiciones"]')!.checked).toBe(true);
    z.querySelector<HTMLElement>('[data-p="cancela"]')!.click();
    expect(z.querySelector('form')).toBeNull();
    z.querySelector<HTMLElement>('[data-p="abre"]')!.click();
    actualiza({ ...SEL, pais: 'ES' });
    expect(z.querySelector('form')).toBeNull();
  });

  it('envía la selección, nunca un importe, y va al banco con lo firmado', async () => {
    const z = zona();
    const pide = vi.fn(async () => respuesta(200, { ok: true, url: 'https://sis-t.redsys.es:25443/sis/realizarPago', campos: CAMPOS }));
    const actualiza = montaPagoTarifa(z, t, 'es', pide);
    actualiza(SEL);
    z.querySelector<HTMLElement>('[data-p="abre"]')!.click();
    escribe(z, 'empresa', 'Empresa de prova, SL');
    escribe(z, 'nif', 'L123456A');
    escribe(z, 'correo', 'compres@example.com');
    envia(z);
    await espera();
    expect(pide).not.toHaveBeenCalled();
    expect(z.querySelector('.pago-estado')!.textContent).toBe(t.eDatos);
    marca(z);
    envia(z);
    await espera();
    expect(pide).toHaveBeenCalledOnce();
    const [ruta, init] = pide.mock.calls[0] as unknown as [string, RequestInit];
    expect(ruta).toBe('/api/pago/tarifa');
    const cuerpo = JSON.parse(String(init.body));
    expect(cuerpo).toEqual({
      seleccion: SEL, pagador: { empresa: 'Empresa de prova, SL', nif: 'L123456A', correo: 'compres@example.com' },
      cuotas: 'tarjeta', condiciones: true, idioma: 'es',
    });
    expect(JSON.stringify(cuerpo)).not.toMatch(/importe/);
    expect(submit).toHaveBeenCalledOnce();
  });

  it('si el Worker dice que no, lo dice tal cual y deja volver a intentarlo', async () => {
    const z = zona();
    const actualiza = montaPagoTarifa(z, t, 'es', vi.fn(async () => respuesta(429, '')));
    actualiza(SEL);
    z.querySelector<HTMLElement>('[data-p="abre"]')!.click();
    marca(z);
    envia(z);
    await espera();
    expect(z.querySelector('.pago-estado')!.textContent).toBe(t.eLimite);
    expect(z.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled).toBe(false);
    expect(submit).not.toHaveBeenCalled();
  });

  it('sin selección todavía, no hace nada', () => {
    const z = zona();
    montaPagoTarifa(z, t, 'es', vi.fn());
    expect(z.innerHTML).toBe('');
    z.innerHTML = '<form><p class="pago-estado"></p><button type="submit"></button></form>';
    envia(z);
    expect(z.querySelector('.pago-estado')!.textContent).toBe('');
  });
});

describe('pago de un encargo', () => {
  function seccion() {
    document.body.innerHTML = '<div id="s" hidden><div class="pago-encargo"></div></div>';
    return document.getElementById('s')!;
  }

  it('aparece, y manda la referencia en mayúsculas y el importe leído', async () => {
    const s = seccion();
    const pide = vi.fn(async () => respuesta(200, { ok: true, url: 'https://sis.redsys.es/sis/realizarPago', campos: CAMPOS }));
    montaPagoEncargo(s, t, 'ca', pide);
    expect(s.hidden).toBe(false);
    expect(s.textContent).toContain(t.nifEncargo);
    expect(s.querySelector('[name="cuotas"]')).toBeNull();
    escribe(s, 'referencia', ' p-2026-0042 ');
    escribe(s, 'importe', '1.210,50');
    escribe(s, 'empresa', 'Empresa');
    escribe(s, 'nif', 'ESB12345678');
    escribe(s, 'correo', 'a@example.com');
    marca(s);
    envia(s);
    await espera();
    const cuerpo = JSON.parse(String((pide.mock.calls[0] as unknown as [string, RequestInit])[1].body));
    expect(cuerpo).toMatchObject({ referencia: 'P-2026-0042', importe: 1210.5, condiciones: true, idioma: 'ca' });
    expect(submit).toHaveBeenCalledOnce();
  });

  it('sin importe válido o sin referencia, no pregunta al Worker', async () => {
    const s = seccion();
    const pide = vi.fn();
    montaPagoEncargo(s, t, 'ca', pide);
    marca(s);
    escribe(s, 'referencia', 'P-1');
    escribe(s, 'importe', 'mucho');
    envia(s);
    escribe(s, 'importe', '10');
    escribe(s, 'referencia', '  ');
    envia(s);
    await espera();
    expect(pide).not.toHaveBeenCalled();
    expect(s.querySelector('.pago-estado')!.textContent).toBe(t.eDatos);
  });

  it('sin el contenedor, monta en la propia sección', () => {
    document.body.innerHTML = '<div id="s" hidden></div>';
    const s = document.getElementById('s')!;
    montaPagoEncargo(s, t, 'ca', vi.fn());
    expect(s.querySelector('form')).not.toBeNull();
  });
});

describe('arranque de la página de Precios', () => {
  function pagina() {
    document.body.innerHTML = `
      <div id="configurador" data-idioma="es" data-contacto="/es/contacto/"></div>
      <section id="pago" data-idioma="es"><p class="pago-vuelta" hidden></p>
        <div class="pago-seccion" hidden><div class="pago-encargo"></div></div></section>`;
    document.getElementById('configurador')!.dataset.textos = JSON.stringify(textosConfigurador('es'));
    document.getElementById('pago')!.dataset.textosPago = JSON.stringify(t);
  }
  const worker = (activo: boolean, pais: unknown = { pais: 'AD' }) =>
    vi.fn(async (ruta: string) => (ruta === '/api/pais' ? respuesta(200, pais) : respuesta(200, { activo })));

  it('apagado: el configurador sin botón de pago y la sección de encargos oculta', async () => {
    pagina();
    await arrancaPrecios(document, new URLSearchParams(''), worker(false) as unknown as typeof fetch);
    expect(document.querySelector('.conf-resumen h2')).not.toBeNull();
    expect(document.querySelector('[data-p="abre"]')).toBeNull();
    expect(document.querySelector<HTMLElement>('.pago-seccion')!.hidden).toBe(true);
    expect(document.querySelector<HTMLElement>('.pago-vuelta')!.hidden).toBe(true);
  });

  it('encendido: botón en el resumen que sigue a la calculadora, encargos visibles y el aviso de vuelta', async () => {
    pagina();
    await arrancaPrecios(document, new URLSearchParams('pago=ok'), worker(true) as unknown as typeof fetch);
    expect(document.querySelector('[data-p="abre"]')).not.toBeNull();
    expect(document.querySelector<HTMLElement>('.pago-seccion')!.hidden).toBe(false);
    expect(document.querySelector<HTMLElement>('.pago-vuelta')!.textContent).toBe(t.ok);
    const antes = document.querySelector('[data-p="abre"]')!.textContent;
    const pago = document.querySelector<HTMLInputElement>('input[data-k="pago-mensual"]')!;
    pago.checked = true;
    pago.dispatchEvent(new Event('change', { bubbles: true }));
    expect(document.querySelector('[data-p="abre"]')!.textContent).not.toBe(antes);
    expect(document.querySelectorAll('.conf-pago').length).toBe(1);
  });

  it('si /api/pais falla o no contesta bien, «otro país»; sin configurador ni sección, no rompe', async () => {
    pagina();
    const pide = vi.fn(async (ruta: string) => {
      if (ruta === '/api/pais') throw new Error('red');
      return respuesta(200, { activo: false });
    });
    await arrancaPrecios(document, new URLSearchParams(''), pide as unknown as typeof fetch);
    expect(document.querySelector<HTMLInputElement>('select[data-k="pais"]')!.value).toBe('OTRO');
    pagina();
    await arrancaPrecios(document, new URLSearchParams(''), vi.fn(async () => respuesta(500, '')) as unknown as typeof fetch);
    expect(document.querySelector<HTMLInputElement>('select[data-k="pais"]')!.value).toBe('OTRO');
    document.body.innerHTML = '';
    await expect(arrancaPrecios(document, new URLSearchParams(''), worker(true) as unknown as typeof fetch)).resolves.toBeUndefined();
  });
});
