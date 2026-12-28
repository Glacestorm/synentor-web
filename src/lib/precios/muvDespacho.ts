// Aparte de filasTarifa.ts para que el configurador no se lleve al navegador los textos de los siete idiomas.
import type { Idioma } from '../../i18n/idiomas';
import { euros } from '../formato';
import { TARIFA } from './tarifa';

/** Los valores de la cuota cerrada de MUV para despachos pequeños (gerencia, 22/12/2026), para los textos. */
export function valoresMuvDespacho(idioma: Idioma): Record<string, string | number> {
  const d = TARIFA.muv.despachos;
  const [c1, c2] = d.cuotas;
  return {
    min: d.minimo,
    hasta1: c1.hasta,
    precio1: euros(c1.precio, idioma),
    horas1: c1.soporteHoras,
    desde2: c1.hasta + 1,
    max: c2.hasta,
    precio2: euros(c2.precio, idioma),
    horas2: c2.soporteHoras,
    plazas: d.plazas,
  };
}
