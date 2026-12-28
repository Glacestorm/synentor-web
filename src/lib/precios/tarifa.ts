// La tarifa de Synentor: el ÚNICO sitio con precios (diseño aprobado, §7; gerencia, 14/11/2026).
// Euros sin impuestos, por mes y con pago anual. Un cambio aquí es una decisión de gerencia.
// Gerencia, 22/11/2026: tarifa nueva de MUV (licencia y equipos), la jornada de implantación y el paquete Completo.

export type ModuloId =
  | 'compras'
  | 'ventas_crm'
  | 'rrhh'
  | 'fiscal'
  | 'juridico'
  | 'pbc'
  | 'productos'
  | 'costes'
  | 'tpv'
  | 'electrica';

export const MODULOS: readonly ModuloId[] = [
  'compras',
  'ventas_crm',
  'rrhh',
  'fiscal',
  'juridico',
  'pbc',
  'productos',
  'costes',
  'tpv',
  'electrica',
];

/** Un tramo de precio por persona: hasta esa persona (incluida); `null`, sin límite. */
export interface TramoPersona {
  hasta: number | null;
  precio: number;
}

export interface DefModulo {
  cuota: number;
  /** Por persona en plantilla, por tramos: cada persona paga el precio de su tramo (AP5). */
  porPersona?: readonly TramoPersona[];
  /** TPV: cada tienda a partir de la segunda (AP6). */
  tiendaAdicional?: number;
  /**
   * Una subida ya aprobada que espera una condición (AP10): no se publica ni se cobra hasta que se cumple. Entonces se
   * cambia `cuota` y se quita esto.
   */
  subidaPrevista?: { cuota: number; clientes: number };
  requiere?: ModuloId;
}

export const TARIFA = {
  /**
   * Precio por usuario (gerencia, 16/12/2026): cuota por empresa más cada usuario desde el primero (antes, 149 € con
   * 5 usuarios incluidos). Con 5 usuarios, 69 + 5 × 19 = 164 € (+15 €); con 1 a 4, menos que antes. Los contratos ya
   * firmados siguen como están.
   */
  base: { cuota: 69, usuariosIncluidos: 0 },
  /**
   * Cada usuario del programa, desde el primero (gerencia, 16/12/2026). AP8 (15/12/2026) lo había subido de 15 a 19 €
   * como usuario adicional; los contratos firmados siguen a 15 € más el IPC. Siempre se cobra al menos `usuariosMinimos`.
   */
  usuarioAdicional: 19,
  /** Sin paquete y con el Micro, desde 1 usuario; Gestión, Obrador y Completo, 5 (Carlos, 16/12/2026, 02:37). */
  usuariosMinimos: 1,
  empresaAdicional: { cuota: 39, factorModulos: 0.5 },
  /** Con más empresas que estas, la tarifa es por volumen (bajo propuesta). */
  maxEmpresasSinPropuesta: 10,
  modulos: {
    compras: { cuota: 69 },
    ventas_crm: { cuota: 59 },
    /**
     * AP5 (gerencia, 15/12/2026): por tramos, como MUV. Las primeras 25 personas a 18 €, de la 26.ª a la 100.ª a 15 € y
     * desde la 101.ª a 12 €. Hasta 25 personas no cambia nada.
     */
    rrhh: { cuota: 59, porPersona: [{ hasta: 25, precio: 18 }, { hasta: 100, precio: 15 }, { hasta: null, precio: 12 }] },
    /**
     * Revisión por módulo (gerencia, 16/12/2026): de 39 a 49 €. Es lo único andorrano (900, IS, 805-B, CASS) que nadie más
     * trae, y era el módulo más barato. Los paquetes que lo incluyen (Micro, Gestión, Completo, gestorías) no cambian.
     */
    fiscal: { cuota: 49 },
    /**
     * P1 (gerencia, 16/12/2026): Jurídico ya no exige Recursos humanos. En el ERP no depende de la nómina, y un sujeto
     * obligado sin plantilla pagaba RRHH solo para poder tener la Prevención del blanqueo.
     * Revisión por módulo (gerencia, 16/12/2026): de 79 a 89 €; cubre todo lo que ofrecen los líderes y no tiene
     * equivalente con precio público.
     */
    juridico: { cuota: 89 },
    /**
     * AP10 (gerencia, 15/12/2026): pasa a 69 € cuando haya 3 clientes que la usen. Hasta entonces, 49 €; la web no
     * anuncia la subida. El día que firme el tercero, `cuota: 69` y fuera `subidaPrevista`.
     */
    pbc: { cuota: 49, requiere: 'juridico', subidaPrevista: { cuota: 69, clientes: 3 } },
    productos: { cuota: 39, requiere: 'compras' },
    /** Control de costes de compra (gerencia, 14/11/2026; diseño §18): complemento de Compras. */
    costes: { cuota: 59, requiere: 'compras' },
    /** AP6 (gerencia, 15/12/2026): la cuota incluye una tienda; cada tienda más, 19 € (Holded cobra 25 €). */
    tpv: { cuota: 39, tiendaAdicional: 19 },
    /** C. Eléctrica para asesores energéticos: solo España (gerencia, 14/11/2026). */
    electrica: { cuota: 79 },
  } satisfies Record<ModuloId, DefModulo>,
  /**
   * Modalidad B: alojado por Synentor en Andorra (en desarrollo inminente), por instalación. AP9 (gerencia, 15/12/2026):
   * de 50 a 89 € antes de lanzarla; 50 € no cubre servidor, copias y soporte en Andorra. Se revisa con el presupuesto
   * del alojamiento: si el coste por instalación pasa de 53 € (60 % del precio), se vuelve a mirar.
   */
  modalidadB: 89,
  /**
   * IA privada (gerencia, 16/12/2026): mantenimiento del equipo de IA del cliente (el «Completo») y de sus modelos: poner
   * al día los modelos ya probados, vigilar que el equipo esté encendido en su horario y soporte del equipo a distancia.
   * Por instalación y al mes; solo con un equipo de IA.
   */
  iaPrivada: { cuota: 39 },
  /**
   * Vigilancia permanente de la instalación (propuesta del 16/12/2026; en desarrollo inminente hasta la herramienta de
   * flota, AR7): Synentor recibe cada hora la salud técnica (PL15, formato salud/1, sin datos de negocio), avisa de lo
   * rojo en 1 hora laborable, responde en 4 horas laborables y manda un informe mensual. No incluye arreglos que pidan
   * más de media hora (van a la jornada) ni el equipo de IA (va en `iaPrivada`). Por instalación y al mes.
   */
  vigilancia: { cuota: 49, avisoHoras: 1, respuestaHoras: 4, arregloIncluidoMin: 30 },
  recargoMensual: 0.2,
  /**
   * Ajuste del precio por país (estudio de jurisdicciones, 16/12/2026; MUESTRA sin publicar): sobre la cuota, antes del
   * recargo mensual, en una línea propia. En la UE, el mismo precio neto en todos los países (Reglamento 2018/302 de
   * geobloqueo: a una empresa que compra para su uso no se le cambian las condiciones generales por su país). Suiza no está
   * en la UE y sus precios son un 71 % más altos que la media europea (Eurostat 2025, índice 171,3).
   */
  ajustePais: { CH: 0.1 },
  /**
   * Actualización anual (gerencia, 13/12/2026; auditoría de precios, recomendación 3): en cada renovación, la cuota se
   * actualiza con el IPC de Andorra de los 12 meses anteriores, como mucho este tope.
   */
  actualizacionAnual: { tope: 0.05 },
  igiAndorra: 0.045,
  /**
   * La jornada la comparten la Suite y MUV (gerencia, 22/11/2026: de 720 a 790 €; los mínimos no cambian). Los precios
   * cerrados de otros servicios (migraciones, convivencia, implantación del portal del empleado) no siguen a la jornada.
   * Gerencia, 20/12/2026 (tarjeta «¿Subimos por ser Andorra?»): el trabajo a medida andorrano (plan contable, CASS, IGI,
   * bancos y migración) se cobra en la implantación, no en la cuota: la Suite pasa de 2 a 3 jornadas.
   */
  implantacion: { jornada: 790, minimoSuite: 3, minimoMuv: 1, maximoMuv: 4 },
  /**
   * Bono de soporte (AP21, gerencia, 22/12/2026): cada contrato de la Suite incluye estas horas de soporte al mes, que no
   * se acumulan; la hora de más se cobra aparte (la jornada entre 8, redondeada). Solo en contratos nuevos.
   */
  soporte: { horasIncluidasMes: 2, hora: 99 },
  /**
   * Paquete «Synentor Completo»: la Base, estos módulos y MUV, con los mismos usuarios en los dos programas. Gerencia,
   * 22/11/2026: con la tarifa nueva de MUV, la cuota pasa de 469 a 1.069 € y el usuario adicional de 45 a 85 €, para
   * que el paquete siga valiendo alrededor de un 20 % menos que sus piezas por separado (la prueba lo vigila).
   */
  paquete: {
    /**
     * Precio por usuario (16/12/2026): 234 € más 99 € por usuario (ERP-CRM y MUV) desde el primero (gerencia, tarjeta de
     * las 02:19; antes 85 € con un mínimo de 5). Siempre por debajo de las piezas sueltas hasta unos 60 usuarios.
     * Gerencia (16/12/2026, 02:29): vuelve el mínimo de 5 usuarios; la calculadora empieza el Completo en 729 €.
     */
    cuota: 234,
    incluye: ['compras', 'ventas_crm', 'fiscal'] as const satisfies readonly ModuloId[],
    usuariosIncluidos: 0,
    usuarioAdicional: 99,
    usuariosMinimos: 5,
  },
  /**
   * Paquete Gestión (auditoría de precios, AP7; 14/12/2026): la Base con sus 5 usuarios, Compras, Ventas y CRM y Fiscal,
   * sin MUV. Por separado serían 316 € (149 + 69 + 59 + 39); el paquete, unos 18 % menos. Usuarios más allá de los
   * incluidos, a la tarifa normal; MUV aparte.
   */
  paqueteGestion: {
    /** Precio por usuario (16/12/2026): 179 € más 19 € por usuario (con 5, 274 €; antes 259 € con 5 incluidos). */
    cuota: 179,
    incluye: ['compras', 'ventas_crm', 'fiscal'] as const satisfies readonly ModuloId[],
    usuariosIncluidos: 0,
    /** Carlos (16/12/2026, 02:37): mínimo de 5 usuarios; desde 274 €. */
    usuariosMinimos: 5,
  },
  /**
   * Paquete Micro (P2, gerencia, 16/12/2026): para autónomos y microempresas, la Base y Fiscal con 2 usuarios. Por
   * separado serían 188 € (149 + 39) con 5 usuarios; el paquete, 129 € con 2. Usuarios más allá de los incluidos, a la
   * tarifa normal; otros módulos y MUV, aparte.
   */
  paqueteMicro: {
    /** Precio por usuario (16/12/2026): 91 € más 19 € por usuario (con 2, los 129 € de antes; con 1, 110 €). */
    cuota: 91,
    incluye: ['fiscal'] as const satisfies readonly ModuloId[],
    usuariosIncluidos: 0,
  },
  /**
   * Paquete Obrador (gerencia, 14/11/2026; diseño §18): la Base con sus 5 usuarios y estos módulos. Con el control de
   * costes, `conCostes`. Usuarios y personas en plantilla, a la tarifa normal; MUV no va incluido.
   */
  paqueteObrador: {
    /** Precio por usuario (16/12/2026): 214 € (244 € con costes) más 19 € por usuario; con 5, +15 € sobre lo de antes. */
    cuota: 214,
    conCostes: 244,
    incluye: ['compras', 'productos', 'tpv', 'rrhh'] as const satisfies readonly ModuloId[],
    usuariosIncluidos: 0,
    /** Carlos (16/12/2026, 02:37): mínimo de 5 usuarios; desde 309 € (339 € con costes). */
    usuariosMinimos: 5,
  },
  /**
   * Despachos y gestorías (gerencia, 14/11/2026; diseño §18): solo para despachos que llevan empresas de sus clientes.
   * Contabilidad (la Base) y estos módulos; por empresa cliente más allá de las incluidas y por nómina. Fuera del
   * configurador; con más de `maxEmpresas`, bajo propuesta.
   */
  gestorias: {
    /** Precio por usuario (16/12/2026): 169 € más 19 € por usuario del despacho (antes 249 € con 5 incluidos). */
    cuota: 169,
    incluye: ['compras', 'ventas_crm', 'fiscal', 'rrhh'] as const satisfies readonly ModuloId[],
    empresasIncluidas: 10,
    usuariosIncluidos: 0,
    /** Los despachos siguen desde 1 usuario (el mínimo de 5 del 16/12/2026 es de la calculadora de empresas). */
    usuariosMinimos: 1,
    empresaAdicional: 9,
    porNomina: 5,
    maxEmpresas: 25,
  },
  /** Diseño y creación de páginas web (aprobado por gerencia el 14/11/2026). Pago único salvo el mantenimiento (al mes). */
  webs: {
    esencial: 1200,
    profesional: 2900,
    premiumDesde: 6500,
    paginaAdicional: 250,
    idiomaAdicional: 350,
    mantenimientoBasico: 49,
    mantenimientoPlus: 99,
  },
  /**
   * Servicios aprobados por gerencia el 14/11/2026 (diseño, §7.4 ter). Sin impuestos.
   * Energía: el estudio de un particular se devuelve si el ahorro anual que encontramos no llega a su precio; a éxito,
   * un porcentaje del ahorro comprobado de los 12 primeros meses. Monitorización con Home Assistant y Grafana:
   * instalación «desde» (incluye los medidores de esos puntos) y cuota al mes.
   */
  energia: {
    estudioParticular: 49,
    estudioEmpresaPorSuministro: 290,
    exito: 0.3,
    monitorizacion: {
      vivienda: { instalacionDesde: 690, cuota: 19 },
      pyme: { instalacionDesde: 2900, cuota: 49 },
      edificio: { instalacionDesde: 6900, cuota: 99 },
      granConsumidor: { cuotaDesde: 290 },
    },
  },
  /** Migraciones (pago único): solo lo que hoy importa de verdad el ERP. Lo demás, a medida. */
  migracion: {
    arranque: 1440,
    contabilidadPrimerEjercicio: 1440,
    contabilidadEjercicioAdicional: 720,
    personal: 1440,
    personalHasta: 25,
  },
  /**
   * Garantía de migración (AP14, gerencia, 15/12/2026): si la migración contratada no está en marcha (los datos
   * cargados y comprobados en el Synentor del cliente) en estos días naturales desde que el cliente nos da todos sus
   * datos, el primer mes de cuota es gratis. La herramienta es la migración desde otro ERP (EX7).
   */
  garantiaMigracion: { dias: 30, mesesGratis: 1 },
  /** Convivencia con el programa actual del cliente, por ficheros: puesta en marcha y cuota con hasta 4 cargas al mes. */
  convivencia: { puestaEnMarcha: 720, cuota: 99, cargasAlMes: 4 },
  /** Solo el portal del empleado, sin la Base. */
  portalEmpleado: { cuota: 59, personasIncluidas: 10, personaAdicional: 4, implantacion: 720 },
  /**
   * Centralita de IA para consultorios (proyecto nuevo; en la web, «próximamente», sin precios). El teléfono no está
   * incluido: lo contrata la clínica con su operador. Minutos = minutos de conversación con la IA al mes.
   */
  centralita: {
    planes: {
      esencial: { cuota: 290, implantacion: 1500, minutos: 1000 },
      avanzada: { cuota: 450, implantacion: 2900, minutos: 2000 },
      elite: { cuota: 890, implantacionDesde: 5900, minutos: 3500 },
    },
    minutoAdicional: 0.15,
  },
  /**
   * TORKAI, el programa para talleres (gerencia, 20/12/2026; publicado el 22/12/2026, «solo TORKAI, buscando taller
   * piloto»). Por taller y mes, sin impuestos: mecánica o chapa, o las dos. La red y la marca blanca, con propuesta.
   */
  torkai: { unaEspecialidad: 79, dosEspecialidades: 119, usuarios: 5 },
  /**
   * MUV (gerencia, 22/11/2026). La licencia se paga desde el primer usuario: por usuario y mes, con pago anual, cada
   * usuario al precio de su tramo (`hasta` es el último usuario del tramo); con más de `maxSinPropuesta`, a medida. No
   * hay usuarios gratis, piloto ni evaluación gratuita. Equipos, de pago único: el Básico no mueve la IA que redacta;
   * el Completo lleva tarjeta gráfica y mueve toda la IA.
   */
  muv: {
    tramos: [
      { hasta: 5, precio: 99 },
      { hasta: 15, precio: 89 },
      { hasta: 100, precio: 79 },
    ],
    maxSinPropuesta: 100,
    /**
     * Gerencia, 16/12/2026: precios ORIENTATIVOS «desde», no fijos. La memoria y las tarjetas gráficas no paran de subir
     * (DDR5 en máximos en diciembre de 2026): el presupuesto se da con el precio del proveedor del día, siempre redondeado
     * al alza y nunca por debajo de estas cifras (antes, 2.190 y 6.490 € fijos; se suben unos 7-9 % de margen).
     */
    equipos: { basico: 2390, completo: 6900 },
    /**
     * AP4 (gerencia, 15/12/2026): prueba del precio. El ERP mide las primeras `propuestas` propuestas con MUV enviadas
     * desde el 22/11/2026; si se cierran menos de `cierres`, avisa a gerencia con esta bajada de los tramos (5/15/100
     * usuarios). La bajada NO se publica ni se aplica sin un sí de gerencia; las dos cifras se cambian en el ERP.
     */
    rebajaPrevista: { precios: [79, 69, 59], propuestas: 5, cierres: 1 },
  },
  /**
   * Synentor Facturación (programa aparte, en https://facturacio.synentor.com; gerencia, 19/12/2026 21:35 y 22:10, packs
   * del 20/12/2026 08:45). Euros sin IGI, al mes con pago MENSUAL (el precio de catálogo); el pago anual vale
   * `mesesAnual` mensualidades. Es la misma tarifa que la tabla `public.tarifa` del programa (migraciones 0036, 0049,
   * 0052 y 0055): un cambio aquí va también allí. Solo empresas y profesionales.
   */
  facturacion: {
    planes: {
      /** La cuota incluye 10 € de servicio (alojamiento, copias, actualizaciones y soporte). */
      autonomo: { cuota: 22, usuarios: 1 },
      pyme: { cuota: 35, usuarios: 3 },
      /** `null`: usuarios ilimitados. */
      empresa: { cuota: 49, usuarios: null },
    },
    /** Cada usuario de más en los planes Autónomo y Pyme. */
    usuarioAdicional: 5,
    /** Solo consulta, después de dar de baja el servicio (para conservar las facturas). */
    modoArchivo: 5,
    /** Pausa de temporada (gerencia, 25/12/2026; programa 0.95.0): solo consulta y numeración intacta, de 1 a 6 meses al año,
     *  solo con pago mensual. Cada mes en pausa se cobra esto en lugar del plan y los módulos. */
    pausaTemporada: 5,
    /** Cada caja del TPV de mostrador más allá de la primera, que va con el módulo (gerencia, 25/12/2026; programa 0.97.0). */
    tpvCajaExtra: 9,
    /**
     * Módulos, €/mes. `preparacion`: aprobado pero aún no se puede activar en el programa (catalogo_modulos.disponible =
     * false); la web lo dice con su etiqueta. Desde la 0.60 del programa (20/12/2026) solo queda así el resumen diario por voz.
     */
    modulos: {
      inventario: { cuota: 15, grupo: 'gestion' },
      contabilidad: { cuota: 15, grupo: 'gestion' },
      corregir: { cuota: 6, grupo: 'gestion' },
      recobro: { cuota: 11, grupo: 'gestion' },
      anomalias: { cuota: 9, grupo: 'gestion' },
      facturaElectronica: { cuota: 11, grupo: 'gestion', incluidas: 20, porFactura: 0.3 },
      informesAvanzados: { cuota: 9, grupo: 'gestion' },
      recuperarClientes: { cuota: 11, grupo: 'gestion' },
      /** Gerencia, 21/12/2026: los documentos del cliente tienen 100 MB gratis por empresa; con este módulo, sin límite
       *  de Synentor (10 MB por fichero). Entra en los packs Gestión y Todo incluido sin cambiar su precio. */
      archivoDocumentos: { cuota: 4, grupo: 'gestion' },
      asistente: { cuota: 11, grupo: 'ia' },
      agenteDatos: { cuota: 15, grupo: 'ia' },
      agenteNormativo: { cuota: 23, grupo: 'ia' },
      coordinador: { cuota: 6, grupo: 'ia' },
      voz: { cuota: 9, grupo: 'ia' },
      facturarPorVoz: { cuota: 9, grupo: 'ia', requiere: 'voz' },
      escaner: { cuota: 15, grupo: 'ia' },
      resumenDiario: { cuota: 6, grupo: 'ia', requiere: 'voz', preparacion: true },
      analisisClientes: { cuota: 9, grupo: 'ia' },
      /** 15 € al mes o 150 € al año; con la baja en cada envío (Llei 29/2021). Sin tope de Synentor (gerencia, 20/12/2026
       *  13:13): cada empresa envía con su cuenta y el límite es el de su proveedor de correo. */
      campanas: { cuota: 15, grupo: 'todo' },
      /** Gerencia, 22/12/2026 (programa 0.78.0): cobro con tarjeta desde el enlace de la factura (Redsys) y tienda Shopify.
       *  Solo en el pack Todo incluido, sin cambiar su precio. El resto de lo añadido de la 0.65 a la 0.77 va de serie. */
      ventasEnLinea: { cuota: 9, grupo: 'todo' },
      /** Gerencia, 25/12/2026 (programa 0.96.0): proyectos, horas con cronómetro, horas a factura y margen. Precio fijo con
       *  todos los usuarios. Solo en el pack Todo incluido, sin cambiar su precio. */
      proyectos: { cuota: 12, grupo: 'todo', preparacion: true },
      /** Gerencia, 25/12/2026 (programa 0.97.0): venta en el mostrador con tickets y cierre de caja. Incluye una caja; cada
       *  caja más, `tpvCajaExtra`. Solo en el pack Todo incluido, sin cambiar su precio. */
      tpv: { cuota: 15, grupo: 'todo', preparacion: true },
    },
    /** Packs: Gestión = el grupo «gestion»; IA privada = el grupo «ia»; Todo incluido = todos los módulos. */
    /** Pack Gestión: 69 € (gerencia, 20/12/2026 12:01; los 95 € del 08:45 superaban la suma de sus módulos, 87 €). */
    packs: { gestion: 69, ia: 75, todo: 159 },
    /** El pago anual: 10 mensualidades (2 meses gratis). */
    mesesAnual: 10,
    /** Permanencia mínima, en meses, y preaviso de baja, en días. */
    permanencia: { mensual: 3, anual: 12 },
    preaviso: { mensual: 15, anual: 30 },
    /** Revisión anual con el IPC de Andorra, como mucho este tope, avisada con estos días. */
    revision: { tope: 0.05, avisoDias: 60 },
    /** Servicios: puesta en marcha (pago único) y desarrollo a medida (por hora). */
    puestaEnMarcha: 120,
    desarrolloHora: 45,
  },
  /**
   * AP13 (gerencia, 15/12/2026): precio por resultado, SOLO en propuestas (no se publica en la web). Modalidad opcional
   * del Control de costes de compra y de la monitorización de energía: la parte fija es `parteFija` de la cuota, más
   * `ahorro` del ahorro medido por el ERP, con un tope de `topeVeces` la cuota. Se liquida cada `liquidacionMeses`
   * meses con el informe del ERP. En Compras, el ahorro se mide contra el precio medio por artículo de los
   * `referenciaMeses` meses anteriores.
   */
  porResultado: {
    aplicaA: ['costes', 'monitorizacion'],
    parteFija: 0.5,
    ahorro: 0.15,
    topeVeces: 2,
    liquidacionMeses: 3,
    referenciaMeses: 3,
  },
} as const;
