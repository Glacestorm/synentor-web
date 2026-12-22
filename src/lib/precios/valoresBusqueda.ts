// Las cifras de las páginas por búsqueda (src/i18n/busquedas.ts): todas de la tarifa, escritas en su idioma.
import type { Idioma } from '../../i18n/idiomas';
import { euros } from '../formato';
import { condicionesDe } from './condicionesPais';
import { TARIFA } from './tarifa';

export function valoresBusqueda(idioma: Idioma): Record<string, string | number> {
  const eur = (n: number) => euros(n, idioma);
  const m = TARIFA.modulos;
  const tramo = m.rrhh.porPersona[0];
  const andorra = condicionesDe('AD');
  return {
    base: eur(TARIFA.base.cuota),
    usuario: eur(TARIFA.usuarioAdicional),
    rrhh: eur(m.rrhh.cuota),
    persona: eur(tramo.precio),
    hasta: String(tramo.hasta),
    fiscal: eur(m.fiscal.cuota),
    compras: eur(m.compras.cuota),
    ventas: eur(m.ventas_crm.cuota),
    torkaiUna: eur(TARIFA.torkai.unaEspecialidad),
    torkaiDos: eur(TARIFA.torkai.dosEspecialidades),
    torkaiUsuarios: TARIFA.torkai.usuarios,
    max: TARIFA.gestorias.maxEmpresas,
    permanencia: andorra.permanenciaMeses,
    avisoBaja: andorra.avisoBajaDias,
  };
}
