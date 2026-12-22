// Registro único de las marcas «en desarrollo» de la web (Carlos, 16/12/2026: «que la web quite "en desenvolupament" en
// cuanto la opción esté implementada, vigilado y automático»). Diseño:
// /mnt/project-files/web-en-desarrollo/diseno-vigilante-en-desarrollo-2026-12-16.md del proyecto.
//
// Cada marca dice qué la quita: una CAPACIDAD del ERP (la declara el ERP en su manifiesto y el vigilante del NAS mira si
// está desplegada en la 3050) o algo MANUAL que solo puede confirmar gerencia (el alojamiento, MUV, que no tiene
// repositorio). La prueba pruebas/marcas-desarrollo.test.ts obliga a que toda línea en castellano que diga «en desarrollo» o «en breve»
// pertenezca a una marca de este registro (o sea una etiqueta genérica), y a que una marca ya `disponible` no deje ninguna
// línea. El castellano manda: los otros seis idiomas tienen las mismas claves y posiciones (pruebas/textos.test.ts e
// incluye.test.ts), así que una marca quitada en castellano se quita en todos.
//
// Sin dependencias: lo lee también scripts/marcas-desarrollo.ts, que escribe docs/marcas-en-desarrollo.json para el robot.

export type Condicion =
  /** Una capacidad del manifiesto del ERP (src/lib/novedades/capacidades.ts de obelixia), desplegada y «lista». */
  | { readonly tipo: 'erp'; readonly capacidad: string }
  /** Algo que el vigilante no puede medir: lo confirma gerencia (se recuerda cada semana). */
  | { readonly tipo: 'manual'; readonly que: string };

export interface Marca {
  readonly id: string;
  readonly titulo: string;
  readonly estado: 'en_desarrollo' | 'disponible';
  /** Lo que la quita: todas las condiciones a la vez. */
  readonly condiciones: readonly Condicion[];
  /** Dónde sale (para quien prepare el cambio): ficheros y claves, en castellano. */
  readonly donde: readonly string[];
  /** Las líneas en castellano de esta marca que dicen «en desarrollo» (fuentes del patrón: una por línea). */
  readonly lineas: readonly RegExp[];
  /** Los productos que esta marca deja «inminente» en España (src/lib/precios/disponibilidad.ts). */
  readonly espana?: readonly string[];
  /** Cuándo se quitó y por qué (solo si está disponible). */
  readonly quitada?: { readonly fecha: string; readonly motivo: string };
}

export const MARCAS: readonly Marca[] = [
  {
    id: 'es-base-pgc',
    titulo: 'España · Base: contabilidad con el PGC de pymes',
    estado: 'disponible',
    quitada: { fecha: '2026-12-16', motivo: 'PGC de pymes con «Completar el plan» por país (AM19, migraciones 20261224k y 20270115a) en la 5.10.0, desplegada en la 3050 el 15/12/2026.' },
    espana: ['base'],
    condiciones: [{ tipo: 'erp', capacidad: 'es.pgc-pymes' }],
    donde: ['src/lib/precios/disponibilidad.ts (ESPANA.base)', 'src/i18n/incluyePais.ts (ES.base 1)'],
    lineas: [/Plan General de Contabilidad de pymes español \(en desarrollo inminente\)/],
  },
  {
    id: 'es-fiscal-aeat',
    titulo: 'España · Fiscal: borradores 303/390, 111/115/200, 347/349 y calendario de la AEAT',
    estado: 'disponible',
    quitada: { fecha: '2026-12-16', motivo: 'Borradores de los modelos 303/390/111/115/200/347/349 (FI3, Modelos de la AEAT en Fiscal España) y calendario fiscal de la AEAT (FI5) en la 5.9.0; la 3050 tiene la 5.10.0. Borradores, no presentación.' },
    espana: ['fiscal'],
    condiciones: [
      { tipo: 'erp', capacidad: 'es.modelos-aeat-borradores' },
      { tipo: 'erp', capacidad: 'es.calendario-fiscal-aeat' },
    ],
    donde: ['src/lib/precios/disponibilidad.ts (ESPANA.fiscal)', 'src/i18n/incluyePais.ts (ES.fiscal 0-3)'],
    lineas: [
      /Borradores del IVA \(303 y 390\).*en desarrollo inminente/,
      /Retenciones \(111 y 115\).*en desarrollo inminente/,
      /347 y 349: en desarrollo inminente/,
      /Calendario fiscal de la AEAT.*en desarrollo inminente/,
    ],
  },
  {
    id: 'es-ventas-verifactu',
    titulo: 'España · Ventas: VeriFactu y factura electrónica',
    estado: 'en_desarrollo',
    espana: ['ventas_crm'],
    condiciones: [
      { tipo: 'erp', capacidad: 'es.verifactu-produccion' },
      { tipo: 'erp', capacidad: 'es.factura-electronica' },
    ],
    donde: ['src/lib/precios/disponibilidad.ts (ESPANA.ventas_crm)', 'src/i18n/incluyePais.ts (ES.ventas_crm 2)'],
    lineas: [/VeriFactu y factura electrónica: en desarrollo inminente/],
  },
  {
    id: 'es-rrhh-nomina',
    titulo: 'España · RRHH: nómina con convenios del BOE e IRPF, alta en la Seguridad Social',
    estado: 'en_desarrollo',
    espana: ['rrhh'],
    condiciones: [
      { tipo: 'erp', capacidad: 'es.nomina-convenios' },
      { tipo: 'erp', capacidad: 'es.alta-seguridad-social' },
    ],
    donde: ['src/lib/precios/disponibilidad.ts (ESPANA.rrhh)', 'src/i18n/incluyePais.ts (ES.rrhh 0-1)', 'textos: servicios.modulos.rrhh (REGCON y BOE)'],
    lineas: [
      /el alta en la Seguridad Social, en desarrollo inminente/,
      /Nómina española con los convenios del BOE.*en desarrollo inminente/,
      /convenios colectivos del registro oficial \(REGCON y BOE\), en desarrollo inminente/,
    ],
  },
  {
    id: 'es-compras-costes',
    titulo: 'España · Compras y Control de costes',
    estado: 'en_desarrollo',
    espana: ['compras', 'costes'],
    // Sin condición escrita en el diseño: se dejó «inminente» con el resto de España. Lo decide gerencia.
    condiciones: [{ tipo: 'manual', que: 'Qué le falta a Compras para España (¿IVA soportado, factura electrónica recibida?)' }],
    donde: ['src/lib/precios/disponibilidad.ts (ESPANA.compras, ESPANA.costes)'],
    lineas: [],
  },
  {
    id: 'gestorias',
    titulo: 'Paquete Despachos y gestorías',
    estado: 'disponible',
    quitada: {
      fecha: '2026-12-16',
      motivo: 'Panel del despacho y bandeja de excepciones (VT3 y AN3) en la 5.9.0, desplegada en la 3050; una gestoría lo usa con ~25 empresas desde octubre de 2026.',
    },
    condiciones: [{ tipo: 'erp', capacidad: 'despachos.panel' }],
    donde: ['textos: precios.gestorias.estado (TarjetaGestorias.astro)'],
    lineas: [/^\s*estado: 'En desarrollo inminente y adaptación a medida del cliente',$/],
  },
  {
    id: 'modalidad-b',
    titulo: 'Modalidad B: alojado por Synentor en Andorra',
    estado: 'en_desarrollo',
    condiciones: [{ tipo: 'manual', que: 'El alojamiento en Andorra contratado y probado' }],
    donde: ['src/lib/precios/tarifa.ts (modalidadB)', 'aviso modalidad-b-inminente', 'FAQ de precios', 'artículo SYN-MODALIDAD-B'],
    lineas: [/En desarrollo inminente: desactivado hasta que se pueda vender/, /El alojamiento por Synentor está en desarrollo inminente/, /Alojado por Synentor en Andorra: en desarrollo inminente/],
  },
  {
    id: 'vigilancia',
    titulo: 'Vigilancia permanente de la instalación',
    estado: 'en_desarrollo',
    condiciones: [{ tipo: 'erp', capacidad: 'flota.vigilancia' }],
    donde: ['src/lib/precios/tarifa.ts (vigilancia)', 'textos: precios.tabla vigilancia', 'artículo SYN-VIGILANCIA'],
    lineas: [/Vigilancia permanente de la instalación \(en desarrollo inminente\)/, /falta la herramienta de flota/],
  },
  {
    id: 'idiomas-erp',
    titulo: 'Pantallas del programa en más idiomas que castellano y catalán',
    estado: 'en_desarrollo',
    condiciones: [{ tipo: 'erp', capacidad: 'idiomas.fr-en-pt' }],
    donde: ['textos: servicios (pantallas del programa)', 'FAQ de idiomas'],
    lineas: [/Otros idiomas, en desarrollo inminente y adaptación a medida del cliente/],
  },
  {
    id: 'muv-app-movil',
    titulo: 'MUV: aplicación móvil',
    estado: 'en_desarrollo',
    condiciones: [{ tipo: 'manual', que: 'App móvil de MUV (MU3) instalada en el NAS' }],
    donde: ['textos: servicios.muv.enDesarrollo', 'src/i18n/incluye.ts (muv)'],
    lineas: [/Aún no tiene aplicación móvil: en desarrollo/, /Aún sin aplicación móvil: en desarrollo/],
  },
  {
    // Gerencia (22/12/2026): «destácalo, que en breve disponible». La 5.13.0 lo trae y falta instalarla y darlo por listo.
    id: 'ciberseguridad',
    titulo: 'Ciberseguridad: Synentor Escudo',
    estado: 'en_desarrollo',
    condiciones: [{ tipo: 'erp', capacidad: 'ciberseguridad.escudo' }],
    donde: ['textos: inicio.ciberseguridad.etiqueta', 'textos: servicios.ciberseguridad.etiqueta y boton'],
    lineas: [/^\s*etiqueta: 'En breve disponible',$/],
  },
  {
    id: 'ciberseguridad-poscuantica',
    titulo: 'Ciberseguridad: criptografía poscuántica',
    estado: 'en_desarrollo',
    condiciones: [{ tipo: 'erp', capacidad: 'ciberseguridad.poscuantica' }],
    donde: ['textos: inicio.ciberseguridad.texto', 'textos: servicios.ciberseguridad.poscuantica'],
    lineas: [/Y criptografía poscuántica, en desarrollo\./, /^\s*etiqueta: 'En desarrollo',$/],
  },
];

/**
 * Las líneas que dicen «en desarrollo» sin ser una marca: las etiquetas de estado, las explicaciones generales y los
 * comentarios que remiten a este registro. No se quitan nunca solas.
 */
export const LINEAS_GENERICAS: readonly RegExp[] = [
  /^\s*inminente: 'En desarrollo inminente',$/,
  /^\s*inminenteLargo: 'En desarrollo inminente y adaptación a medida del cliente',$/,
  /estados: \{ disponible: 'Disponible', inminente: 'En desarrollo inminente'/,
  /si está en desarrollo inminente o si se adapta a medida/,
  /'requiere-adaptacion': 'Algún módulo no está disponible hoy en tu país: en desarrollo inminente o a medida\.'/,
  /Hay módulos disponibles hoy y otros en desarrollo inminente/,
  /Lo que esté en desarrollo va en la propuesta, dicho como tal/,
  /Lo que está en desarrollo, dicho como tal/,
  /lo de España que está entregado pero no desplegado va «en desarrollo/,
  /^\s*\/\/ /, // comentarios de código: el registro manda, no el comentario
  /^\s*\* /,
];

/** Lo que lee el robot del NAS: sin expresiones regulares. */
export function marcasParaRobot() {
  return MARCAS.map(({ id, titulo, estado, condiciones, donde, espana, quitada }) => ({ id, titulo, estado, condiciones, donde, ...(espana ? { espana } : {}), ...(quitada ? { quitada } : {}) }));
}
