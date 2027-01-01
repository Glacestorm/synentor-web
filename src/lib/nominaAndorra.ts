// La cuenta de la calculadora de la nómina andorrana: CASS, IRPF y neto de un año entero trabajado para una empresa.
// Son las mismas reglas que usa Synentor. Fuentes, consultadas el 01/01/2027 (docs/CALCULADORA-NOMINA.md):
//  · CASS: cass.ad/cotitzacions-recarrecs-sancions (persona asalariada en general).
//  · IRPF: Llei 5/2014, arts. 13.2, 35.1, 43 y 46, y la guía del impuesto del Govern.
// Un cambio de ley se cambia aquí, con su prueba y la fecha de NOMINA_CONSULTADA.
export const NOMINA_CONSULTADA = '2027-01-01';
export const REGLAS_NOMINA = {
  cass: { trabajador: 0.065, empresa: 0.155 },
  irpf: { tipo: 0.1, gastos: 0.03, gastosMaximo: 2500, bonificacion: 0.5, bonificacionMaxima: 800, minimo: 24000, incapacidad: 30000, conyuge: 40000 },
} as const;

export const SITUACIONES = ['general', 'conyuge', 'incapacidad'] as const;
export type Situacion = (typeof SITUACIONES)[number];
export const BRUTO_MAXIMO = 1_000_000;

export interface Nomina {
  bruto: number;
  cass: number;
  irpf: number;
  neto: number;
  netoMes: number;
  cassEmpresa: number;
  coste: number;
}

const dos = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** La cuota anual del IRPF a partir de la base general (art. 46: la bonificación se calcula siempre sobre el mínimo general). */
export function cuotaIrpf(base: number, situacion: Situacion): number {
  const r = REGLAS_NOMINA.irpf;
  const minimo = situacion === 'general' ? r.minimo : r[situacion];
  const integra = r.tipo * Math.max(0, base - minimo);
  const bonificacion = Math.min(r.bonificacionMaxima, r.bonificacion * r.tipo * Math.max(0, base - r.minimo));
  return dos(Math.max(0, integra - bonificacion));
}

/** Lo que se queda una persona asalariada en un año, y lo que le cuesta a la empresa. */
export function calculaNomina(brutoAnual: number, situacion: Situacion): Nomina {
  const { cass: c, irpf: r } = REGLAS_NOMINA;
  const bruto = dos(brutoAnual);
  const cass = dos(bruto * c.trabajador);
  const irpf = cuotaIrpf(bruto - cass - Math.min(r.gastosMaximo, bruto * r.gastos), situacion);
  const neto = dos(bruto - cass - irpf);
  const cassEmpresa = dos(bruto * c.empresa);
  return { bruto, cass, irpf, neto, netoMes: dos(neto / 12), cassEmpresa, coste: dos(bruto + cassEmpresa) };
}

/** El importe tal como lo escribe una persona: «2.500», «2500,50», «2 500 €», «2,500.50». Null si no es un importe que valga. */
export function leeImporte(texto: string): number | null {
  const t = texto.replace(/[\s\u00a0\u202f'’€]/g, '');
  if (!/^\d[\d.,]*$/.test(t)) return null;
  const separadores = t.match(/[.,]/g) ?? [];
  let limpio: string;
  if (separadores.length === 0) limpio = t;
  else if (/^\d{1,3}([.,]\d{3})+$/.test(t) && new Set(separadores).size === 1) limpio = t.replace(/[.,]/g, ''); // solo miles
  else {
    const m = /^(\d+|\d{1,3}(?:\.\d{3})+|\d{1,3}(?:,\d{3})+)([.,])(\d{1,2})$/.exec(t);
    if (!m || m[1]!.includes(m[2]!)) return null;
    limpio = `${m[1]!.replace(/[.,]/g, '')}.${m[3]}`;
  }
  const n = Number(limpio);
  return n > 0 && n <= BRUTO_MAXIMO ? n : null;
}
