// Qué está disponible en cada país (diseño aprobado, §7.0). Lo que no está disponible se puede presupuestar igual,
// pero la web lo dice y pide una propuesta.
import type { ModuloId } from './tarifa';

/** UE = otro país de la Unión; OTRO = fuera de la UE y de Suiza (estudio de jurisdicciones, 16/12/2026). */
export type Pais = 'AD' | 'ES' | 'PT' | 'FR' | 'IT' | 'DE' | 'BE' | 'LU' | 'CH' | 'UE' | 'OTRO';
export type Estado = 'disponible' | 'inminente' | 'a_medida';
export type Producto = ModuloId | 'base' | 'muv';

export const PAISES: readonly Pais[] = ['AD', 'ES', 'PT', 'FR', 'IT', 'DE', 'BE', 'LU', 'CH', 'UE', 'OTRO'];

/** Los Estados de la UE (códigos ISO) que no tienen entrada propia en el selector: van como «UE». */
export const OTROS_UE: readonly string[] = [
  'AT', 'BG', 'CY', 'CZ', 'DK', 'EE', 'FI', 'GR', 'HR', 'HU', 'IE', 'LT', 'LV', 'MT', 'NL', 'PL', 'RO', 'SE', 'SI', 'SK',
];

const ESPANA: Record<Producto, Estado> = {
  // La Base lleva la contabilidad con el plan del país: en España, el PGC de pymes (AM19, ERP 5.10.0, desplegada).
  base: 'disponible',
  compras: 'inminente',
  // Gerencia (AE6, 14/12/2026): hasta tener VeriFactu y la factura electrónica, las ventas en España están en desarrollo
  // inminente (en Andorra, disponibles).
  ventas_crm: 'inminente',
  rrhh: 'inminente',
  // Borradores de los modelos de la AEAT y calendario fiscal (FI3 y FI5, ERP 5.9.0, desplegada). Borradores, no presentación.
  fiscal: 'disponible',
  juridico: 'a_medida',
  pbc: 'a_medida',
  productos: 'disponible',
  // El control de costes vive dentro de Compras: el mismo estado que ella.
  costes: 'inminente',
  tpv: 'disponible',
  muv: 'disponible',
  electrica: 'disponible',
};

const OTROS: Record<Producto, Estado> = {
  base: 'a_medida',
  compras: 'a_medida',
  ventas_crm: 'disponible',
  rrhh: 'a_medida',
  fiscal: 'a_medida',
  juridico: 'a_medida',
  pbc: 'a_medida',
  productos: 'disponible',
  costes: 'a_medida',
  tpv: 'a_medida',
  muv: 'disponible',
  // C. Eléctrica trabaja con el mercado eléctrico español (CUPS, peajes, OMIE): fuera de España, a medida.
  electrica: 'a_medida',
};

export function estadoModulo(pais: Pais, producto: Producto): Estado {
  // En Andorra todo está disponible salvo C. Eléctrica, que es del mercado español.
  if (pais === 'AD') return producto === 'electrica' ? 'a_medida' : 'disponible';
  if (pais === 'ES') return ESPANA[producto];
  return OTROS[producto];
}
