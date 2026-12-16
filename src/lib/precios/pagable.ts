// Qué parte de lo elegido en la calculadora se puede pagar con tarjeta en la web (16/12/2026). Lo usan la página (para
// enseñar el importe) y el Worker (que lo vuelve a calcular y es el que manda: nunca se toma el importe del navegador).
// Solo la cuota: la implantación es «desde» y va con el presupuesto; lo que pide propuesta o una adaptación, tampoco.
import { calcula, type Seleccion } from './calcula';

/** Los avisos de `calcula` con los que SÍ se puede pagar: los demás piden propuesta o una adaptación. */
const AVISOS_PAGABLES: ReadonlySet<string> = new Set(['impuestos-no-incluidos', 'cashdro-una-empresa']);

/** Lo que se cobra por la tarifa, en céntimos: la cuota anual (12 meses) o la del primer mes. null = no se paga aquí. */
export function importeTarifa(sel: Seleccion): { centimos: number; meses: number; igi: boolean } | null {
  const p = calcula(sel);
  if (p.requierePropuesta || p.avisos.some((a) => !AVISOS_PAGABLES.has(a)) || p.cuotaMensual <= 0) return null;
  const meses = sel.pago === 'anual' ? 12 : 1;
  return { centimos: Math.round(p.totalMensual * 100) * meses, meses, igi: p.igi !== null };
}
