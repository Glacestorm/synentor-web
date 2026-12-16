// Las condiciones del contrato según el país del cliente (estudio de jurisdicciones, 16/12/2026; MUESTRA sin publicar hasta
// el sí de gerencia). Todo es venta entre empresas (B2B) con ley andorrana: fuera de Andorra, solo a empresas con número de
// IVA y sin impuesto. Los precios NO están aquí: el ajuste por país vive en `TARIFA.ajustePais` (tarifa.ts, origen único).
// Estudio con fuentes: /mnt/project-files/precios/jurisdicciones/ (fuera del repositorio).
import { TARIFA } from './tarifa';
import type { Pais } from './disponibilidad';

/** Cómo se trata el impuesto indirecto en la factura. */
export type Impuesto =
  /** Andorra: IGI general del 4,5 % (Llei 11/2012, art. 57). */
  | 'igi'
  /** UE: sin IVA, inversión del sujeto pasivo (Directiva 2006/112/CE, arts. 44 y 196); NIF-IVA válido en VIES. */
  | 'inversion-ue'
  /** Suiza: sin IVA suizo; lo declara el cliente como impuesto sobre las adquisiciones (LIVA suiza, arts. 8, 10 y 45). */
  | 'adquisicion-ch'
  /** Fuera de la UE y de Suiza: no se vende por la web; impuesto y condiciones, en la propuesta. */
  | 'propuesta';

/** La referencia que pone el techo a la revisión del precio en la renovación (siempre con el tope de la tarifa). */
export type Indice = 'ipc-ad' | 'ipca' | 'syntec' | 'ipc-de' | 'ipc-ch';

export interface CondicionesPais {
  /** Con pago anual: compromiso en meses (luego, renovación por años). */
  permanenciaMeses: number;
  /**
   * `tacita`: se renueva sola si nadie avisa. `firma-especifica`: la renovación automática solo vale si el cliente la firma
   * aparte (Italia: art. 1341, párrafo 2, del Codice civile; Cassazione, ord. 20945 de 20/06/2026: una casilla no basta).
   */
  renovacion: 'tacita' | 'firma-especifica';
  /** Días de aviso antes de la renovación para no renovar. */
  avisoBajaDias: number;
  /** Días con los que se avisa de una revisión de precio: siempre más que `avisoBajaDias`, para poder irse sin coste. */
  avisoRevisionDias: number;
  /** Con pago mensual: sin permanencia, baja con estos días de aviso. */
  bajaMensualDias: number;
  indice: Indice;
  impuesto: Impuesto;
  /**
   * Con la modalidad B (alojado por Synentor), el Reglamento de Datos de la UE (2023/2854, arts. 23, 25 y 29) deja cambiar de
   * proveedor con 2 meses de aviso como mucho; lo ya pagado del año puede no devolverse si se dijo antes de contratar.
   */
  cambioProveedorMeses: number | null;
  /** Se puede contratar y pagar en la web (si lo demás de la selección lo permite). */
  ventaWeb: boolean;
}

const COMUN = { permanenciaMeses: 12, avisoBajaDias: 60, avisoRevisionDias: 90, bajaMensualDias: 30 } as const;

const UE = { ...COMUN, renovacion: 'tacita', indice: 'ipca', impuesto: 'inversion-ue', cambioProveedorMeses: 2, ventaWeb: true } as const;

export const CONDICIONES: Record<Pais, CondicionesPais> = {
  AD: { ...COMUN, renovacion: 'tacita', indice: 'ipc-ad', impuesto: 'igi', cambioProveedorMeses: null, ventaWeb: true },
  ES: { ...UE },
  PT: { ...UE },
  // Francia: nada de indexación automática sobre el nivel general de precios (Code monétaire et financier, L112-2); el techo
  // es el índice Syntec, el de los servicios informáticos.
  FR: { ...UE, indice: 'syntec' },
  IT: { ...UE, renovacion: 'firma-especifica' },
  DE: { ...UE, indice: 'ipc-de' },
  BE: { ...UE },
  LU: { ...UE },
  CH: { ...COMUN, renovacion: 'tacita', indice: 'ipc-ch', impuesto: 'adquisicion-ch', cambioProveedorMeses: null, ventaWeb: true },
  UE: { ...UE },
  OTRO: { ...COMUN, renovacion: 'tacita', indice: 'ipca', impuesto: 'propuesta', cambioProveedorMeses: null, ventaWeb: false },
};

export function condicionesDe(pais: Pais): CondicionesPais {
  return CONDICIONES[pais];
}

/** El techo de la revisión anual (el mismo en todos los países): el tope de la tarifa (AP3). */
export const topeRevision = (): number => TARIFA.actualizacionAnual.tope;

/** El ajuste del precio por país (0 = ninguno), en tanto por uno, sobre la cuota antes del recargo mensual. */
export function ajusteDe(pais: Pais): number {
  return (TARIFA.ajustePais as Partial<Record<Pais, number>>)[pais] ?? 0;
}
