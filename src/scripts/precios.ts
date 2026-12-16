// Lo que arranca en la página de Precios: el configurador (con el país que dice el Worker; si no contesta, «otro país»,
// nunca se adivina) y, si el TPV virtual está encendido, el pago con tarjeta (src/scripts/pago.ts). El aviso de vuelta
// del banco (?pago=ok|ko) se enseña siempre que venga.
import { montaConfigurador } from './configurador';
import { avisoVuelta, montaPagoEncargo, montaPagoTarifa, pagoActivo, type TextosPago } from './pago';
import type { Idioma } from '../i18n/idiomas';
import type { Pais } from '../lib/precios/calcula';

async function paisDelWorker(pide: typeof fetch): Promise<Pais> {
  try {
    const r = await pide('/api/pais');
    const d = (r.ok ? await r.json() : null) as { pais?: Pais } | null;
    return d?.pais ?? 'OTRO';
  } catch {
    return 'OTRO';
  }
}

export async function arrancaPrecios(doc: Document, params: URLSearchParams, pide: typeof fetch = fetch): Promise<void> {
  const raiz = doc.getElementById('configurador');
  const seccion = doc.getElementById('pago');
  const t = seccion ? (JSON.parse(seccion.dataset.textosPago ?? '{}') as TextosPago) : null;
  const vuelta = seccion?.querySelector<HTMLElement>('.pago-vuelta');
  if (t && vuelta) avisoVuelta(vuelta, params, t);

  const [pais, activo] = await Promise.all([paisDelWorker(pide), pagoActivo(pide)]);
  if (raiz) {
    const idioma = raiz.dataset.idioma as Idioma;
    let alPintar: ((sel: Parameters<ReturnType<typeof montaPagoTarifa>>[0], zona: HTMLElement) => void) | undefined;
    if (activo && t) {
      let actualiza: ReturnType<typeof montaPagoTarifa> | null = null;
      alPintar = (sel, zona) => {
        actualiza ??= montaPagoTarifa(zona, t, idioma, pide, doc);
        actualiza(sel);
      };
    }
    montaConfigurador(raiz, idioma, pais, alPintar);
  }
  const zonaEncargo = seccion?.querySelector<HTMLElement>('.pago-seccion');
  if (activo && t && seccion && zonaEncargo) montaPagoEncargo(zonaEncargo, t, seccion.dataset.idioma as Idioma, pide, doc);
}
