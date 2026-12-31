// La nota del examen y lo que conviene arreglar primero. La cuenta la explica la página («Cómo se calcula la nota»): si cambia
// aquí, cambia allí (src/i18n/examen/pagina.ts).
import type { Medida, Punto } from './reglas';

/** De lo que más urge a lo que menos: el orden en que se enseñan. */
export const PUNTOS: readonly Punto[] = ['claves', 'https', 'certificado', 'cookies', 'mixto', 'dmarc', 'spf', 'hsts', 'csp', 'marcos', 'tipos', 'referente', 'dkim', 'version'];
export const GRAVES: readonly Punto[] = ['claves', 'https', 'certificado'];
export const PESOS: Readonly<Record<Punto, number>> = {
  claves: 6, https: 6, certificado: 6, cookies: 4, mixto: 4, dmarc: 4, spf: 4, hsts: 2, csp: 2, marcos: 2, dkim: 2, tipos: 1, referente: 1, version: 1,
};
const VALE = { cumple: 1, parcial: 0.5, falta: 0 } as const;
/** Con un fallo grave, la nota no pasa de aquí. */
export const TOPE_GRAVE = 4;
/** Por debajo de esta parte del peso mirada, no hay nota: sería inventarla. */
export const MINIMO_MIRADO = 0.6;

export type Medidas = Record<Punto, Medida>;

export const esGrave = (p: Punto, m: Medida) => m.e === 'falta' && GRAVES.includes(p);

/** De 0 a 10 con un decimal; null si se ha podido mirar demasiado poco. Lo que no se ha mirado no suma ni resta. */
export function notaDe(puntos: Medidas): number | null {
  let total = 0;
  let mirado = 0;
  let suma = 0;
  for (const p of PUNTOS) {
    total += PESOS[p];
    const e = puntos[p].e;
    if (e === 'sin_datos') continue;
    mirado += PESOS[p];
    suma += PESOS[p] * VALE[e];
  }
  const grave = PUNTOS.some((p) => esGrave(p, puntos[p]));
  if (!mirado || (mirado / total < MINIMO_MIRADO && !grave)) return null;
  // Hacia abajo: un 10 es solo si está todo bien.
  const nota = Math.floor((suma / mirado) * 100 + 1e-9) / 10;
  return grave ? Math.min(nota, TOPE_GRAVE) : nota;
}

/** Lo que conviene arreglar: lo grave primero y después por el orden de PUNTOS. */
export function porArreglar(puntos: Medidas): Punto[] {
  const faltan = PUNTOS.filter((p) => puntos[p].e === 'falta' || puntos[p].e === 'parcial');
  return [...faltan.filter((p) => esGrave(p, puntos[p])), ...faltan.filter((p) => !esGrave(p, puntos[p]))];
}
