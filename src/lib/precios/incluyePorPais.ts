// Cómo se aplican los cambios por país a «Qué incluye» (los textos, en src/i18n/incluyePais.ts). Sin datos: lo usa el
// navegador con los textos de su idioma.
import type { ClaveIncluye } from '../../i18n/incluye';
import type { Pais } from './disponibilidad';

export type Zona = 'ES' | 'OTROS';
export type CambiosIncluye = Partial<Record<ClaveIncluye, Record<number, string>>>;

/** Andorra, sin cambios; España, los suyos; el resto de países, los de «a medida». */
export function zonaDe(pais: Pais): Zona | null {
  return pais === 'AD' ? null : pais === 'ES' ? 'ES' : 'OTROS';
}

export function aplicaCambiosPais(
  base: readonly string[],
  cambios: Record<Zona, CambiosIncluye>,
  pais: Pais,
  clave: ClaveIncluye,
): readonly string[] {
  const zona = zonaDe(pais);
  const c = zona ? cambios[zona][clave] : undefined;
  return c ? base.map((p, i) => c[i] ?? p) : base;
}
