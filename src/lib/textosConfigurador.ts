// Los textos que necesita el configurador en el navegador: solo los de su idioma (se pasan en un atributo data-*).
import { textos } from '../i18n/t';
import type { Idioma } from '../i18n/idiomas';
import { MODULOS, type ModuloId } from './precios/tarifa';
import { INCLUYE } from '../i18n/incluye';
import { CONDICIONES_PAIS } from '../i18n/condicionesPais';
import { CAMBIOS_PAIS } from '../i18n/incluyePais';

export function textosConfigurador(idioma: Idioma) {
  const tx = textos(idioma);
  const modulos = Object.fromEntries(MODULOS.map((m) => [m, tx.servicios.modulos[m].nombre])) as Record<ModuloId, string>;
  return { conf: tx.precios.configurador, pago: tx.precios.pago, modulos, base: tx.servicios.modulos.base.nombre, muv: tx.servicios.muv.titulo, incluye: INCLUYE[idioma], condiciones: CONDICIONES_PAIS[idioma], incluyePais: CAMBIOS_PAIS[idioma] };
}

export type TextosConfigurador = ReturnType<typeof textosConfigurador>;
