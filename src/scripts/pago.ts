// El pago con tarjeta en la página de Precios (16/12/2026; el servidor es worker/pago.ts). Solo se enseña si el Worker
// dice que está encendido (/api/pago/estado: con los secretos del TPV virtual de Creand). Dos entradas:
//   · la calculadora: «Paga con tarjeta» con lo elegido. El importe que se enseña es el de `importeTarifa`, el mismo
//     cálculo que repite el Worker, que es el que manda (nunca se manda un importe desde aquí);
//   · «Paga un encargo»: la referencia y el importe del presupuesto que le hemos enviado al cliente.
// El Worker devuelve los tres campos firmados y la dirección de Redsys; se envían con un formulario y el cliente escribe
// la tarjeta en la página del banco. Aquí no pasa ningún dato de la tarjeta.
import type { Pais, Seleccion } from '../lib/precios/calcula';
import { importeTarifa } from '../lib/precios/pagable';
import { euros } from '../lib/formato';
import { rellena } from '../i18n/rellena';
import type { Idioma } from '../i18n/idiomas';
import type { Textos } from '../i18n/textos/ca';

export type TextosPago = Textos['precios']['pago'];
type Pide = typeof fetch;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** ¿Está encendido el pago? Ante cualquier fallo, no: la página sigue sin botones de pago. */
export async function pagoActivo(pide: Pide = fetch): Promise<boolean> {
  try {
    const r = await pide('/api/pago/estado', { cache: 'no-store' });
    if (!r.ok) return false;
    const d = (await r.json()) as { activo?: unknown } | null;
    return d?.activo === true;
  } catch {
    return false;
  }
}

const CAMPOS_REDSYS = ['Ds_SignatureVersion', 'Ds_MerchantParameters', 'Ds_Signature'] as const;

/** Lleva al cliente a la página del banco: un formulario POST con los tres campos firmados por el Worker. */
export function enviaAlBanco(url: string, campos: Record<string, string>, doc: Document = document): HTMLFormElement {
  const form = doc.createElement('form');
  form.method = 'POST';
  form.action = url;
  form.hidden = true;
  for (const nombre of CAMPOS_REDSYS) {
    const input = doc.createElement('input');
    input.type = 'hidden';
    input.name = nombre;
    input.value = campos[nombre] ?? '';
    form.appendChild(input);
  }
  doc.body.appendChild(form);
  form.submit();
  return form;
}

/** Lo que se le dice a la persona según lo que conteste el Worker. */
export function mensajeError(status: number, error: unknown, t: TextosPago): string {
  if (status === 429) return t.eLimite;
  if (error === 'datos') return t.eDatos;
  if (error === 'propuesta') return t.ePropuesta;
  if (error === 'apagado') return t.eApagado;
  return t.eRed;
}

type Resultado = { ok: true; url: string; campos: Record<string, string> } | { mensaje: string };

/** Pide al Worker la operación firmada. */
export async function pideOperacion(ruta: string, cuerpo: Record<string, unknown>, t: TextosPago, pide: Pide = fetch): Promise<Resultado> {
  try {
    const r = await pide(ruta, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
    const d = (await r.json().catch(() => null)) as { ok?: unknown; url?: unknown; campos?: unknown; error?: unknown } | null;
    if (r.ok && d?.ok === true && typeof d.url === 'string' && d.campos && typeof d.campos === 'object') {
      return { ok: true, url: d.url, campos: d.campos as Record<string, string> };
    }
    return { mensaje: mensajeError(r.status, d?.error, t) };
  } catch {
    return { mensaje: t.eRed };
  }
}

/** El importe que escribe la persona («1.234,56», «1234.5»…) en euros con dos decimales, o null. */
export function leeImporte(v: string): number | null {
  let s = v.replace(/[\s€]/g, '');
  if (/,\d{1,2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
  else s = s.replace(/,/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : null;
}

interface OpcionesFormulario {
  /** El país de la calculadora (decide si se pide el NRT o el número de IVA); null en un encargo (vale cualquiera). */
  pais: Pais | null;
  encargo: boolean;
}

function formulario(t: TextosPago, o: OpcionesFormulario): string {
  const campo = (nombre: string, etiqueta: string, tipo = 'text', extra = '') =>
    `<label class="conf-campo pago-campo">${esc(etiqueta)}<input name="${nombre}" type="${tipo}" required${extra}></label>`;
  const nif = o.pais === null ? t.nifEncargo : o.pais === 'AD' ? t.nrt : t.nifIva;
  const cuotas = o.encargo
    ? ''
    : `<label class="conf-campo pago-campo">${esc(t.cuotas)}<select name="cuotas">
        <option value="tarjeta">${esc(t.cuotaTarjeta)}</option>
        <option value="sepa">${esc(t.cuotaSepa)}</option>
        <option value="transferencia">${esc(t.cuotaTransferencia)}</option>
      </select></label>`;
  return `<form class="pago-form" novalidate>
      ${o.encargo ? '' : `<p class="pago-titulo"><strong>${esc(t.datos)}</strong></p>`}
      ${o.encargo ? campo('referencia', t.referencia, 'text', ' maxlength="30" autocomplete="off"') : ''}
      ${o.encargo ? campo('importe', t.importe, 'text', ' inputmode="decimal" autocomplete="off"') : ''}
      ${campo('empresa', t.empresa, 'text', ' maxlength="160" autocomplete="organization"')}
      ${campo('nif', nif, 'text', ' maxlength="40" autocomplete="off"')}
      ${campo('correo', t.correo, 'email', ' maxlength="200" autocomplete="email"')}
      ${cuotas}
      <label class="pago-check"><input name="condiciones" type="checkbox" required> ${esc(t.condiciones)}</label>
      <p class="pago-nota">${esc(t.seguro)}</p>
      <button type="submit" class="boton boton-oro">${esc(t.ir)}</button>
      ${o.encargo ? '' : `<button type="button" class="boton boton-contorno" data-p="cancela">${esc(t.cancelar)}</button>`}
      <p class="pago-estado" role="status" aria-live="polite"></p>
    </form>`;
}

const valorDe = (form: HTMLFormElement, nombre: string) =>
  (form.elements.namedItem(nombre) as HTMLInputElement | HTMLSelectElement | null)?.value ?? '';
const marcado = (form: HTMLFormElement) => (form.elements.namedItem('condiciones') as HTMLInputElement | null)?.checked === true;
const pagador = (form: HTMLFormElement) => ({ empresa: valorDe(form, 'empresa'), nif: valorDe(form, 'nif'), correo: valorDe(form, 'correo') });

/** Envía el formulario: pide la operación firmada y, si sale, va al banco; si no, lo dice tal cual. */
async function tramita(form: HTMLFormElement, ruta: string, cuerpo: Record<string, unknown> | null, t: TextosPago, pide: Pide, doc: Document) {
  const estado = form.querySelector<HTMLElement>('.pago-estado')!;
  const boton = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  if (!cuerpo || !marcado(form)) {
    estado.textContent = t.eDatos;
    return;
  }
  boton.disabled = true;
  estado.textContent = t.preparando;
  const r = await pideOperacion(ruta, cuerpo, t, pide);
  if ('mensaje' in r) {
    estado.textContent = r.mensaje;
    boton.disabled = false;
    return;
  }
  enviaAlBanco(r.url, r.campos, doc);
}

/**
 * El pago de la calculadora, dentro del resumen. Devuelve la función que llama el configurador cada vez que pinta, con
 * la selección de ese momento. Si el formulario está abierto, se conservan los datos escritos.
 */
export function montaPagoTarifa(zona: HTMLElement, t: TextosPago, idioma: Idioma, pide: Pide = fetch, doc: Document = document) {
  let abierto = false;
  let sel: Seleccion | null = null;

  function pinta() {
    if (!sel) return;
    const imp = importeTarifa(sel);
    if (!imp) {
      abierto = false;
      zona.innerHTML = `<p class="pago-nota">${esc(t.noPagable)}</p>`;
      return;
    }
    const importe = euros(imp.centimos / 100, idioma);
    const nota = `<p class="pago-nota pago-importe">${esc(rellena(imp.meses === 12 ? t.primeroAnual : t.primeroMensual, { importe }))}
      ${esc(imp.igi ? t.conIgi : t.sinImpuesto)} ${esc(t.implantacion)}</p>`;
    if (!abierto) {
      zona.innerHTML = `<button type="button" class="boton boton-oro" data-p="abre">${esc(rellena(t.boton, { importe }))}</button>${nota}`;
      return;
    }
    const previo = zona.querySelector<HTMLFormElement>('form');
    const guardado = previo ? [...previo.elements].map((e) => [(e as HTMLInputElement).name, (e as HTMLInputElement).value] as const) : [];
    const condiciones = previo ? marcado(previo) : false;
    zona.innerHTML = nota + formulario(t, { pais: sel.pais, encargo: false });
    const form = zona.querySelector<HTMLFormElement>('form')!;
    for (const [nombre, valor] of guardado) {
      const el = form.elements.namedItem(nombre) as HTMLInputElement | null;
      if (nombre && el && el.type !== 'checkbox' && 'value' in el) el.value = valor;
    }
    (form.elements.namedItem('condiciones') as HTMLInputElement).checked = condiciones;
  }

  zona.addEventListener('click', (ev) => {
    const p = (ev.target as HTMLElement).closest<HTMLElement>('[data-p]')?.dataset.p;
    if (p === 'abre' || p === 'cancela') {
      abierto = p === 'abre';
      pinta();
      if (abierto) zona.querySelector<HTMLInputElement>('input[name="empresa"]')?.focus();
    }
  });
  zona.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const form = ev.target as HTMLFormElement;
    if (!sel) return;
    void tramita(form, '/api/pago/tarifa', {
      seleccion: sel, pagador: pagador(form), cuotas: valorDe(form, 'cuotas'), condiciones: marcado(form), idioma,
    }, t, pide, doc);
  });

  return (nueva: Seleccion) => {
    sel = nueva;
    pinta();
  };
}

/** «Paga un encargo»: la referencia y el importe del presupuesto (impuestos incluidos). */
export function montaPagoEncargo(seccion: HTMLElement, t: TextosPago, idioma: Idioma, pide: Pide = fetch, doc: Document = document): void {
  const zona = seccion.querySelector<HTMLElement>('.pago-encargo') ?? seccion;
  zona.innerHTML = formulario(t, { pais: null, encargo: true });
  seccion.hidden = false;
  zona.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const form = ev.target as HTMLFormElement;
    const importe = leeImporte(valorDe(form, 'importe'));
    const referencia = valorDe(form, 'referencia').trim().toUpperCase();
    void tramita(form, '/api/pago/encargo', importe === null || !referencia ? null : {
      referencia, importe, pagador: pagador(form), condiciones: marcado(form), idioma,
    }, t, pide, doc);
  });
}

/** Al volver del banco (?pago=ok|ko): el aviso arriba de la sección de pago. */
export function avisoVuelta(caja: HTMLElement, params: URLSearchParams, t: TextosPago): void {
  const r = params.get('pago');
  if (r !== 'ok' && r !== 'ko') return;
  caja.textContent = r === 'ok' ? t.ok : t.ko;
  caja.classList.add(r === 'ok' ? 'pago-ok' : 'pago-ko');
  caja.hidden = false;
}
