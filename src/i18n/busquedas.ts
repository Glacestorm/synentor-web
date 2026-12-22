// Páginas por búsqueda (22/12/2026, encargo de Carlos «quiero elevar mi SEO»): una página por cada cosa que una empresa de
// Andorra busca en Google y que Synentor resuelve HOY. En Servicios todo va junto, y quien busca «programa de nóminas» no nos
// encontraba. Reglas: solo lo que la web ya da por disponible en Andorra (src/i18n/incluye.ts), ningún importe a mano (van
// como {marcadores} de la tarifa) y nada de porcentajes ni plazos legales. En catalán y castellano, los idiomas en que busca
// una empresa del país; en los demás idiomas, el selector lleva a Servicios.
// Talleres (TORKAI; gerencia, 22/12/2026: publicar con precio, buscando el primer taller): es un programa aparte. Solo lo que
// está hecho sin depender de terceros, y se dice lo que falta y que ningún taller lo usa todavía.
import type { Idioma } from './idiomas';
import type { NombreIcono } from '../lib/iconos';

export const IDIOMAS_BUSQUEDA = ['ca', 'es'] as const satisfies readonly Idioma[];
export type IdiomaBusqueda = (typeof IDIOMAS_BUSQUEDA)[number];
export const BUSQUEDAS = ['nominas', 'contabilidad', 'gestorias', 'talleres'] as const;
export type Busqueda = (typeof BUSQUEDAS)[number];

export const TRAMO_BUSQUEDA: Record<Busqueda, Record<IdiomaBusqueda, string>> = {
  nominas: { ca: 'programa-nomines-andorra', es: 'programa-nominas-andorra' },
  contabilidad: { ca: 'programa-comptabilitat-erp-andorra', es: 'programa-contabilidad-erp-andorra' },
  gestorias: { ca: 'programari-gestories-andorra', es: 'software-gestorias-andorra' },
  talleres: { ca: 'programa-tallers-andorra', es: 'programa-talleres-andorra' },
};
export const ICONO_BUSQUEDA: Record<Busqueda, NombreIcono> = { nominas: 'rrhh', contabilidad: 'base', gestorias: 'multiempresa', talleres: 'implantacion' };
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
      descripcion: 'TORKAI, el programa para talleres mecánicos y de chapa de Andorra: órdenes, presupuestos, planning, recambios y siniestros. Buscamos el primer taller.',
      encabezado: 'Programa para talleres mecánicos y de chapa de Andorra.',
      entrada: 'TORKAI lleva el taller desde que entra el coche hasta que se entrega. El programa está hecho y probado con datos de ejemplo. Ahora buscamos el primer taller que lo use de verdad.',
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
        p: 'Un taller mecánico o de chapa paga {torkaiUna} al mes. Si haces las dos cosas, {torkaiDos}. Los dos precios son para un taller con hasta {torkaiUsuarios} usuarios, sin impuestos. Las condiciones del primer taller se acuerdan contigo.',
      },
      boton: 'Quiero ser el primer taller',
      preguntas: [
        { p: '¿Ya lo usa algún taller?', r: 'Todavía no. Está probado con datos de ejemplo, y por eso buscamos un primer taller con el que ponerlo a prueba y ajustarlo.' },
        { p: '¿Qué le falta?', r: 'Los avisos por WhatsApp, SMS y correo, el pago por enlace y el catálogo de recambios están preparados, pero necesitan contratar cada servicio. La facturación con impuestos de Andorra se revisa con tu gestoría antes de empezar.' },
        { p: '¿Sirve para motos y autocaravanas?', r: 'Sí. Cada tipo de vehículo tiene sus tiempos y sus puestos, y las autocaravanas llevan su propia lista de revisión.' },
        { p: '¿En qué idiomas está?', r: 'En catalán, castellano, francés y portugués.' },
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
      descripcion: 'TORKAI, el programa per a tallers mecànics i de planxa d’Andorra: ordres, pressupostos, planificació, recanvis i sinistres. Busquem el primer taller.',
      encabezado: 'Programa per a tallers mecànics i de planxa d’Andorra.',
      entrada: 'TORKAI porta el taller des que entra el cotxe fins que es lliura. El programa està fet i provat amb dades d’exemple. Ara busquem el primer taller que el faci servir de debò.',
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
        p: 'Un taller mecànic o de planxa paga {torkaiUna} al mes. Si fas les dues coses, {torkaiDos}. Els dos preus són per a un taller amb fins a {torkaiUsuarios} usuaris, sense impostos. Les condicions del primer taller s’acorden amb tu.',
      },
      boton: 'Vull ser el primer taller',
      preguntas: [
        { p: 'Ja el fa servir algun taller?', r: 'Encara no. Està provat amb dades d’exemple, i per això busquem un primer taller amb qui posar-lo a prova i ajustar-lo.' },
        { p: 'Què li falta?', r: 'Els avisos per WhatsApp, SMS i correu, el pagament per enllaç i el catàleg de recanvis estan preparats, però cal contractar cada servei. La facturació amb impostos d’Andorra es revisa amb la teva gestoria abans de començar.' },
        { p: 'Serveix per a motos i autocaravanes?', r: 'Sí. Cada tipus de vehicle té els seus temps i els seus llocs de treball, i les autocaravanes porten la seva pròpia llista de revisió.' },
        { p: 'En quins idiomes està?', r: 'En català, castellà, francès i portuguès.' },
      ],
    },
  },
};
