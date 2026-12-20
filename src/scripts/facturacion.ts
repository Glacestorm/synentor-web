// Página de Synentor Facturación: vuelve a pintar las cifras de la tarifa con los precios del Panel del programa, que da
// el Worker (/api/facturacion/precios, worker/tarifaFacturacion.ts). Si no contesta o contesta mal, la página se queda
// como se construyó: nunca se borra una cifra. También quita o pone la etiqueta «En preparación» de cada módulo.
import { cifras, MODULOS_FACT, type RespuestaPrecios } from '../lib/precios/facturacion';
import { euros } from '../lib/formato';
import type { Idioma } from '../i18n/idiomas';

export function pintaPrecios(raiz: Pick<HTMLElement, "querySelectorAll">, idioma: Idioma, r: RespuestaPrecios): void {
  const c = cifras(r.precios);
  for (const el of raiz.querySelectorAll<HTMLElement>('[data-fact]')) {
    const nombre = el.dataset.fact ?? '';
    const v = c[nombre];
    if (typeof v !== 'number' || !Number.isFinite(v)) continue;
    el.textContent = nombre.startsWith('n.') ? String(v) : euros(v, idioma);
  }
  for (const m of MODULOS_FACT) {
    const prep = r.precios.preparacion[m];
    if (typeof prep !== 'boolean') continue;
    for (const el of raiz.querySelectorAll<HTMLElement>(`[data-fact-preparacion="${m}"]`)) el.hidden = !prep;
  }
}

export async function arrancaFacturacion(doc: Document, pide: typeof fetch = fetch): Promise<boolean> {
  const raiz = doc.getElementById('tarifa');
  const idioma = raiz?.dataset.idioma as Idioma | undefined;
  if (!raiz || !idioma) return false;
  try {
    const r = await pide('/api/facturacion/precios', { headers: { Accept: 'application/json' } });
    if (!r.ok) return false;
    const d = (await r.json()) as RespuestaPrecios;
    if (d?.formato !== 'precios-facturacion/1' || !d.precios) return false;
    pintaPrecios(raiz, idioma, d);
    return true;
  } catch {
    return false;
  }
}
