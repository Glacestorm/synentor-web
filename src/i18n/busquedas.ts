// Páginas por búsqueda (22/12/2026, encargo de Carlos «quiero elevar mi SEO»): una página por cada cosa que una empresa de
// Andorra busca en Google y que Synentor resuelve HOY. En Servicios todo va junto, y quien busca «programa de nóminas» no nos
// encontraba. Reglas: solo lo que la web ya da por disponible en Andorra (src/i18n/incluye.ts), ningún importe a mano (van
// como {marcadores} de la tarifa) y nada de porcentajes ni plazos legales. En catalán y castellano, los idiomas en que busca
// una empresa del país; en los demás idiomas, el selector lleva a Servicios.
// Talleres (TORKAI; gerencia, 22/12/2026: publicar con precio, buscando taller para empezar): es un programa aparte. Solo lo que
// está hecho sin depender de terceros, y se dice lo que falta y que ningún taller lo usa todavía.
// Tesorería (30/12/2026): previsión, cobro de facturas vencidas y cierre del mes, comprobados en el código del ERP 5.17.0
// (PrevisionTreceSemanas, PlanAccionCaja, ReclamacionCobros, RecobroPanel, CierreMensualPanel). Se dice lo que NO hace: no
// envía cartas ni burofaxes, no va al juzgado y no mueve dinero. Nada de plazos ni intereses legales: falta el asesor.
// Consultoría de IA (23/12/2026): los servicios del catálogo del ERP (src/datos/consultoria.json), con sus precios «desde».
import type { Idioma } from './idiomas';
import type { NombreIcono } from '../lib/iconos';

export const IDIOMAS_BUSQUEDA = ['ca', 'es'] as const satisfies readonly Idioma[];
export type IdiomaBusqueda = (typeof IDIOMAS_BUSQUEDA)[number];
export const BUSQUEDAS = ['nominas', 'contabilidad', 'tesoreria', 'gestorias', 'talleres', 'consultoria'] as const;
export type Busqueda = (typeof BUSQUEDAS)[number];

export const TRAMO_BUSQUEDA: Record<Busqueda, Record<IdiomaBusqueda, string>> = {
  nominas: { ca: 'programa-nomines-andorra', es: 'programa-nominas-andorra' },
  contabilidad: { ca: 'programa-comptabilitat-erp-andorra', es: 'programa-contabilidad-erp-andorra' },
  tesoreria: { ca: 'programa-tresoreria-cobraments-andorra', es: 'programa-tesoreria-cobros-andorra' },
  gestorias: { ca: 'programari-gestories-andorra', es: 'software-gestorias-andorra' },
  talleres: { ca: 'programa-tallers-andorra', es: 'programa-talleres-andorra' },
  consultoria: { ca: 'consultoria-ia-andorra', es: 'consultoria-inteligencia-artificial-andorra' },
};
export const ICONO_BUSQUEDA: Record<Busqueda, NombreIcono> = { nominas: 'rrhh', contabilidad: 'base', tesoreria: 'bancos', gestorias: 'multiempresa', talleres: 'implantacion', consultoria: 'consultoria' };
/** Lo que se marca en el formulario al pulsar el botón de la página. */
export const asuntoBusqueda = (b: Busqueda) => (b === 'gestorias' || b === 'consultoria' ? b : 'demostracion');
export const rutaBusqueda = (b: Busqueda, i: IdiomaBusqueda) => `/${i}/${TRAMO_BUSQUEDA[b][i]}/`;
export const tieneBusquedas = (i: Idioma): i is IdiomaBusqueda => (IDIOMAS_BUSQUEDA as readonly string[]).includes(i);

export interface TextosBusqueda {
  /** El texto de los enlaces que llevan a la página. */
  enlace: string;
  titulo: string;
  descripcion: string;
  encabezado: string;
  entrada: string;
  bloques: readonly { t: string; p: string; puntos: readonly string[] }[];
  precio: { t: string; p: string };
  /** El botón de contacto junto al precio, si no se calcula en la página de Precios. */
  boton?: string;
  preguntas: readonly { p: string; r: string }[];
}
export interface ComunBusqueda {
  antetitulo: string;
  demo: string;
  precios: string;
  preguntas: string;
  otras: string;
  otrasTexto: string;
}

export const COMUN_BUSQUEDA: Record<IdiomaBusqueda, ComunBusqueda> = {
  es: {
    antetitulo: 'Synentor · Software hecho en Andorra',
    demo: 'Pide una demostración',
    precios: 'Calcula tu precio',
    preguntas: 'Preguntas frecuentes',
    otras: 'También para tu empresa en Andorra',
    otrasTexto: 'Empieza por lo que más falta te hace.',
  },
  ca: {
    antetitulo: 'Synentor · Programari fet a Andorra',
    demo: 'Demana una demostració',
    precios: 'Calcula el teu preu',
    preguntas: 'Preguntes freqüents',
    otras: 'També per a la teva empresa a Andorra',
    otrasTexto: 'Comença pel que et fa més falta.',
  },
};

export const TEXTOS_BUSQUEDA: Record<IdiomaBusqueda, Record<Busqueda, TextosBusqueda>> = {
  es: {
    nominas: {
      enlace: 'Programa de nóminas para Andorra',
      titulo: 'Programa de nóminas para Andorra con CASS · Synentor',
      descripcion: 'Nóminas de Andorra con la CASS y el IRPF andorrano, contratos, vacaciones, fichaje y portal del empleado, unidas a tu contabilidad. Precio público.',
      encabezado: 'Programa de nóminas para empresas de Andorra.',
      entrada: 'Contratos, alta en la CASS, nómina, IRPF andorrano y finiquitos en el mismo sitio donde llevas la contabilidad. Hecho para las normas de Andorra desde el primer día, no adaptado de otro país.',
      bloques: [
        {
          t: 'De la contratación al finiquito',
          p: 'La ficha de cada persona se rellena una vez y sirve para todo lo que viene después.',
          puntos: [
            'Ficha, contratos y alta en la CASS.',
            'Nómina con las cotizaciones de la CASS y el IRPF andorrano.',
            'Finiquitos.',
            'Los documentos de RRHH y de identidad se leen con una IA que funciona en tu instalación.',
          ],
        },
        {
          t: 'Horarios, vacaciones y fichaje',
          p: 'Las horas y las ausencias se apuntan donde se hacen las nóminas, no en una hoja aparte.',
          puntos: [
            'Horarios, vacaciones y bolsa de horas.',
            'Fichaje desde el portal del empleado, con cualquier navegador.',
            'Coste de personal por hora, rotación y absentismo por centro.',
          ],
        },
        {
          t: 'Cada persona, con su portal',
          p: 'Menos preguntas para quien lleva el personal, porque cada uno encuentra lo suyo.',
          puntos: [
            'Sus nóminas, documentos y certificados.',
            'Solicitudes de vacaciones.',
            'Gastos con la foto del tique.',
          ],
        },
        {
          t: 'Unido a la contabilidad',
          p: 'La nómina no acaba en un PDF que alguien vuelve a teclear.',
          puntos: [
            'Las nóminas y la contabilidad están en el mismo programa.',
            'Cada cambio queda registrado: quién, qué y cuándo.',
            'Si cambias de programa, podemos traer el histórico de nóminas, cotizaciones de la CASS, vacaciones y horas.',
          ],
        },
      ],
      precio: {
        t: 'Cuánto cuesta',
        p: 'El módulo de Recursos humanos y nóminas cuesta {rrhh} al mes más {persona} por persona en plantilla (hasta {hasta}; a partir de ahí, menos). Va sobre la Base: {base} al mes y {usuario} por usuario del programa. Sin impuestos y con pago anual; la implantación va aparte.',
      },
      preguntas: [
        { p: '¿El portal del empleado se paga aparte?', r: 'No. Con Recursos humanos ya va incluido. También se puede contratar solo, sin el resto del programa.' },
        { p: '¿Puedo llevar las nóminas de varias empresas?', r: 'Sí. Todas en la misma instalación, cada una aislada de las demás y con sus propios usuarios y permisos.' },
        { p: '¿Dónde están los datos de mi plantilla?', r: 'En tu empresa, en un servidor o un NAS. Los documentos de las personas se leen con una IA que funciona en un equipo tuyo.' },
        { p: '¿Quién lo usa?', r: 'Nació gestionando cada día un obrador con tiendas de Andorra.' },
      ],
    },
    contabilidad: {
      enlace: 'Programa de contabilidad y ERP para Andorra',
      titulo: 'ERP y programa de contabilidad para Andorra · Synentor',
      descripcion: 'ERP para empresas de Andorra: contabilidad con el plan contable andorrano, IGI, bancos, compras, ventas y nóminas en un solo programa. Precio público.',
      encabezado: 'Programa de contabilidad y ERP para Andorra.',
      entrada: 'Contabilidad con el plan contable andorrano, IGI, bancos, compras y ventas en un solo programa. Empiezas por lo que necesitas y añades módulos cuando te hagan falta.',
      bloques: [
        {
          t: 'Contabilidad andorrana de serie',
          p: 'El plan contable de Andorra viene puesto; no hay que adaptar el de otro país.',
          puntos: [
            'Plan contable andorrano oficial.',
            'Revisión automática cada noche de asientos y facturas, con la prueba de cada aviso.',
            'Comprobación contra tu programa anterior al empezar.',
            'Varias empresas en una sola instalación, cada una aislada.',
          ],
        },
        {
          t: 'IGI e impuestos de Andorra',
          p: 'Con el módulo Fiscal, los impuestos salen de los mismos datos con los que trabajas.',
          puntos: [
            'IGI con el borrador del Model 900, cuadrado con las facturas.',
            'Impuesto de sociedades e impresos de la DTF.',
            'Calendario fiscal con aviso antes de cada plazo.',
            'Lista de comprobación antes de presentar.',
          ],
        },
        {
          t: 'Bancos conciliados',
          p: 'Cargas el extracto y el programa te propone con qué casa cada movimiento.',
          puntos: [
            'Norma 43, OFX, MT940, CAMT.053, CSV o Excel.',
            'La conciliación aprende de lo que clasificas.',
            'Tú confirmas; nada se da por bueno sin ti.',
          ],
        },
        {
          t: 'Compras y ventas, en el mismo sitio',
          p: 'Con los módulos de Compras y Ventas, la factura no se teclea dos veces.',
          puntos: [
            'Las facturas de los proveedores llegan por correo o en una carpeta y se leen solas.',
            'Pedidos y albaranes casados con la factura antes de pagar.',
            'Presupuestos con aceptación y firma en línea, y facturas con el IGI.',
          ],
        },
      ],
      precio: {
        t: 'Cuánto cuesta',
        p: 'La Base, con la contabilidad, los bancos y los informes, cuesta {base} al mes por empresa y {usuario} por usuario. Cada módulo se suma aparte: Fiscal, {fiscal}; Compras, {compras}; Ventas y CRM, {ventas}. Sin impuestos y con pago anual; la implantación va aparte.',
      },
      preguntas: [
        { p: '¿Tengo que contratar el ERP entero?', r: 'No. Se empieza por la Base y se añaden solo los módulos que uses. La calculadora te da el total al momento.' },
        { p: '¿Podéis traer mi contabilidad anterior?', r: 'Sí. Importamos el diario, los mayores y las sumas y saldos de tu programa anterior, comprobados.' },
        { p: '¿Es un programa en la nube?', r: 'Se instala en tu empresa, en un servidor o un NAS, y se usa desde el navegador.' },
        { p: 'Solo quiero hacer facturas. ¿Me sirve?', r: 'Para eso tienes Synentor Facturación, un programa aparte y más sencillo, en línea y con el IGI.' },
      ],
    },
    tesoreria: {
      enlace: 'Programa de tesorería y cobros para Andorra',
      titulo: 'Programa de tesorería y cobros para Andorra · Synentor',
      descripcion: 'Previsión de caja a 13 semanas, reclamación de facturas vencidas y cierre de cada mes, en el programa donde llevas la contabilidad. Para Andorra.',
      encabezado: 'Programa de tesorería y cobros para empresas de Andorra.',
      entrada: 'Mira si llegarás a pagar las nóminas, la CASS y los impuestos de las próximas semanas, a qué clientes toca reclamar hoy y qué falta para cerrar el mes. Sale de tu contabilidad y de tus bancos, sin hojas de cálculo aparte.',
      bloques: [
        {
          t: 'La caja de las próximas 13 semanas',
          p: 'Semana a semana, lo que entra y lo que sale, a partir del saldo de tu extracto.',
          puntos: [
            'Facturas de proveedores, nóminas, CASS, impuestos y cobros de clientes.',
            'Tres escenarios: pesimista, base y optimista, con sus supuestos a la vista.',
            'Si una semana falta dinero, un plan: qué cobros reclamar, qué pagos aplazar y qué cubrir con una póliza que ya tengas.',
            'Tú aceptas o descartas cada propuesta. El programa no mueve dinero.',
          ],
        },
        {
          t: 'Cobrar lo que te deben',
          p: 'La lista de clientes a los que toca reclamar hoy, con el texto ya preparado.',
          puntos: [
            'Avisos por correo según lo que haga que venció la factura, que revisas antes de enviar.',
            'Después, llamada y carta: el texto sale con todas las facturas vencidas.',
            'Cada paso queda apuntado: qué se hizo, cuándo y cuánto se debía ese día.',
            'Un límite de crédito por cliente, que avisa antes de servir otro pedido.',
          ],
        },
        {
          t: 'Los bancos, casados',
          p: 'Sin el extracto al día, ninguna previsión sirve.',
          puntos: [
            'Extractos de cualquier banco: Norma 43, OFX, MT940, CAMT.053, CSV o Excel.',
            'El programa propone con qué casa cada movimiento y tú confirmas.',
            'Fichero SEPA para cobrar recibos domiciliados en tu banco.',
          ],
        },
        {
          t: 'El mes, cerrado y firmado',
          p: 'Cada noche se prepara la lista de lo que falta, para no descubrirlo todo el último día.',
          puntos: [
            'Cinco comprobaciones: asientos, bancos, amortizaciones, periodificaciones y provisiones.',
            'Una persona revisa y aprueba cada una.',
            'Con el mes cerrado, sus asientos no se pueden cambiar.',
            'Para reabrirlo hay que escribir el motivo, y queda registrado.',
          ],
        },
      ],
      precio: {
        t: 'Cuánto cuesta',
        p: 'La previsión, los bancos y el cierre van en la Base: {base} al mes por empresa y {usuario} por usuario. El cobro a clientes pide Ventas y CRM, {ventas}. La previsión es más completa con las facturas de Compras, {compras}, y con las nóminas de Recursos humanos, desde {rrhh}. Sin impuestos y con pago anual; la implantación va aparte.',
      },
      preguntas: [
        { p: '¿La previsión adivina mis ventas?', r: 'No. Usa las facturas y las obligaciones que ya tienes y el ritmo de ventas de tu extracto. Los escenarios cambian los supuestos, y los ves escritos al lado.' },
        { p: '¿Se envían reclamaciones sin que yo lo sepa?', r: 'De entrada, no: revisas y apruebas cada correo. Si quieres, gerencia puede permitir que el programa envíe algunas sin esperar tu aprobación, con el límite que elija.' },
        { p: '¿Synentor envía las cartas o lleva la deuda al juzgado?', r: 'No. Prepara el texto y guarda la prueba de cada paso. La carta la envías tú, y si hace falta ir al juzgado lo decides con tu abogado.' },
        { p: '¿Se conecta solo con mi banco?', r: 'No. Cargas el extracto que descargas de tu banca en línea, y el programa hace el resto.' },
      ],
    },
    gestorias: {
      enlace: 'Software para gestorías de Andorra',
      titulo: 'Software para gestorías de Andorra · Synentor',
      descripcion: 'Contabilidad, IGI y nóminas de todas las empresas de tus clientes en una sola instalación, con un panel del despacho. Para gestorías de Andorra.',
      encabezado: 'Software para gestorías y despachos de Andorra.',
      entrada: 'Lleva todas las empresas de tus clientes en una sola instalación, sin mezclar sus datos. Contabilidad, impuestos y nóminas, con el plan contable, el IGI y la CASS de Andorra.',
      bloques: [
        {
          t: 'Todos los clientes, a la vista',
          p: 'Un panel del despacho para saber por dónde empezar cada mañana.',
          puntos: [
            'Panel con todas las empresas cliente.',
            'Bandeja de excepciones: lo que necesita que alguien lo mire.',
            'Cada empresa, aislada de las demás, con sus usuarios y permisos.',
            'Cambias de empresa sin salir del programa.',
          ],
        },
        {
          t: 'Menos teclear facturas',
          p: 'El tiempo del despacho se va en copiar datos. Esa parte la hace el programa y tú la revisas.',
          puntos: [
            'Las facturas de proveedor se leen solas y quedan en borrador.',
            'El proveedor se da de alta solo si no existe, sin duplicados por NRT o IBAN.',
            'Aviso de facturas duplicadas o anómalas.',
            'Extractos de cualquier banco con la conciliación propuesta.',
          ],
        },
        {
          t: 'Impuestos y nóminas de Andorra',
          p: 'Incluidos en el paquete, para todas las empresas que lleves.',
          puntos: [
            'IGI con el borrador del Model 900 e impuesto de sociedades.',
            'Calendario fiscal con aviso antes de cada plazo.',
            'Nómina con la CASS y el IRPF andorrano.',
            'Portal del empleado para las plantillas de tus clientes.',
          ],
        },
      ],
      precio: { t: 'Cuánto cuesta', p: 'El precio depende de las empresas que lleves, los usuarios del despacho y las nóminas. Lo demás va incluido en el paquete.' },
      preguntas: [
        { p: '¿Los datos de mis clientes se mezclan?', r: 'No. Cada empresa está aislada de las demás, y tú decides qué usuario ve cuál.' },
        { p: '¿Puedo pasar mis empresas poco a poco?', r: 'Sí. Puedes empezar con unas pocas y añadir el resto cuando quieras.' },
        {
          p: '¿Tiene permanencia?',
          r: 'El paquete va con pago anual: el compromiso es de {permanencia} meses y se renueva solo cada año. Para darte de baja, avisa {avisoBaja} días antes de la renovación.',
        },
        { p: '¿Qué pasa con los datos si lo dejo?', r: 'Al terminar, te entregamos el archivo con los datos de las empresas que lleves.' },
        { p: '¿Y si llevo muchas más empresas?', r: 'A partir de {max} empresas te hacemos una propuesta a medida.' },
      ],
    },
    talleres: {
      enlace: 'Programa para talleres de Andorra',
      titulo: 'Programa para talleres de Andorra: TORKAI · Synentor',
      descripcion: 'TORKAI, el programa para talleres mecánicos y de chapa de Andorra: órdenes, presupuestos, planning, recambios y siniestros. Buscamos talleres para empezar.',
      encabezado: 'Programa para talleres mecánicos y de chapa de Andorra.',
      entrada: 'TORKAI lleva el taller desde que entra el coche hasta que se entrega. El programa está hecho y probado con datos de ejemplo. Ahora buscamos talleres para empezar a usarlo de verdad.',
      bloques: [
        {
          t: 'Del coche que entra a la entrega',
          p: 'Cada reparación en un solo sitio, sin volver a escribir nada.',
          puntos: [
            'Recepción con fotos, lista de daños y firma del cliente.',
            'Presupuestos que el cliente acepta partida a partida.',
            'Órdenes de trabajo con piezas, tiempos y quién hizo cada cosa.',
            'Un enlace para que el cliente siga su reparación.',
          ],
        },
        {
          t: 'El día organizado',
          p: 'Quién hace qué, en qué puesto y a qué hora.',
          puntos: [
            'Planning de citas por mecánico y puesto.',
            'Fichaje de cada operación desde el móvil.',
            'Rentabilidad de cada orden: piezas, horas y margen.',
          ],
        },
        {
          t: 'Chapa, pintura y compañías',
          p: 'Lo que paga la compañía y lo que paga el cliente, cada cosa por su lado.',
          puntos: [
            'Expediente del siniestro con perito, póliza y franquicia.',
            'Aceptación y cobro separados de la compañía y del cliente.',
            'Turnos de cabina y secado.',
          ],
        },
        {
          t: 'Recambios y almacén',
          p: 'Lo que has pedido, a quién y a qué precio.',
          puntos: [
            'Ficha de cada proveedor con sus condiciones y compras.',
            'Almacén, reposición y pedido semanal.',
            'Albaranes de proveedor leídos desde una foto.',
            'Hotel de neumáticos.',
          ],
        },
      ],
      precio: {
        t: 'Cuánto cuesta',
        p: 'Un taller mecánico o de chapa paga {torkaiUna} al mes. Si haces las dos cosas, {torkaiDos}. Los dos precios son para un taller con hasta {torkaiUsuarios} usuarios, sin impuestos. Las condiciones para empezar se acuerdan contigo.',
      },
      boton: 'Quiero verlo para mi taller',
      preguntas: [
        { p: '¿Ya lo usa algún taller?', r: 'Todavía no. Está probado con datos de ejemplo, y por eso buscamos talleres con los que empezar y ajustarlo.' },
        { p: '¿Qué le falta?', r: 'Los avisos por WhatsApp, SMS y correo, el pago por enlace y el catálogo de recambios están preparados, pero necesitan contratar cada servicio. La facturación con impuestos de Andorra se revisa con tu gestoría antes de empezar.' },
        { p: '¿Sirve para motos y autocaravanas?', r: 'Sí. Cada tipo de vehículo tiene sus tiempos y sus puestos, y las autocaravanas llevan su propia lista de revisión.' },
        { p: '¿En qué idiomas está?', r: 'En catalán, castellano, francés y portugués.' },
      ],
    },
    consultoria: {
      enlace: 'Consultoría de IA para empresas de Andorra',
      titulo: 'Consultoría de IA para empresas de Andorra · Synentor',
      descripcion: 'Consultoría de inteligencia artificial en Andorra: diagnóstico, formación, asistentes y automatizaciones para tu empresa. Con precios de partida públicos.',
      encabezado: 'Consultoría de inteligencia artificial para empresas de Andorra.',
      entrada: 'Te ayudamos a saber dónde te ahorra trabajo la IA y a ponerla en marcha. Puedes empezar por algo pequeño, sin cambiar de programa.',
      bloques: [
        {
          t: 'Saber por dónde empezar',
          p: 'Antes de gastar, conviene ver qué merece la pena en tu empresa.',
          puntos: [
            'Diagnóstico exprés de tu empresa.',
            'Hoja de ruta con las oportunidades ordenadas.',
            'Prueba piloto de un caso concreto antes de decidir.',
          ],
        },
        {
          t: 'Tu equipo, preparado',
          p: 'La herramienta sirve si la gente sabe usarla.',
          puntos: [
            'Taller para dirección.',
            'Formación práctica en IA generativa para equipos.',
            'Normas internas de uso de la IA.',
          ],
        },
        {
          t: 'Menos trabajo repetitivo',
          p: 'Lo que hoy se copia a mano o se contesta una y otra vez.',
          puntos: [
            'Lectura de facturas, albaranes y otros documentos.',
            'Clasificación del correo con respuestas preparadas para revisar.',
            'Asistentes para la web, WhatsApp y el teléfono.',
            'Buscador sobre los documentos de tu empresa.',
          ],
        },
        {
          t: 'Con tus datos protegidos',
          p: 'La protección de datos se mira al principio, no al final.',
          puntos: [
            'IA privada, en un servidor propio o en Andorra.',
            'Protección de datos del proyecto, con la ley andorrana y el RGPD.',
            'Adecuación al Reglamento europeo de IA.',
          ],
        },
      ],
      precio: {
        t: 'Cuánto cuesta',
        p: 'El diagnóstico exprés cuesta desde {iaDiagnostico}; la formación, desde {iaFormacion}; y una automatización, desde {iaAutomatizacion} más una cuota desde {iaAutomatizacionCuota} al mes. Son precios para una microempresa, sin impuestos. Si tu empresa es más grande o el trabajo es a medida, te hacemos un presupuesto.',
      },
      boton: 'Cuéntanos tu caso',
      preguntas: [
        { p: '¿Tengo que contratar vuestro programa?', r: 'No. La consultoría se contrata por separado y puede trabajar con los programas que ya usas.' },
        { p: '¿Mis datos salen de la empresa?', r: 'Depende del trabajo. Si no quieres que salgan, se puede montar una IA privada en un servidor tuyo o en Andorra.' },
        { p: '¿La IA decide sola?', r: 'Tú decides qué hace sola y qué tiene que revisar una persona. En facturas o respuestas a clientes, lo normal es empezar revisándolo todo.' },
        { p: '¿Y si no sé qué necesito?', r: 'Para eso está el diagnóstico exprés: miramos cómo trabajas y te decimos qué merece la pena y qué no.' },
      ],
    },
  },
  ca: {
    nominas: {
      enlace: 'Programa de nòmines per a Andorra',
      titulo: 'Programa de nòmines per a Andorra amb CASS · Synentor',
      descripcion: 'Nòmines d’Andorra amb la CASS i l’IRPF andorrà, contractes, vacances, fitxatge i portal de l’empleat, unides a la teva comptabilitat. Preu públic.',
      encabezado: 'Programa de nòmines per a empreses d’Andorra.',
      entrada: 'Contractes, alta a la CASS, nòmina, IRPF andorrà i liquidacions al mateix lloc on portes la comptabilitat. Fet per a les normes d’Andorra des del primer dia, no adaptat d’un altre país.',
      bloques: [
        {
          t: 'De la contractació a la liquidació',
          p: 'La fitxa de cada persona s’omple un cop i serveix per a tot el que ve després.',
          puntos: [
            'Fitxa, contractes i alta a la CASS.',
            'Nòmina amb les cotitzacions de la CASS i l’IRPF andorrà.',
            'Liquidacions.',
            'Els documents de RH i d’identitat es llegeixen amb una IA que funciona a la teva instal·lació.',
          ],
        },
        {
          t: 'Horaris, vacances i fitxatge',
          p: 'Les hores i les absències s’apunten on es fan les nòmines, no en un full a part.',
          puntos: [
            'Horaris, vacances i borsa d’hores.',
            'Fitxatge des del portal de l’empleat, amb qualsevol navegador.',
            'Cost de personal per hora, rotació i absentisme per centre.',
          ],
        },
        {
          t: 'Cada persona, amb el seu portal',
          p: 'Menys preguntes per a qui porta el personal, perquè cadascú troba el que és seu.',
          puntos: [
            'Les seves nòmines, documents i certificats.',
            'Sol·licituds de vacances.',
            'Despeses amb la foto del tiquet.',
          ],
        },
        {
          t: 'Unit a la comptabilitat',
          p: 'La nòmina no acaba en un PDF que algú torna a teclejar.',
          puntos: [
            'Les nòmines i la comptabilitat són al mateix programa.',
            'Cada canvi queda registrat: qui, què i quan.',
            'Si canvies de programa, podem portar l’històric de nòmines, cotitzacions de la CASS, vacances i hores.',
          ],
        },
      ],
      precio: {
        t: 'Quant costa',
        p: 'El mòdul de Recursos humans i nòmines costa {rrhh} al mes més {persona} per persona en plantilla (fins a {hasta}; a partir d’aquí, menys). Va sobre la Base: {base} al mes i {usuario} per usuari del programa. Sense impostos i amb pagament anual; la implantació va a part.',
      },
      preguntas: [
        { p: 'El portal de l’empleat es paga a part?', r: 'No. Amb Recursos humans ja hi va inclòs. També es pot contractar sol, sense la resta del programa.' },
        { p: 'Puc portar les nòmines de diverses empreses?', r: 'Sí. Totes a la mateixa instal·lació, cadascuna aïllada de les altres i amb els seus usuaris i permisos.' },
        { p: 'On són les dades de la meva plantilla?', r: 'A la teva empresa, en un servidor o un NAS. Els documents de les persones es llegeixen amb una IA que funciona en un equip teu.' },
        { p: 'Qui el fa servir?', r: 'Va néixer gestionant cada dia un obrador amb botigues d’Andorra.' },
      ],
    },
    contabilidad: {
      enlace: 'Programa de comptabilitat i ERP per a Andorra',
      titulo: 'ERP i programa de comptabilitat per a Andorra · Synentor',
      descripcion: 'ERP per a empreses d’Andorra: comptabilitat amb el pla comptable andorrà, IGI, bancs, compres, vendes i nòmines en un sol programa. Preu públic.',
      encabezado: 'Programa de comptabilitat i ERP per a Andorra.',
      entrada: 'Comptabilitat amb el pla comptable andorrà, IGI, bancs, compres i vendes en un sol programa. Comences pel que necessites i afegeixes mòduls quan et facin falta.',
      bloques: [
        {
          t: 'Comptabilitat andorrana de sèrie',
          p: 'El pla comptable d’Andorra ja ve posat; no cal adaptar el d’un altre país.',
          puntos: [
            'Pla comptable andorrà oficial.',
            'Revisió automàtica cada nit d’assentaments i factures, amb la prova de cada avís.',
            'Comprovació contra el teu programa anterior en començar.',
            'Diverses empreses en una sola instal·lació, cadascuna aïllada.',
          ],
        },
        {
          t: 'IGI i impostos d’Andorra',
          p: 'Amb el mòdul Fiscal, els impostos surten de les mateixes dades amb què treballes.',
          puntos: [
            'IGI amb l’esborrany del Model 900, quadrat amb les factures.',
            'Impost de societats i impresos de la DTF.',
            'Calendari fiscal amb avís abans de cada termini.',
            'Llista de comprovació abans de presentar.',
          ],
        },
        {
          t: 'Bancs conciliats',
          p: 'Carregues l’extracte i el programa et proposa amb què casa cada moviment.',
          puntos: [
            'Norma 43, OFX, MT940, CAMT.053, CSV o Excel.',
            'La conciliació aprèn del que classifiques.',
            'Tu ho confirmes; res no es dona per bo sense tu.',
          ],
        },
        {
          t: 'Compres i vendes, al mateix lloc',
          p: 'Amb els mòduls de Compres i Vendes, la factura no es tecleja dues vegades.',
          puntos: [
            'Les factures dels proveïdors arriben per correu o en una carpeta i es llegeixen soles.',
            'Comandes i albarans casats amb la factura abans de pagar.',
            'Pressupostos amb acceptació i signatura en línia, i factures amb l’IGI.',
          ],
        },
      ],
      precio: {
        t: 'Quant costa',
        p: 'La Base, amb la comptabilitat, els bancs i els informes, costa {base} al mes per empresa i {usuario} per usuari. Cada mòdul se suma a part: Fiscal, {fiscal}; Compres, {compras}; Vendes i CRM, {ventas}. Sense impostos i amb pagament anual; la implantació va a part.',
      },
      preguntas: [
        { p: 'He de contractar l’ERP sencer?', r: 'No. Es comença per la Base i s’hi afegeixen només els mòduls que facis servir. La calculadora et dona el total al moment.' },
        { p: 'Podeu portar la meva comptabilitat anterior?', r: 'Sí. Importem el diari, els majors i les sumes i saldos del teu programa anterior, comprovats.' },
        { p: 'És un programa al núvol?', r: 'S’instal·la a la teva empresa, en un servidor o un NAS, i es fa servir des del navegador.' },
        { p: 'Només vull fer factures. Em serveix?', r: 'Per a això tens Synentor Facturació, un programa a part i més senzill, en línia i amb l’IGI.' },
      ],
    },
    tesoreria: {
      enlace: 'Programa de tresoreria i cobraments per a Andorra',
      titulo: 'Programa de tresoreria i cobraments, Andorra · Synentor',
      descripcion: 'Previsió de caixa a 13 setmanes, reclamació de factures vençudes i tancament de cada mes, al programa on portes la comptabilitat. Per a Andorra.',
      encabezado: 'Programa de tresoreria i cobraments per a empreses d’Andorra.',
      entrada: 'Mira si arribaràs a pagar les nòmines, la CASS i els impostos de les pròximes setmanes, a quins clients toca reclamar avui i què falta per tancar el mes. Surt de la teva comptabilitat i dels teus bancs, sense fulls de càlcul a part.',
      bloques: [
        {
          t: 'La caixa de les pròximes 13 setmanes',
          p: 'Setmana a setmana, el que entra i el que surt, a partir del saldo del teu extracte.',
          puntos: [
            'Factures de proveïdors, nòmines, CASS, impostos i cobraments de clients.',
            'Tres escenaris: pessimista, base i optimista, amb els seus supòsits a la vista.',
            'Si una setmana falten diners, un pla: quins cobraments reclamar, quins pagaments ajornar i què cobrir amb una pòlissa que ja tinguis.',
            'Tu acceptes o descartes cada proposta. El programa no mou diners.',
          ],
        },
        {
          t: 'Cobrar el que et deuen',
          p: 'La llista de clients a qui toca reclamar avui, amb el text ja preparat.',
          puntos: [
            'Avisos per correu segons el temps que fa que va vèncer la factura, que revises abans d’enviar.',
            'Després, trucada i carta: el text surt amb totes les factures vençudes.',
            'Cada pas queda apuntat: què es va fer, quan i quant es devia aquell dia.',
            'Un límit de crèdit per client, que avisa abans de servir una altra comanda.',
          ],
        },
        {
          t: 'Els bancs, casats',
          p: 'Sense l’extracte al dia, cap previsió serveix.',
          puntos: [
            'Extractes de qualsevol banc: Norma 43, OFX, MT940, CAMT.053, CSV o Excel.',
            'El programa proposa amb què casa cada moviment i tu ho confirmes.',
            'Fitxer SEPA per cobrar rebuts domiciliats al teu banc.',
          ],
        },
        {
          t: 'El mes, tancat i signat',
          p: 'Cada nit es prepara la llista del que falta, per no descobrir-ho tot l’últim dia.',
          puntos: [
            'Cinc comprovacions: assentaments, bancs, amortitzacions, periodificacions i provisions.',
            'Una persona revisa i aprova cadascuna.',
            'Amb el mes tancat, els seus assentaments no es poden canviar.',
            'Per reobrir-lo cal escriure el motiu, i queda registrat.',
          ],
        },
      ],
      precio: {
        t: 'Quant costa',
        p: 'La previsió, els bancs i el tancament van a la Base: {base} al mes per empresa i {usuario} per usuari. El cobrament a clients demana Vendes i CRM, {ventas}. La previsió és més completa amb les factures de Compres, {compras}, i amb les nòmines de Recursos humans, des de {rrhh}. Sense impostos i amb pagament anual; la implantació va a part.',
      },
      preguntas: [
        { p: 'La previsió endevina les meves vendes?', r: 'No. Fa servir les factures i les obligacions que ja tens i el ritme de vendes del teu extracte. Els escenaris canvien els supòsits, i els veus escrits al costat.' },
        { p: 'S’envien reclamacions sense que jo ho sàpiga?', r: 'D’entrada, no: revises i aproves cada correu. Si vols, gerència pot permetre que el programa n’enviï algunes sense esperar la teva aprovació, amb el límit que triï.' },
        { p: 'Synentor envia les cartes o porta el deute al jutjat?', r: 'No. Prepara el text i guarda la prova de cada pas. La carta l’envies tu, i si cal anar al jutjat ho decideixes amb el teu advocat.' },
        { p: 'Es connecta sol amb el meu banc?', r: 'No. Carregues l’extracte que descarregues de la teva banca en línia, i el programa fa la resta.' },
      ],
    },
    gestorias: {
      enlace: 'Programari per a gestories d’Andorra',
      titulo: 'Programari per a gestories d’Andorra · Synentor',
      descripcion: 'Comptabilitat, IGI i nòmines de totes les empreses dels teus clients en una sola instal·lació, amb un panell del despatx. Per a gestories d’Andorra.',
      encabezado: 'Programari per a gestories i despatxos d’Andorra.',
      entrada: 'Porta totes les empreses dels teus clients en una sola instal·lació, sense barrejar-ne les dades. Comptabilitat, impostos i nòmines, amb el pla comptable, l’IGI i la CASS d’Andorra.',
      bloques: [
        {
          t: 'Tots els clients, a la vista',
          p: 'Un panell del despatx per saber per on començar cada matí.',
          puntos: [
            'Panell amb totes les empreses client.',
            'Safata d’excepcions: el que necessita que algú s’ho miri.',
            'Cada empresa, aïllada de les altres, amb els seus usuaris i permisos.',
            'Canvies d’empresa sense sortir del programa.',
          ],
        },
        {
          t: 'Menys teclejar factures',
          p: 'El temps del despatx se’n va copiant dades. Aquesta part la fa el programa i tu la revises.',
          puntos: [
            'Les factures de proveïdor es llegeixen soles i queden en esborrany.',
            'El proveïdor es dona d’alta sol si no existeix, sense duplicats per NRT o IBAN.',
            'Avís de factures duplicades o anòmales.',
            'Extractes de qualsevol banc amb la conciliació proposada.',
          ],
        },
        {
          t: 'Impostos i nòmines d’Andorra',
          p: 'Inclosos al paquet, per a totes les empreses que portis.',
          puntos: [
            'IGI amb l’esborrany del Model 900 i impost de societats.',
            'Calendari fiscal amb avís abans de cada termini.',
            'Nòmina amb la CASS i l’IRPF andorrà.',
            'Portal de l’empleat per a les plantilles dels teus clients.',
          ],
        },
      ],
      precio: { t: 'Quant costa', p: 'El preu depèn de les empreses que portis, els usuaris del despatx i les nòmines. La resta va inclosa al paquet.' },
      preguntas: [
        { p: 'Les dades dels meus clients es barregen?', r: 'No. Cada empresa està aïllada de les altres, i tu decideixes quin usuari veu quina.' },
        { p: 'Puc passar les meves empreses a poc a poc?', r: 'Sí. Pots començar amb unes quantes i afegir la resta quan vulguis.' },
        {
          p: 'Té permanència?',
          r: 'El paquet va amb pagament anual: el compromís és de {permanencia} mesos i es renova sol cada any. Per donar-te de baixa, avisa {avisoBaja} dies abans de la renovació.',
        },
        { p: 'Què passa amb les dades si ho deixo?', r: 'En acabar, et lliurem l’arxiu amb les dades de les empreses que portis.' },
        { p: 'I si porto moltes més empreses?', r: 'A partir de {max} empreses et fem una proposta a mida.' },
      ],
    },
    talleres: {
      enlace: 'Programa per a tallers d’Andorra',
      titulo: 'Programa per a tallers d’Andorra: TORKAI · Synentor',
      descripcion: 'TORKAI, el programa per a tallers mecànics i de planxa d’Andorra: ordres, pressupostos, planificació, recanvis i sinistres. Busquem tallers per començar.',
      encabezado: 'Programa per a tallers mecànics i de planxa d’Andorra.',
      entrada: 'TORKAI porta el taller des que entra el cotxe fins que es lliura. El programa està fet i provat amb dades d’exemple. Ara busquem tallers per començar a fer-lo servir de debò.',
      bloques: [
        {
          t: 'Del cotxe que entra al lliurament',
          p: 'Cada reparació en un sol lloc, sense tornar a escriure res.',
          puntos: [
            'Recepció amb fotos, llista de danys i signatura del client.',
            'Pressupostos que el client accepta partida a partida.',
            'Ordres de treball amb peces, temps i qui ha fet cada cosa.',
            'Un enllaç perquè el client segueixi la seva reparació.',
          ],
        },
        {
          t: 'El dia organitzat',
          p: 'Qui fa què, en quin lloc i a quina hora.',
          puntos: [
            'Planificació de cites per mecànic i lloc de treball.',
            'Fitxatge de cada operació des del mòbil.',
            'Rendibilitat de cada ordre: peces, hores i marge.',
          ],
        },
        {
          t: 'Planxa, pintura i companyies',
          p: 'El que paga la companyia i el que paga el client, cada cosa pel seu costat.',
          puntos: [
            'Expedient del sinistre amb perit, pòlissa i franquícia.',
            'Acceptació i cobrament separats de la companyia i del client.',
            'Torns de cabina i assecatge.',
          ],
        },
        {
          t: 'Recanvis i magatzem',
          p: 'El que has demanat, a qui i a quin preu.',
          puntos: [
            'Fitxa de cada proveïdor amb les seves condicions i compres.',
            'Magatzem, reposició i comanda setmanal.',
            'Albarans de proveïdor llegits des d’una foto.',
            'Hotel de pneumàtics.',
          ],
        },
      ],
      precio: {
        t: 'Quant costa',
        p: 'Un taller mecànic o de planxa paga {torkaiUna} al mes. Si fas les dues coses, {torkaiDos}. Els dos preus són per a un taller amb fins a {torkaiUsuarios} usuaris, sense impostos. Les condicions per començar s’acorden amb tu.',
      },
      boton: 'El vull veure per al meu taller',
      preguntas: [
        { p: 'Ja el fa servir algun taller?', r: 'Encara no. Està provat amb dades d’exemple, i per això busquem tallers amb qui començar i ajustar-lo.' },
        { p: 'Què li falta?', r: 'Els avisos per WhatsApp, SMS i correu, el pagament per enllaç i el catàleg de recanvis estan preparats, però cal contractar cada servei. La facturació amb impostos d’Andorra es revisa amb la teva gestoria abans de començar.' },
        { p: 'Serveix per a motos i autocaravanes?', r: 'Sí. Cada tipus de vehicle té els seus temps i els seus llocs de treball, i les autocaravanes porten la seva pròpia llista de revisió.' },
        { p: 'En quins idiomes està?', r: 'En català, castellà, francès i portuguès.' },
      ],
    },
    consultoria: {
      enlace: 'Consultoria d’IA per a empreses d’Andorra',
      titulo: 'Consultoria d’IA per a empreses d’Andorra · Synentor',
      descripcion: 'Consultoria d’intel·ligència artificial a Andorra: diagnòstic, formació, assistents i automatitzacions per a la teva empresa. Amb preus de partida públics.',
      encabezado: 'Consultoria d’intel·ligència artificial per a empreses d’Andorra.',
      entrada: 'T’ajudem a saber on t’estalvia feina la IA i a posar-la en marxa. Pots començar per una cosa petita, sense canviar de programa.',
      bloques: [
        {
          t: 'Saber per on començar',
          p: 'Abans de gastar, convé veure què val la pena a la teva empresa.',
          puntos: [
            'Diagnòstic exprés de la teva empresa.',
            'Full de ruta amb les oportunitats ordenades.',
            'Prova pilot d’un cas concret abans de decidir.',
          ],
        },
        {
          t: 'El teu equip, preparat',
          p: 'L’eina serveix si la gent la sap fer servir.',
          puntos: [
            'Taller per a direcció.',
            'Formació pràctica en IA generativa per a equips.',
            'Normes internes d’ús de la IA.',
          ],
        },
        {
          t: 'Menys feina repetitiva',
          p: 'El que avui es copia a mà o es contesta una vegada i una altra.',
          puntos: [
            'Lectura de factures, albarans i altres documents.',
            'Classificació del correu amb respostes preparades per revisar.',
            'Assistents per al web, WhatsApp i el telèfon.',
            'Cercador sobre els documents de la teva empresa.',
          ],
        },
        {
          t: 'Amb les teves dades protegides',
          p: 'La protecció de dades es mira al principi, no al final.',
          puntos: [
            'IA privada, en un servidor propi o a Andorra.',
            'Protecció de dades del projecte, amb la llei andorrana i l’RGPD.',
            'Adequació al Reglament europeu d’IA.',
          ],
        },
      ],
      precio: {
        t: 'Quant costa',
        p: 'El diagnòstic exprés costa des de {iaDiagnostico}; la formació, des de {iaFormacion}; i una automatització, des de {iaAutomatizacion} més una quota des de {iaAutomatizacionCuota} al mes. Són preus per a una microempresa, sense impostos. Si la teva empresa és més gran o la feina és a mida, et fem un pressupost.',
      },
      boton: 'Explica’ns el teu cas',
      preguntas: [
        { p: 'He de contractar el vostre programa?', r: 'No. La consultoria es contracta a part i pot treballar amb els programes que ja fas servir.' },
        { p: 'Les meves dades surten de l’empresa?', r: 'Depèn de la feina. Si no vols que en surtin, es pot muntar una IA privada en un servidor teu o a Andorra.' },
        { p: 'La IA decideix sola?', r: 'Tu decideixes què fa sola i què ha de revisar una persona. En factures o respostes a clients, el més normal és començar revisant-ho tot.' },
        { p: 'I si no sé què necessito?', r: 'Per a això hi ha el diagnòstic exprés: mirem com treballes i et diem què val la pena i què no.' },
      ],
    },
  },
};
