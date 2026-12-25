// Precios de Synentor Facturación. Dos orígenes, por este orden (gerencia, 20/12/2026: «si modifico precios en mi panel,
// automáticamente se modifiquen en la web»):
//   1. La tarifa pública del programa (GET https://facturacio.synentor.com/api/tarifa-publica, formato tarifa/1): la que
//      Synentor cambia desde su Panel. La lee el Worker (worker/tarifaFacturacion.ts) y la pasa al navegador ya validada.
//   2. TARIFA.facturacion (src/lib/precios/tarifa.ts): la que se construye con la página. Es la que se ve si el programa
//      no responde y nunca hubo una buena, así que la página nunca sale sin precios.
// Sin dependencias de los textos: lo usan el Worker, la construcción y el navegador.
import { TARIFA } from './tarifa';

type DefFact = typeof TARIFA.facturacion;
export type PlanFact = keyof DefFact['planes'];
export type ModuloFact = keyof DefFact['modulos'];
export type PackFact = keyof DefFact['packs'];
export type GrupoFact = DefFact['modulos'][ModuloFact]['grupo'];

export const PLANES_FACT = Object.keys(TARIFA.facturacion.planes) as PlanFact[];
export const MODULOS_FACT = Object.keys(TARIFA.facturacion.modulos) as ModuloFact[];
export const PACKS_FACT = Object.keys(TARIFA.facturacion.packs) as PackFact[];
export const GRUPOS_FACT: readonly GrupoFact[] = ['gestion', 'ia', 'todo'];

/** Los precios que enseña la página (€/mes sin IGI) y qué módulos están aún en preparación. */
export interface PreciosFact {
  planes: Record<PlanFact, number>;
  packs: Record<PackFact, number>;
  modulos: Record<ModuloFact, number>;
  preparacion: Record<ModuloFact, boolean>;
  usuarioAdicional: number;
  modoArchivo: number;
  pausaTemporada: number;
  tpvCajaExtra: number;
  mesesAnual: number;
}

/** Los de la construcción (TARIFA.facturacion). */
export function preciosBase(): PreciosFact {
  const f = TARIFA.facturacion;
  const mod = f.modulos as Record<ModuloFact, { cuota: number; preparacion?: boolean }>;
  return {
    planes: Object.fromEntries(PLANES_FACT.map((p) => [p, f.planes[p].cuota])) as Record<PlanFact, number>,
    packs: { ...f.packs },
    modulos: Object.fromEntries(MODULOS_FACT.map((m) => [m, mod[m].cuota])) as Record<ModuloFact, number>,
    preparacion: Object.fromEntries(MODULOS_FACT.map((m) => [m, mod[m].preparacion === true])) as Record<ModuloFact, boolean>,
    usuarioAdicional: f.usuarioAdicional,
    modoArchivo: f.modoArchivo,
    pausaTemporada: f.pausaTemporada,
    tpvCajaExtra: f.tpvCajaExtra,
    mesesAnual: f.mesesAnual,
  };
}

/** Las claves de la tabla `public.tarifa` del programa que conoce la web. Una clave que no esté aquí se ignora. */
export const CLAVES_PROGRAMA = {
  autonomo: ['planes', 'autonomo'],
  pyme: ['planes', 'pyme'],
  empresa: ['planes', 'empresa'],
  usuario_extra: ['usuarioAdicional'],
  modo_archivo: ['modoArchivo'],
  pausa_temporada: ['pausaTemporada'],
  tpv_caja_extra: ['tpvCajaExtra'],
  pack_gestion: ['packs', 'gestion'],
  pack_ia: ['packs', 'ia'],
  pack_todo: ['packs', 'todo'],
  inventario: ['modulos', 'inventario'],
  contabilidad: ['modulos', 'contabilidad'],
  corregir_facturas: ['modulos', 'corregir'],
  recobro_automatico: ['modulos', 'recobro'],
  anomalias: ['modulos', 'anomalias'],
  factura_electronica: ['modulos', 'facturaElectronica'],
  informes_avanzados: ['modulos', 'informesAvanzados'],
  recuperar_clientes: ['modulos', 'recuperarClientes'],
  archivo: ['modulos', 'archivoDocumentos'],
  asistente_ia: ['modulos', 'asistente'],
  agente_datos: ['modulos', 'agenteDatos'],
  agente_normativo: ['modulos', 'agenteNormativo'],
  coordinador_ia: ['modulos', 'coordinador'],
  voz: ['modulos', 'voz'],
  facturar_por_voz: ['modulos', 'facturarPorVoz'],
  escaner_ia: ['modulos', 'escaner'],
  resumen_diario_voz: ['modulos', 'resumenDiario'],
  analisis_ia_clientes: ['modulos', 'analisisClientes'],
  // La clave del programa es `campanas` (0068); con `campanas_marketing` el precio del Panel no llegaba a la web.
  campanas: ['modulos', 'campanas'],
  ventas_online: ['modulos', 'ventasEnLinea'],
  proyectos: ['modulos', 'proyectos'],
  tpv: ['modulos', 'tpv'],
} as const satisfies Record<string, readonly string[]>;

/** Un precio creíble: un número de 0 a 100.000 con dos decimales como mucho (la misma regla que el programa). */
const esPrecio = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100000;

/** Lo que el Worker pasa al navegador: los precios ya validados y de cuándo son. */
export interface RespuestaPrecios {
  formato: 'precios-facturacion/1';
  actualizada: string | null;
  precios: PreciosFact;
}

/**
 * Mezcla la tarifa pública del programa (formato tarifa/1) sobre `base`. Devuelve `null` si la respuesta no es una
 * tarifa válida (formato distinto, sin conceptos, con impuestos, en otra moneda o sin ningún plan): entonces vale la
 * última buena. Cada concepto con un precio raro se salta y se queda el de `base`.
 */
export function mezclaTarifaPublica(base: PreciosFact, json: unknown): { actualizada: string | null; precios: PreciosFact } | null {
  if (!json || typeof json !== 'object') return null;
  const t = json as { formato?: unknown; conceptos?: unknown; impuestos?: unknown; moneda?: unknown; mesesAnual?: unknown; actualizada?: unknown };
  if (t.formato !== 'tarifa/1' || !Array.isArray(t.conceptos) || t.impuestos !== false || t.moneda !== 'EUR') return null;
  const p: PreciosFact = structuredClone(base);
  let planes = 0;
  for (const c of t.conceptos as unknown[]) {
    if (!c || typeof c !== 'object') continue;
    const { clave, precio_mensual, disponible, tipo } = c as { clave?: unknown; precio_mensual?: unknown; disponible?: unknown; tipo?: unknown };
    if (typeof clave !== 'string' || !(clave in CLAVES_PROGRAMA) || !esPrecio(precio_mensual)) continue;
    const ruta = CLAVES_PROGRAMA[clave as keyof typeof CLAVES_PROGRAMA] as readonly string[];
    const precio = Math.round(precio_mensual * 100) / 100;
    if (ruta.length === 1) (p as unknown as Record<string, number>)[ruta[0]] = precio;
    else (p as unknown as Record<string, Record<string, number>>)[ruta[0]][ruta[1]] = precio;
    if (ruta[0] === 'planes' && tipo === 'plan') planes++;
    if (ruta[0] === 'modulos' && typeof disponible === 'boolean') p.preparacion[ruta[1] as ModuloFact] = !disponible;
  }
  if (planes === 0) return null;
  if (typeof t.mesesAnual === 'number' && Number.isInteger(t.mesesAnual) && t.mesesAnual >= 1 && t.mesesAnual <= 12) p.mesesAnual = t.mesesAnual;
  const actualizada = typeof t.actualizada === 'string' && !Number.isNaN(Date.parse(t.actualizada)) ? t.actualizada : null;
  return { actualizada, precios: p };
}

/** Los módulos de cada pack: Gestión = el grupo «gestion»; IA privada = «ia»; Todo incluido = todos. */
export function modulosDelPack(pack: PackFact): ModuloFact[] {
  const mod = TARIFA.facturacion.modulos as Record<ModuloFact, { grupo: GrupoFact }>;
  return pack === 'todo' ? [...MODULOS_FACT] : MODULOS_FACT.filter((m) => mod[m].grupo === pack);
}

export const grupoDe = (m: ModuloFact): GrupoFact => (TARIFA.facturacion.modulos as Record<ModuloFact, { grupo: GrupoFact }>)[m].grupo;

/** Lo que costarían por separado los módulos de un pack. */
export function sumaPack(p: PreciosFact, pack: PackFact): number {
  return Math.round(modulosDelPack(pack).reduce((s, m) => s + p.modulos[m], 0) * 100) / 100;
}

/** El precio de un año con pago anual. */
export const anual = (p: PreciosFact, mensual: number): number => Math.round(mensual * p.mesesAnual * 100) / 100;

/**
 * Cada cifra que la página pinta, por su nombre (el atributo data-fact de la página): el navegador la vuelve a pintar con
 * los precios del Panel. Los nombres son estables: los usan la página y src/scripts/facturacion.ts. Los que empiezan
 * por «n.» son números sin más (meses); el resto, euros.
 */
export function cifras(p: PreciosFact): Record<string, number> {
  const c: Record<string, number> = {
    usuarioAdicional: p.usuarioAdicional,
    modoArchivo: p.modoArchivo,
    pausaTemporada: p.pausaTemporada,
    tpvCajaExtra: p.tpvCajaExtra,
    'n.mesesAnual': p.mesesAnual,
    'n.mesesGratis': 12 - p.mesesAnual,
  };
  for (const k of PLANES_FACT) {
    c[`plan.${k}`] = p.planes[k];
    c[`plan.${k}.anual`] = anual(p, p.planes[k]);
  }
  for (const k of PACKS_FACT) {
    c[`pack.${k}`] = p.packs[k];
    c[`pack.${k}.anual`] = anual(p, p.packs[k]);
    c[`pack.${k}.suma`] = sumaPack(p, k);
  }
  for (const k of MODULOS_FACT) c[`modulo.${k}`] = p.modulos[k];
  return c;
}
