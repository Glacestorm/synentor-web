// Lo que la página de la calculadora trae puesto al construirse: el sueldo de ejemplo, la tabla y la fecha de las fuentes.
import type { Idioma } from '../i18n/idiomas';
import { etiquetaLocal } from './formato';
import { NOMINA_CONSULTADA } from './nominaAndorra';

export const EJEMPLO_MES = 2500;
export const EJEMPLOS_MES = [1800, 2000, 2500, 3000, 4000, 5000, 7000] as const;
export const fechaConsulta = (i: Idioma) =>
  new Intl.DateTimeFormat(etiquetaLocal(i), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(NOMINA_CONSULTADA));
