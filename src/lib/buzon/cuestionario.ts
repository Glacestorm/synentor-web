// El cuestionario del KYC a distancia, sin pantalla: su forma, cuándo un campo es obligatorio (la misma regla que
// pbc_condicion del ERP) y qué ficheros valen.
export type Texto = { ca: string; es: string };
export type Condicion = boolean | { campo: string; es: unknown } | { alguna: Condicion[] };
export interface Campo { id: string; etiqueta: Texto; tipo: string; opciones?: { codigo: string; etiqueta: Texto }[]; obligatorio?: Condicion }
export interface Seccion { id: string; titulo: Texto; ayuda?: Texto; repetible?: { min: number; max: number }; campos: Campo[] }
export interface Cuestionario { secciones: Seccion[] }
export type Fila = Record<string, unknown>;
export type Respuestas = Record<string, Fila | Fila[]>;

/** ¿Se cumple? Una condición sobre otro campo de la misma sección de filas mira la misma fila; sobre otra sección, cualquiera. */
export function cumple(c: Condicion | undefined, r: Respuestas, seccion: string, fila: number | null): boolean {
  if (typeof c === 'boolean') return c;
  if (!c) return false;
  if ('alguna' in c) return c.alguna.some((x) => cumple(x, r, seccion, fila));
  const [s = '', k = ''] = c.campo.split('.');
  const dato = r[s];
  if (!Array.isArray(dato)) return dato?.[k] === c.es;
  return s === seccion && fila !== null ? dato[fila]?.[k] === c.es : dato.some((f) => f[k] === c.es);
}

/** Por los primeros bytes, como al recogerlo: así un fichero que no vale se dice aquí y no se pierde después. */
export function ficheroVale(d: Uint8Array): boolean {
  const empieza = (...x: number[]) => x.every((n, i) => d[i] === n);
  return empieza(0x25, 0x50, 0x44, 0x46, 0x2d) || empieza(0xff, 0xd8, 0xff) || empieza(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);
}

/** Los países, por su código ISO 3166-1; el nombre lo pone el navegador en el idioma de la página. */
export const PAISES = (
  'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO ' +
  'CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR ' +
  'HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN ' +
  'MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD ' +
  'SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK ' +
  'YE YT ZA ZM ZW'
).split(' ');
