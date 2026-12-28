// Textos en castellano. Mismas claves que el catalán (lo comprueba pruebas/textos.test.ts) y las mismas reglas.
import { AGENDA } from '../../datos/agenda';
import type { Textos } from './ca';

export const es: Textos = {
  meta: {
    marca: 'Synentor',
    lema: 'Tu empresa, conectada.',
    descripcion:
      'Consultoría de IA y ventas con software propio hecho en Andorra: Synentor Suite ERP-CRM multiempresa, MUV y trabajos de IA a medida.',
  },
  nav: {
    inicio: 'Inicio',
    servicios: 'Servicios',
    facturacion: 'Facturación',
    precios: 'Precios',
    contacto: 'Contacto',
    demo: 'Pide una demostración',
    entrar: 'Entrar',
    idioma: 'Idioma',
    menu: 'Menú',
    saltar: 'Ir al contenido',
  },
  franjaIdioma: {
    idioma: 'español',
    texto: '¿Quieres ver esta página en {idioma}?',
    aceptar: 'Sí, cambiar',
    cerrar: 'No, gracias',
  },
  pie: {
    empresa: 'Empresa',
    legal: 'Legal',
    avisoLegal: 'Aviso legal',
    privacidad: 'Privacidad',
    cookies: 'Cookies',
    estadisticas: 'Estadísticas de visitas sin cookies (Cloudflare Web Analytics).',
    linkedin: 'Synentor en LinkedIn (se abre en una pestaña nueva)',
  },
  cookiesAviso: {
    titulo: 'Cookies',
    aviso: '{empresas} usan cookies para {finalidades}. Solo se activan si las aceptas. Puedes rechazarlas o elegirlas, y cambiarlo cuando quieras con el botón de cookies. Los datos pueden salir de Andorra y de la Unión Europea.',
    y: ' y ',
    politica: 'Política de cookies',
    aceptar: 'Aceptar todas',
    rechazar: 'Rechazar todas',
    configurar: 'Configurar',
    guardar: 'Guardar mi elección',
    siempre: 'Siempre activas',
    flotante: 'Configuración de cookies',
    necesarias: { nombre: 'Necesarias', texto: 'El idioma que eliges (cookie «lang», 1 año), tu decisión sobre las cookies («synentor_consentimiento», 12 meses) y la verificación antirrobots del formulario de contacto (Cloudflare). No se pueden desactivar.' },
    estadisticas: { nombre: 'Estadísticas', texto: 'Qué páginas se visitan y cómo se navega, para mejorar la web. Clarity graba la sesión con lo que se escribe tapado.', finalidad: 'medir las visitas' },
    publicidad: { nombre: 'Publicidad', texto: 'Para mostrar anuncios de Synentor a quien ya ha visitado la web y saber si funcionan.', finalidad: 'mostrarte anuncios de Synentor en otras webs' },
    herramientas: {
      ga4: 'Google Analytics (Google): cookies «_ga», hasta 13 meses.',
      clarity: 'Microsoft Clarity (Microsoft): cookies «_clck», 1 año, y «_clsk», 1 día.',
      metaPixel: 'Píxel de Meta (Meta Platforms): cookie «_fbp», 90 días, y las de Meta en su dominio.',
      linkedin: 'LinkedIn Insight Tag (LinkedIn): cookies de LinkedIn en su dominio, hasta 1 año.',
    },
  },
  estados: {
    disponible: 'Disponible',
    inminente: 'En desarrollo inminente',
    a_medida: 'A medida',
    inminenteLargo: 'En desarrollo inminente y adaptación a medida del cliente',
  },
  inicio: {
    titulo: 'Consultoría de IA y ERP-CRM en Andorra, España y Europa',
    descripcion:
      'ERP-CRM multiempresa hecho en Andorra, MUV y consultoría de IA y ventas para Andorra, España y Europa. Mira qué está disponible en tu país, módulo a módulo.',
    portada: {
      antetitulo: 'Consultoría de IA y ventas · Software propio hecho en Andorra',
      titulo: 'Tu empresa, conectada.',
      subtitulo:
        'Contabilidad, nóminas, compras, ventas y trámites en un solo lugar. Con una IA que hace el trabajo repetitivo y una consultoría que te acompaña.',
      botonDemo: 'Pide una demostración',
      botonPrecio: 'Calcula tu precio',
      nota: 'Desde {base} al mes por empresa · {usuario} por usuario · sin impuestos',
      animacion: { pausa: 'Detener la animación', reanuda: 'Reanudar la animación' },
      nodos: { compras: 'Compras', ventas: 'Ventas y CRM', rrhh: 'RRHH', contabilidad: 'Contabilidad', bancos: 'Bancos', muv: 'MUV' },
    },
    problema: {
      titulo: 'Demasiados programas. Demasiadas hojas de cálculo. Demasiado trabajo repetido.',
      puntos: [
        'Facturas que alguien tiene que teclear una a una.',
        'Nóminas y CASS que dependen de una sola persona.',
        'Bancos que no cuadran hasta final de mes.',
        'Leyes que cambian en el BOPA sin que te enteres.',
      ],
      cierre: 'Synentor lo pone todo en el mismo sitio y hace por ti el trabajo que se repite.',
    },
    pilares: {
      titulo: 'Tres maneras de hacer crecer tu empresa',
      suite: {
        titulo: 'Synentor Suite ERP-CRM',
        texto:
          'La gestión entera de la empresa, hecha para Andorra: contabilidad con el plan andorrano, tesorería, compras, ventas y CRM, recursos humanos, fiscal y jurídico.',
      },
      muv: {
        titulo: 'MUV',
        texto:
          'El cerebro operativo de la empresa: mapas de conocimiento, tareas con responsables, fechas y dependencias, y una IA privada que funciona en tu oficina.',
      },
      consultoria: {
        titulo: 'Consultoría de IA y ventas',
        texto: 'Diagnóstico, formación, asistentes y automatizaciones. Y trabajos de IA a medida, según tu presupuesto.',
      },
      mas: 'Descúbrelo',
    },
    ciberseguridad: {
      etiqueta: 'En breve disponible',
      titulo: 'Ciberseguridad, dentro de tu programa',
      texto: 'Contraseñas filtradas, accesos raros, simulacros de correos falsos e incidentes con sus plazos legales. Y criptografía poscuántica, en desarrollo.',
      mas: 'Mira qué ganas',
    },
    rrhh: {
      titulo: 'Recursos humanos de Andorra, de verdad.',
      texto:
        'Ficha, contratos, alta en la CASS, nómina e IRPF andorrano, vacaciones, horarios, fichaje con portal del empleado y finiquitos. Todo conectado con la contabilidad.',
      puntos: [
        'Los documentos de las personas se leen con una IA que funciona en tus instalaciones.',
        'Lectura de los documentos de identidad para rellenar la ficha en segundos.',
        'Cada cambio queda registrado.',
      ],
      espana:
        'En España: nómina y lectura de convenios colectivos del registro oficial (REGCON y BOE), en desarrollo inminente y adaptación a medida del cliente.',
      dato:
        'En el obrador donde nació, al segundo mes casi 8 de cada 10 personas que trabajaron el mes entero ya fichaban desde el portal del empleado.',
      cifra: {
        etiqueta: 'fichaban desde el portal del empleado',
        texto: '{fichan} de las {total} personas que trabajaron el mes entero ({mes}), en el obrador donde nació Synentor.',
        fuente: 'Dato medido: recuento en la base del programa, sin datos de personas.',
      },
    },
    multiempresa: {
      titulo: 'Muchas empresas. Una sola instalación.',
      texto:
        'Cada empresa, aislada de las demás, con sus usuarios y permisos. Ideal para grupos y gestorías: cambias de empresa en un momento.',
      puntos: ['Pagas por empresa y por usuario, no por cada persona de la plantilla.', '{usuario} por usuario al mes, desde el primero.', 'Empresa adicional: {empresaAdicional} al mes.'],
    },
    ia: {
      titulo: 'Tu IA, en tu casa.',
      texto:
        'Las facturas de los proveedores y los documentos de las personas se leen con una IA que funciona en un equipo de tu empresa. Esos documentos no salen a la nube.',
    },
    compras: {
      titulo: 'Las facturas se leen solas.',
      texto:
        'Envíalas por correo o déjalas en una carpeta: Synentor las lee, da de alta al proveedor si hace falta y prepara el borrador para que solo tengas que revisarlo.',
      pasos: ['Factura por correo', 'La IA la lee', 'Borrador para revisar', 'Contabilizada'],
    },
    bancos: {
      titulo: 'Cualquier banco, conciliado.',
      texto: 'Norma 43, OFX, MT940, CAMT.053, CSV o Excel: Synentor lee el extracto y te propone la conciliación.',
      pasos: ['Extracto del banco', 'Movimientos leídos', 'Conciliación propuesta', 'La confirmas'],
    },
    juridico: {
      titulo: 'La ley andorrana, vigilada.',
      texto:
        'Vigilancia del BOPA, trámites oficiales con sus plazos, juntas de socios y prevención del blanqueo para sujetos obligados.',
    },
    historia: {
      titulo: 'Nace dentro de una empresa real.',
      texto:
        'Synentor no es una maqueta: nació gestionando cada día una empresa andorrana, un obrador con tiendas. Cada pantalla se ha hecho resolviendo un problema de verdad.',
      fundador: {
        titulo: '37 años de experiencia en banca.',
        texto: 'El fundador de Synentor trabajó 37 años en el sector bancario. Hoy pone esa experiencia al servicio de tu empresa.',
      },
    },
    precio: {
      titulo: 'Un precio claro, sin sorpresas.',
      texto: 'Elige los módulos que necesitas y mira el total al momento. Los que van juntos se añaden solos.',
      boton: 'Calcula tu precio',
    },
    final: {
      titulo: 'Hablemos de tu empresa.',
      texto: 'Te enseñamos Synentor con casos como el tuyo y te decimos, sin compromiso, por dónde empezaríamos.',
      boton: 'Pide una demostración',
    },
  },
  contacto: {
    titulo: 'Contacto: pide una demostración · Synentor',
    descripcion: 'Escríbenos y te respondemos en un día laborable, de lunes a viernes de 9:00 a 18:00. Estamos en Les Escaldes-Engordany (Andorra).',
    encabezado: 'Hablemos.',
    entrada: 'Cuéntanos qué necesitas. Te respondemos en un día laborable, de lunes a viernes de 9:00 a 18:00 (hora de Andorra).',
    datos: 'Datos de contacto',
    correo: 'Correo',
    telefono: 'Teléfono',
    direccion: 'Dirección',
    horario: 'Horario',
    horarioTexto: 'De lunes a viernes, de 9:00 a 18:00 (hora de Andorra)',
    despues: {
      titulo: 'Qué pasa después',
      pasos: [
        'Recibimos tu mensaje en el correo de la empresa.',
        'Te respondemos en un día laborable.',
        'Si lo quieres, te preparamos una propuesta por escrito.',
      ],
    },
    formulario: {
      titulo: 'Envíanos un mensaje',
      nombre: 'Nombre',
      correo: 'Correo electrónico',
      empresa: 'Empresa',
      telefono: 'Teléfono',
      asunto: 'Asunto',
      asuntos: {
        informacion: 'Información general',
        demostracion: 'Pedir una demostración',
        facturacion: 'Synentor Facturación: información o demo',
        pedido: 'Solicitud de pedido',
        centralita: 'Centralita con IA para consultorios',
        precios: 'Precios y presupuesto',
        consultoria: 'Consultoría de IA y ventas',
        muv: 'MUV',
        web: 'Diseño de páginas web',
        gestorias: 'Paquete para despachos y gestorías',
        otro: 'Otros',
      },
      mensaje: 'Mensaje',
      consentimiento: 'He leído la {politica} y acepto que uséis estos datos para responderme.',
      politica: 'política de privacidad',
      obligatorio: 'obligatorio',
      enviar: 'Enviar el mensaje',
      enviando: 'Enviando…',
      contador: '{n} de {max}',
      ok: 'Enviado. Te responderemos en un día laborable.',
      errores: {
        datos: 'Revisa los campos marcados: falta algún dato o no es válido.',
        robot: 'No hemos podido comprobar que no eres un robot. Vuelve a intentarlo.',
        envio: 'No se ha podido enviar ahora mismo.',
        red: 'No hay conexión.',
      },
      alternativa: 'Escríbenos directamente a {correo}.',
      sinJs: 'Si el formulario no funciona, escríbenos a {correo}.',
    },
  },
  servicios: {
    titulo: 'ERP-CRM, IA y webs en Andorra, España y Europa · Synentor',
    descripcion:
      'Synentor Suite ERP-CRM módulo a módulo y qué está disponible en Andorra, España y Europa. MUV, consultoría de IA y ventas, energía, migraciones y webs.',
    encabezado: 'Programa de gestión, IA y webs, sin letra pequeña.',
    entrada:
      'Software propio y consultoría. En cada módulo te decimos si funciona hoy en tu país, si está en desarrollo inminente o si se adapta a medida.',
    columnas: { andorra: 'Andorra', espana: 'España', otros: 'Portugal, Francia, Italia y Alemania' },
    suite: {
      titulo: 'Synentor Suite ERP-CRM',
      texto: 'La gestión de la empresa en un solo lugar. Pagas por empresa y por los módulos que uses.',
      requiere: 'Requiere {modulo}',
      idiomaPrograma:
        'Las pantallas del programa están en castellano y catalán. Otros idiomas, en desarrollo inminente y adaptación a medida del cliente.',
    },
    modulos: {
      base: {
        nombre: 'Synentor Base',
        texto:
          'El motor multiempresa: usuarios y permisos, copias de seguridad, IA local, entrada única de documentos, maestros, ficha de empresa y libro de actos, contabilidad con el plan andorrano, tesorería y conciliación bancaria, cuadro de mando e informes.',
      },
      compras: {
        nombre: 'Compras inteligentes',
        texto:
          'Las facturas de los proveedores llegan por correo o en una carpeta y se leen solas: alta del proveedor si hace falta y borrador para revisar.',
      },
      ventas_crm: {
        nombre: 'Ventas y CRM',
        texto: 'Clientes, proyectos, contactos, mapa comercial y registro de facturas emitidas con el IGI.',
      },
      rrhh: {
        nombre: 'Recursos humanos y nóminas',
        texto:
          'Ficha, contratos, alta en la CASS, nómina e IRPF andorrano, vacaciones, horarios, fichaje, portal del empleado y finiquitos.',
      },
      fiscal: { nombre: 'Fiscal', texto: 'IGI, impuesto de sociedades, presentaciones e impresos de la DTF. Funciona solo con la Base; con Compras y Ventas, el IGI se cuadra con las facturas.' },
      juridico: {
        nombre: 'Jurídico y trámites',
        texto: 'Vigilancia del BOPA, trámites oficiales con sus plazos, expedientes y juntas de socios. El libro de actos societarios va en la Base.',
      },
      pbc: {
        nombre: 'Prevención del blanqueo',
        texto: 'El dosier de cada cliente para los sujetos obligados: cuestionarios, modelo de riesgo, decisiones y comunicaciones a la UIFAND.',
      },
      productos: { nombre: 'Productos, escandallos y stock', texto: 'Productos, recetas con su coste y stock.' },
      costes: {
        nombre: 'Control de costes de compra',
        texto: 'Comparador de precios por proveedor y artículo, control del pedido y avisos de subidas. Con recetas, el coste de cada una; con el TPV, consumo teórico y margen por pieza.',
      },
      tpv: {
        nombre: 'TPV y caja',
        texto: 'Las ventas del TPV HIOPOS y la caja CashDro, cada día en la contabilidad. CashDro, en una sola empresa por instalación.',
      },
      electrica: {
        nombre: 'C. Eléctrica',
        texto:
          'Para asesores energéticos: expedientes, clientes, suministros y CUPS, facturas con su PDF, contratos y vencimientos, comparación con tu catálogo de tarifas, informe y propuesta en PDF, seguimiento del ahorro y portal del cliente. Mercado eléctrico español, tarifas de hasta 3 periodos.',
      },
    },
    costes: {
      titulo: 'Control de costes de compra',
      texto: 'Cada factura y cada albarán que llegan a Compras se convierten en información para comprar mejor. {precio} al mes, como complemento de Compras.',
      puntos: [
        'Comparador de precios: cada línea se pasa a precio por kilo, litro o unidad, y por artículo ves qué proveedor sale más barato y cuánto te habrías ahorrado. Cada cifra abre su factura original.',
        'Cesta de compra: prepara pedidos en borrador al proveedor más barato.',
        'Historial de precios pagados, ofertas de tarifas de los proveedores y precios sospechosos.',
        'Descuentos de cada proveedor y control del pedido: lo pedido, lo recibido y lo facturado, contra el precio prometido.',
        'Avisos en el cuadro de mando cuando un proveedor sube un artículo un 8 % o más, cuando pagas más que a otro proveedor por lo mismo o cuando una factura supera el precio del pedido.',
      ],
      condicionesTitulo: 'Con recetas y TPV',
      condiciones: [
        'Con recetas (módulo Productos): el coste vivo de cada receta con los últimos precios pagados.',
        'Con recetas y el TPV conectado (hoy, HIOPOS): el consumo teórico frente a lo comprado y el margen por pieza.',
      ],
      nota: 'Cada descripción del proveedor se asocia una vez a su artículo. Los avisos se ven en el cuadro de mando; no llegan por correo.',
      enlace: 'Añádelo en la calculadora',
    },
    gestorias: {
      titulo: 'Paquete Despachos y gestorías',
      estado: 'Disponible en Andorra; en otros países, a medida',
      texto: 'Para despachos que llevan la contabilidad, los impuestos y las nóminas de las empresas de sus clientes, todo en una sola instalación.',
      precio: '{precio} al mes',
      puntos: [
        'Incluye Contabilidad, Compras con lectura de facturas, Ventas, Fiscal y Nóminas.',
        '{empresas} empresas cliente incluidas.',
        'Empresa cliente adicional: {empresa} al mes, hasta {max} empresas.',
        'Nóminas: {nomina} por persona y mes.',
        'Cada usuario del despacho: {usuario} al mes.',
        'Con más de {max} empresas, bajo propuesta.',
      ],
      ejemplo: 'Ejemplo: {empresasEj} empresas, {personasEj} personas y {usuariosEj} usuarios, {totalEj} al mes.',
      condiciones: 'Solo para despachos profesionales que llevan empresas de sus clientes. Para Andorra; en otros países, a medida. Sin impuestos, pago anual.',
      boton: 'Pide una propuesta',
    },
    muv: {
      titulo: 'MUV',
      texto:
        'El cerebro operativo de la empresa: mapas de conocimiento, tareas con responsables, fechas y dependencias, y una IA privada que funciona en tu oficina.',
      plazos:
        'Calcula plazos procesales y administrativos de España y de Andorra con sus calendarios oficiales y los convierte en tareas del mapa. Si la norma admite dos lecturas, enseña las dos y toma la fecha más temprana, y avisa si el calendario del año aún no se ha publicado.',
      familyOffices:
        'También para family offices: el mapa de cada familia en un solo sitio, con su patrimonio, sus sociedades, sus documentos, sus decisiones y lo que vence. Trae cinco plantillas de partida: mapa patrimonial, gobierno familiar y sucesión, operación de inversión, obligaciones y vencimientos, y alta de una familia. No valora carteras ni se conecta con bancos.',
      precio: 'Licencia por usuario y mes, con pago anual, desde el primer usuario: del 1.º al {hasta1}.º, {precio1}; del {desde2}.º al {hasta2}.º, {precio2}; del {desde3}.º al {hasta3}.º, {precio3}. Con más de {max} usuarios, a medida.',
      equipos: 'Equipos recomendados (pago único, precio orientativo): Básico, desde {basico}: no mueve la IA que redacta. Completo, desde {completo}: lleva tarjeta gráfica y mueve toda la IA. El precio final va en el presupuesto, con el del proveedor del día: la memoria y las tarjetas gráficas están subiendo.',
      enDesarrollo: 'Aún no tiene aplicación móvil: en desarrollo.',
    },
    consultoria: {
      titulo: 'Consultoría de IA y ventas',
      texto:
        'Somos una consultoría de IA y de ventas. Diagnóstico, formación, asistentes, automatizaciones y trabajos de IA a medida, según tu presupuesto.',
      categorias: {
        estrategia: 'Estrategia y diagnóstico',
        formacion: 'Formación',
        asistentes: 'Asistentes y atención al cliente',
        automatizacion: 'Automatización de procesos',
        documentos: 'Documentos y conocimiento',
        datos: 'Datos, analítica y previsión',
        medida: 'Desarrollo a medida',
        cumplimiento: 'Cumplimiento y gobernanza',
        soporte: 'Soporte y mantenimiento',
      },
      desde: 'desde {precio}',
      cuota: 'y desde {cuota} al mes',
      nota: 'Precios para una microempresa, sin impuestos (catálogo del {fecha}). Para empresas más grandes, según la propuesta.',
      medida: 'Trabajos de IA a medida: te hacemos el presupuesto.',
    },
    energia: {
      titulo: 'Energía',
      texto: 'Te ayudamos a pagar menos luz y a saber dónde se gasta cada kilovatio.',
      particulares: {
        titulo: 'Estudio de factura para particulares',
        texto: 'Revisamos tu factura y la potencia contratada por {precio}. Te lo devolvemos si no encontramos un ahorro de al menos {precio} al año.',
      },
      empresas: {
        titulo: 'Empresas (España)',
        texto:
          '{precio} por suministro, o a éxito: el {porcentaje} del ahorro comprobado de los 12 primeros meses. Sin ahorro, no cobramos. Tarifas de 6 periodos, hospitales y promotoras: a medida.',
      },
      comisiones: 'Hoy no cobramos ninguna comisión de ninguna comercializadora: te recomendamos lo que te conviene a ti.',
      monitorizacion: {
        titulo: 'Monitorización con Home Assistant y Grafana',
        texto: 'Medimos el consumo de cada cuadro eléctrico y lo ves en un panel. Los datos se quedan en un equipo en tu edificio.',
        vivienda: 'Vivienda o pequeño negocio (1 cuadro)',
        pyme: 'Pyme o comercio (hasta 6 cuadros)',
        edificio: 'Edificio, hotel o promotora',
        granConsumidor: 'Hospital o gran consumidor',
        instalacionDesde: 'Instalación desde {precio}',
        instalacionMedida: 'Instalación a medida',
        cuota: '{precio} al mes',
        cuotaDesde: 'desde {precio} al mes',
        incluye: 'La instalación incluye los medidores de esos puntos. La cuota incluye mantenimiento, copias, actualizaciones y un informe mensual.',
      },
      programa: '¿Eres asesor energético? Mira C. Eléctrica, en la Suite.',
    },
    migracion: {
      titulo: 'Migración y convivencia',
      texto: 'Traemos tus datos del programa anterior. Solo te prometemos lo que hoy se importa de verdad.',
      arranque: {
        nombre: 'Arranque',
        texto: 'Proveedores, empleados, productos y contactos desde CSV o Excel; extractos de cualquier banco (Norma 43, Excel, OFX, QIF, MT940, CAMT.053).',
        precio: '{precio}',
      },
      contabilidad: {
        nombre: 'Contabilidad anterior (Andorra)',
        texto: 'Diario, mayores y sumas y saldos, comprobados e incorporados; estados del 805-B; libro de facturas emitidas; facturas de proveedor en PDF.',
        precio: '{precio} el primer ejercicio y {adicional} cada uno más',
      },
      personal: {
        nombre: 'Personal (Andorra)',
        texto: 'Histórico de nóminas, cotizaciones de la CASS, vacaciones y horas.',
        precio: '{precio} hasta {personas} personas',
      },
      aMedida:
        'Lo demás (clientes, cobros y pagos pendientes, stock inicial, inmovilizado, conexión directa con otros programas): a medida.',
      garantia:
        'Garantía: si la migración contratada no está en marcha en {dias} días desde que nos das todos tus datos, el primer mes de cuota es gratis.',
      convivencia: {
        titulo: 'Convivencia con tu programa',
        texto:
          'Si quieres seguir con tu programa una temporada, cargamos cada mes lo que exporta: {puesta} de puesta en marcha y {cuota} al mes, hasta {cargas} cargas al mes. Una conexión directa, a medida.',
      },
    },
    portal: {
      titulo: 'Portal del empleado',
      texto: 'Nóminas, documentos, vacaciones, solicitudes, fichaje, perfil y certificados, desde cualquier navegador.',
      dato:
        'En el obrador donde nació, al segundo mes casi 8 de cada 10 personas que trabajaron el mes entero ya fichaban desde el portal. Sin papel y sin ningún fichaje a mano.',
      precio:
        'Solo, sin el resto del programa: {cuota} al mes hasta {personas} personas, {adicional} por persona más y {implantacion} de implantación.',
      incluido: 'Con Recursos humanos, ya va incluido.',
    },
    webs: {
      titulo: 'Páginas web',
      texto: 'Webs rápidas, en varios idiomas, con un formulario que envía de verdad y estadísticas sin cookies. Esta misma web la hemos hecho así.',
      esencial: { nombre: 'Web Esencial', texto: 'Una página de presentación, en 1 o 2 idiomas.' },
      profesional: { nombre: 'Web Profesional', texto: 'Hasta 6 páginas, 3 idiomas y posicionamiento básico.' },
      premium: {
        nombre: 'Web Premium',
        texto: 'Hasta 12 páginas, hasta 7 idiomas, diseño de marca y una calculadora o configurador a medida.',
      },
      desde: 'desde {precio}',
      tienda: 'Tienda en línea: a medida, según presupuesto.',
      extras: 'Página adicional, {pagina}; idioma adicional, {idioma} (la revisión nativa, aparte).',
      mantenimiento: 'Mantenimiento: {basico} al mes (1 hora de cambios) o {plus} al mes (3 horas e informe mensual de visitas).',
    },
    ciberseguridad: {
      etiqueta: 'En breve disponible',
      titulo: 'Ciberseguridad: Synentor Escudo',
      texto: 'La seguridad de tu empresa, dentro del mismo programa con el que la gestionas. Qué equipos y cuentas tienes, qué falla y qué hacer, explicado en palabras normales.',
      ventajasTitulo: 'Qué ganas',
      ventajas: [
        { titulo: 'Nada que instalar en los equipos', texto: 'Aprovecha lo que Synentor ya sabe: cuentas, doble factor, accesos y copias de seguridad. El resto lo apuntas en un inventario sencillo.' },
        { titulo: 'Contraseñas filtradas', texto: 'Comprueba si una contraseña ha salido en filtraciones conocidas sin enviarla: la contraseña no sale de tu navegador.' },
        { titulo: 'Accesos raros', texto: 'Un aviso cuando alguien entra en Synentor desde una red o un aparato nuevos, o fuera del horario.' },
        { titulo: 'Un equipo que no pica', texto: 'Simulacros de correos falsos y un curso para quien pulse el enlace. Los resultados se enseñan en conjunto.' },
        { titulo: 'Incidentes con los plazos a la vista', texto: 'Guía paso a paso y cuenta atrás de los avisos a la autoridad: 24 horas, 72 horas y un mes, según la ley andorrana (Llei 22/2022) y la directiva europea NIS2.' },
        { titulo: 'Pruebas para quien las pida', texto: 'Un PDF con lo que cumples y lo que falta, para tu aseguradora o tus clientes. Lo que no se sabe sale como «sin datos», nunca como bueno.' },
      ],
      nota: 'No sustituye al antivirus, y el PDF no es un certificado.',
      boton: 'Avísame cuando esté disponible',
      poscuantica: {
        etiqueta: 'En desarrollo',
        titulo: 'Criptografía poscuántica: protegidos también mañana.',
        texto: 'Los ordenadores cuánticos podrán romper parte del cifrado que hoy usa todo el mundo. La criptografía poscuántica usa algoritmos pensados para resistirlos, y la estamos preparando para el módulo de Ciberseguridad.',
        puntos: [
          { titulo: 'Por qué ahora', texto: 'Lo que hoy se roba cifrado se puede guardar y descifrar dentro de unos años. Esperar a que llegue el problema es llegar tarde.' },
          { titulo: 'Con normas públicas', texto: 'Partimos de los algoritmos que el NIST, el instituto de normas de Estados Unidos, publicó en 2024 (FIPS 203 y FIPS 204). Nada de cifrados inventados.' },
          { titulo: 'Primero, lo que tiene que durar', texto: 'La prioridad es la información que debe seguir protegida dentro de muchos años: contratos, nóminas y libros contables.' },
        ],
        nota: 'Synentor todavía no la incluye. Lo diremos aquí cuando funcione.',
      },
    },
    centralita: {
      titulo: 'Centralita con IA para consultorios',
      etiqueta: 'Próximamente',
      texto:
        'Una centralita que contesta las llamadas de los pacientes las 24 horas: reservas, anulaciones y cambios de cita, lista de espera y recordatorios. Siempre le dice al paciente que habla con una IA. Para consultorios médicos y clínicas dentales de Andorra y España.',
      boton: 'Quiero más información',
    },
    implantacion: {
      titulo: 'Implantación y soporte',
      texto: 'Instalamos, configuramos, cargamos los datos y formamos a tu equipo: {jornada} la jornada; la Suite, desde {minimo} jornadas.',
      soporte: 'Soporte por correo y teléfono, de lunes a viernes de 9:00 a 18:00 (hora de Andorra), con respuesta en un día laborable. Con la Suite, {horas} horas de soporte al mes incluidas (no se acumulan); cada hora de más, {hora} sin impuestos.',
    },
  },
  facturacion: {
    titulo: 'Programa de facturación para Andorra con IGI · Synentor',
    descripcion:
      'Facturación en línea para autónomos, pymes y empresas de Andorra: facturas con IGI, presupuestos, cobros, compras, bancos e informes.',
    antetitulo: 'Synentor Facturación',
    encabezado: 'Factura en Andorra sin complicarte.',
    entrada:
      'Un programa de facturación en línea, hecho para el IGI y el NRT: facturas, presupuestos, cobros, compras, bancos e informes, desde cualquier navegador.',
    solicitar: 'Solicitar información o demo',
    entrar: 'Entrar',
    entrarNota: 'Si ya eres cliente, entra en {url}.',
    sinDemo: 'La demostración te la hacemos nosotros: no hay una demo abierta al público.',
    paraQuien: {
      titulo: 'Para quién es',
      perfiles: [
        { t: 'Autónomos', p: 'Facturas y cobros en orden, y el IGI del trimestre preparado para tu gestoría, sin hojas de cálculo.' },
        { t: 'Pymes', p: 'Cada persona con su usuario y sus permisos, compras y gastos, bancos y remesas de recibos.' },
        { t: 'Empresas', p: 'Usuarios ilimitados, varias series y plantillas, y contabilidad, inventario o factura electrónica cuando los necesites.' },
      ],
      nota: 'Hoy es para empresas y profesionales de Andorra: IGI, NRT y la DTF. Para España, todavía no.',
    },
    funciones: {
      titulo: 'Lo que hace',
      grupos: [
        {
          t: 'Ventas',
          p: [
            'Facturas, presupuestos, pedidos y albaranes, y el paso de uno a otro.',
            'Facturas recurrentes que se hacen solas.',
            'Rectificativas, cobros y vencimientos.',
            'Marcar varias facturas como cobradas a la vez, con su vencimiento o la fecha que elijas.',
            'PDF con tu logotipo, tus colores y tu plantilla.',
            'Envío por correo desde tu propia cuenta (Microsoft 365, Gmail u otro servidor de correo).',
            'Un enlace privado para que tu cliente vea y descargue su factura.',
          ],
        },
        {
          t: 'Compras',
          p: ['Compras y gastos con sus documentos adjuntos.', 'Órdenes de compra a los proveedores.', 'Nóminas con la CASS.'],
        },
        {
          t: 'IGI',
          p: [
            'IGI repercutido y soportado de cada trimestre, para preparar el modelo 900.',
            'IGI calculado línea a línea o sobre el total.',
            'La presentación en la DTF la haces tú o tu gestoría.',
          ],
        },
        {
          t: 'Bancos',
          p: [
            'Cuentas de banco y caja.',
            'Importas el extracto del banco (CSV) y concilias cada movimiento con su cobro o su pago.',
            'Remesas de recibos domiciliados en un fichero SEPA.',
          ],
        },
        {
          t: 'Gestión',
          p: [
            'Inicio con tus cifras clave en tarjetas: cada cifra se abre en su detalle y una «i» explica de dónde sale.',
            'Gráficos en la pantalla Análisis: eliges el tipo y el periodo, comparas años y los exportas en PNG, PDF o Excel.',
            'Contactos y productos, con etiquetas, campos propios y tarifas de precio por cliente.',
            'Series y numeración, con el número siguiente editable.',
            'Más de 30 informes (ventas por cliente, producto o parroquia, cobros, compras e impuestos), en CSV o Excel.',
            'Un buscador para todo el programa.',
          ],
        },
        {
          t: 'Equipo y seguridad',
          p: [
            'Usuarios con permisos e invitaciones por enlace.',
            'Doble factor y entrar con Google.',
            'Acceso con fecha de fin para el personal temporal.',
            'Registro de la actividad.',
          ],
        },
      ],
      idiomas: 'Menús en catalán, castellano, inglés, francés y portugués.',
      importar: 'Si vienes de FacturaDirecta, importamos tu histórico.',
    },
    capturas: {
      titulo: 'Así se ve',
      nota: 'Capturas de la demostración, con una empresa y unos datos inventados.',
      lista: [
        { alt: 'Pantalla de inicio con tarjetas de ingresos, gastos y beneficio, cifras clave y gráficos', pie: 'Inicio: tus cifras clave en tarjetas; cada una se abre en su detalle.' },
        { alt: 'Lista de facturas con una factura dictada en preparación', pie: 'Facturas, con una factura dictada (módulo Facturar por voz).' },
        { alt: 'Comparación de los ingresos de tres años, mes a mes, en un gráfico de líneas', pie: 'Comparación entre años (módulo Informes avanzados).' },
        { alt: 'Lista de clientes en riesgo o perdidos, con su motivo probable y el seguimiento', pie: 'Clientes en riesgo o perdidos según su ritmo de compra (módulo Recuperar clientes).' },
        { alt: 'Editor de una campaña con una oferta con código y los botones para redactar con IA y traducir', pie: 'Una campaña con oferta, redactada con IA y traducida (módulo Campañas).' },
        { alt: 'Resumen del IGI repercutido y soportado de un trimestre', pie: 'El IGI del trimestre, para preparar el modelo 900.' },
        { alt: 'Asistente de IA local respondiendo sobre los mejores clientes', pie: 'El asistente de IA privada responde sobre tus cifras (módulos de IA).' },
        { alt: 'Remesa de recibos domiciliados lista para generar el fichero SEPA', pie: 'Remesas: los recibos domiciliados, en un fichero SEPA.' },
      ],
    },
    datos: {
      titulo: 'Tus datos, en el servidor de Synentor',
      puntos: [
        'El programa funciona en el servidor propio de Synentor, en el Pirineo, dentro de la Unión Europea.',
        'Cada empresa ve solo sus datos, y nosotros no entramos en ellos sin tu permiso.',
        'Copias de seguridad cifradas, conexión cifrada y doble factor.',
      ],
      mas: 'Más detalle en la {privacidad}.',
      privacidad: 'política de privacidad',
    },
    tarifa: {
      titulo: 'Tarifa',
      entrada: 'Precio por empresa y al mes, sin IGI. Pago mensual o anual.',
      planes: {
        autonomo: { nombre: 'Autónomo', usuarios: '1 usuario' },
        pyme: { nombre: 'Pyme', usuarios: '3 usuarios' },
        empresa: { nombre: 'Empresa', usuarios: 'Usuarios ilimitados' },
      },
      recomendado: 'Recomendado',
      alMes: '{precio} al mes',
      alAnio: 'o {precio} al año con pago anual',
      usuarioAdicional: 'Usuario adicional en los planes Autónomo y Pyme: {precio} al mes.',
      incluyeTitulo: 'Todos los planes incluyen',
      incluye: [
        'Todas las funciones de facturación de esta página.',
        'El alojamiento en el servidor de Synentor y las copias de seguridad.',
        'Las actualizaciones y el soporte.',
      ],
      packs: {
        titulo: 'Packs de módulos',
        gestion: { nombre: 'Pack Gestión', texto: 'Todos los módulos de gestión.' },
        ia: { nombre: 'Pack IA privada', texto: 'Todos los módulos de IA privada.' },
        todo: { nombre: 'Todo incluido', texto: 'Todos los módulos, también Campañas de marketing, Ventas en línea, Proyectos y horas y TPV de mostrador.' },
        porSeparado: 'Por separado: {precio} al mes.',
        nota: 'Los packs se suman al plan. Los módulos en preparación entran en su pack cuando estén listos, sin coste extra.',
      },
      modulos: {
        titulo: 'Módulos',
        grupos: { gestion: 'Gestión', ia: 'IA privada', todo: 'Ventas, proyectos y marketing' },
        modulo: 'Módulo',
        precio: 'Precio',
        preparacion: 'En preparación',
        requiereVoz: 'Requiere el módulo Voz.',
        lista: {
          inventario: { nombre: 'Inventario', texto: 'Existencias por almacén, entradas y salidas con las compras y las ventas, traspasos y valoración.' },
          contabilidad: { nombre: 'Contabilidad', texto: 'Asientos automáticos de facturas, compras, cobros y nóminas, plan de cuentas editable y libros.' },
          corregir: { nombre: 'Corregir facturas', texto: 'Corriges una factura ya emitida y el programa hace la rectificativa por la diferencia, con el historial.' },
          recobro: { nombre: 'Recobro automático', texto: 'Recordatorios por correo de las facturas vencidas.' },
          anomalias: { nombre: 'Detector de anomalías', texto: 'Avisa de compras repetidas, importes fuera de lo normal, huecos en la numeración o un IGI distinto del habitual.' },
          facturaElectronica: { nombre: 'Factura electrónica', texto: 'PDF firmado para el portal de facturas del Govern y formato UBL para la red Peppol. {incluidas} facturas al mes incluidas; {precio} cada una de más.' },
          informesAvanzados: { nombre: 'Informes avanzados', texto: 'Comparativa de hasta 4 años, clasificación ABC, clientes en riesgo, cohortes, estacionalidad y panel de indicadores en PDF.' },
          recuperarClientes: { nombre: 'Recuperar clientes', texto: 'Detecta los clientes en riesgo o perdidos según el ritmo de compra de cada uno, con un motivo probable sacado de sus datos, el seguimiento, un correo que revisas antes de enviarlo y los euros recuperados.' },
          archivoDocumentos: { nombre: 'Archivo de documentos', texto: 'Guarda en la ficha de cada cliente presupuestos, contratos y otros documentos en PDF o imagen sin límite de espacio. Sin el módulo, 100 MB por empresa.' },
          asistente: { nombre: 'Asistente del programa', texto: 'Te explica cómo hacer cada cosa en el programa.' },
          agenteDatos: { nombre: 'Agente de datos', texto: 'Responde preguntas sobre tus cifras, solo leyendo: nunca cambia nada.' },
          agenteNormativo: { nombre: 'Agente normativo de Andorra', texto: 'Lee el BOPA cada día y te avisa de lo que afecta a tu facturación; un cambio se aplica solo si lo apruebas.' },
          coordinador: { nombre: 'Coordinador de agentes', texto: 'Pasa cada pregunta al agente que toca.' },
          voz: { nombre: 'Voz', texto: 'Hablas con el programa y escuchas sus respuestas.' },
          facturarPorVoz: { nombre: 'Facturar por voz', texto: 'Dictas la factura y el programa prepara un borrador para que lo revises.' },
          escaner: { nombre: 'Escáner de compras', texto: 'Lee las facturas de los proveedores y los tiques y propone la compra, con sus comprobaciones.' },
          resumenDiario: { nombre: 'Resumen diario por voz', texto: 'Cada día, un resumen hablado de cobros, pagos y avisos.' },
          analisisClientes: { nombre: 'Análisis IA de clientes', texto: 'El programa calcula las cifras de cada cliente (evolución, qué compra, cómo paga y su riesgo) y la IA privada las interpreta.' },
          campanas: { nombre: 'Campañas de marketing', texto: 'Correos a tus clientes desde tu propia cuenta, con la baja y los consentimientos. Ofertas con código y reserva, calendario anual de Andorra y textos redactados con IA y traducidos a 5 idiomas. Sin límite de Synentor: se envían en tandas según los límites de tu proveedor de correo.' },
          ventasEnLinea: { nombre: 'Ventas en línea', texto: 'Tus clientes pagan con tarjeta desde el enlace de cada factura, con el TPV virtual de tu banco (Redsys), y el cobro se apunta solo. Los pedidos pagados de tu tienda Shopify llegan como borradores de venta. Las comisiones del banco van aparte.' },
          proyectos: { nombre: 'Proyectos y horas', texto: 'Proyectos con cliente y presupuesto de horas. Cada persona apunta sus horas, a mano o con el cronómetro; las pendientes pasan a factura en un clic y cada proyecto enseña lo facturado, los gastos y el margen. Precio fijo con todos los usuarios.' },
          tpv: { nombre: 'TPV de mostrador', texto: 'Vende en el mostrador desde el navegador, con el lector de códigos de barras: efectivo, tarjeta (en el datáfono de tu banco) o mixto, ticket y cierre de caja con el descuadre. Cada venta es una factura simplificada. Incluye una caja; cada caja más, {cajaExtra} al mes.' },
        },
        notaIa:
          'La IA privada funciona en equipos de Synentor, no en servicios de IA en la nube. Si en algún momento no está disponible, el programa sigue funcionando sin ella y te avisa.',
      },
      condiciones: {
        titulo: 'Condiciones',
        puntos: [
          'Pago mensual: el precio de la tarifa, cada mes. Pago anual: {meses} mensualidades por adelantado ({gratis} meses gratis).',
          'Permanencia mínima: {permanenciaMensual} meses con pago mensual y {permanenciaAnual} meses con pago anual.',
          'Renovación automática. Para darse de baja, aviso {preavisoMensual} días antes del final del mes (pago mensual) o {preavisoAnual} días antes del vencimiento (pago anual).',
          'Subir de plan o añadir módulos, cuando quieras; bajar o quitar, en la siguiente renovación.',
          'Una vez al año, el precio se actualiza con el IPC de Andorra, como mucho un {tope}, y te lo avisamos {aviso} días antes.',
          'Al terminar, puedes descargar tus datos. Para conservar las facturas, modo archivo de solo consulta: {archivo} al mes.',
          'Pausa de temporada (pago mensual): de 1 a 6 meses al año, en solo consulta y con la numeración intacta, por {pausa} al mes.',
          'Prueba de 30 días: la activamos nosotros si nos la pides.',
          'Solo para empresas y profesionales.',
        ],
      },
      servicios: {
        titulo: 'Servicios',
        puesta: 'Puesta en marcha (opcional): {precio}, pago único.',
        desarrollo: 'Desarrollo a medida: {precio} la hora.',
      },
      nota: 'Precios sin IGI ({igi}). Lo que vale es el contrato que firmemos contigo.',
    },
    cierre: {
      titulo: '¿Lo vemos juntos?',
      texto: 'Cuéntanos cómo facturas hoy y te enseñamos el programa con datos de prueba.',
    },
  },
  precios: {
    titulo: 'Precios del ERP-CRM y de MUV en Andorra, España y Europa',
    descripcion: 'Elige país, módulos y personas y calcula al momento el precio de Synentor Suite ERP-CRM y de MUV. Sin impuestos y, en Andorra, también con el IGI.',
    encabezado: 'Calcula el precio de tu programa de gestión.',
    entrada: 'Elige el país, los módulos y las personas. El total sale al momento, sin impuestos; en Andorra, también con el IGI.',
    configurador: {
      pais: 'País',
      paises: { AD: 'Andorra', ES: 'España', PT: 'Portugal', FR: 'Francia', IT: 'Italia', DE: 'Alemania', BE: 'Bélgica', LU: 'Luxemburgo', CH: 'Suiza', UE: 'Otro país de la UE', OTRO: 'Fuera de la UE y de Suiza' },
      modalidad: 'Dónde lo quieres',
      modalidadA: 'Instalado en tu empresa',
      modalidadB: 'Alojado por Synentor en Andorra (+{precio} al mes)',
      pago: 'Pago',
      anual: 'Anual',
      mensual: 'Mensual (+{porcentaje})',
      suite: 'Synentor Suite ERP-CRM',
      paquete: 'Paquete Synentor Completo',
      paqueteTexto: 'Base, Compras, Ventas y CRM, Fiscal y MUV: {precio} al mes más {usuario} por usuario, con un mínimo de {usuarios}.',
      paqueteTitulo: 'Paquete',
      sinPaquete: 'Sin paquete: módulos a la carta',
      paqueteGestion: 'Paquete Gestión',
      paqueteGestionTexto: 'Base, Compras, Ventas y CRM y Fiscal, sin MUV: {precio} al mes más {usuario} por usuario, con un mínimo de {usuarios}.',
      paqueteMicro: 'Paquete Micro',
      paqueteMicroTexto: 'Base y Fiscal, para autónomos y microempresas: {precio} al mes más {usuario} por usuario.',
      paqueteObrador: 'Paquete Obrador',
      paqueteObradorTexto: 'Base, Compras, Productos, TPV y Recursos humanos: {precio} al mes más {usuario} por usuario, con un mínimo de {usuarios}; con el control de costes, {conCostes}.',
      conObrador: 'Con el paquete Obrador',
      usuarios: 'Usuarios del programa',
      usuariosMinimo: 'Mínimo {n} usuarios con este paquete.',
      empresa: 'Empresa {n}',
      principal: 'Empresa principal',
      personas: 'Personas en plantilla',
      tiendas: 'Tiendas con TPV',
      anadirEmpresa: 'Añade una empresa',
      quitarEmpresa: 'Quita esta empresa',
      menos: 'Menos',
      mas: 'Más',
      verResumen: 'Ver el presupuesto',
      alMes: 'al mes',
      muvUsuarios: 'Usuarios de MUV',
      anadidoPor: 'Añadido: lo requiere otro módulo',
      incluidoPaquete: 'Incluido en el paquete',
      estados: { disponible: 'Disponible', inminente: 'En desarrollo inminente', a_medida: 'A medida' },
      lineas: {
        base: 'Synentor Base',
        paquete: 'Paquete Synentor Completo',
        'empresa-adicional': 'Empresa adicional',
        personas: 'Personas en plantilla (Recursos humanos)',
        'usuarios-adicionales': 'Usuarios',
        'paquete-usuarios': 'Usuarios del paquete (ERP-CRM y MUV)',
        'paquete-gestion': 'Paquete Gestión',
        'paquete-micro': 'Paquete Micro',
        'paquete-obrador': 'Paquete Obrador',
        'paquete-obrador-costes': 'Paquete Obrador con control de costes',
        'tpv-tiendas': 'Tiendas adicionales del TPV',
        'modalidad-b': 'Alojamiento por Synentor',
        'muv-usuarios': 'MUV',
        'recargo-mensual': 'Pago mensual',
        'ajuste-pais': 'Ajuste por país',
      },
      resumen: 'Tu presupuesto',
      cuota: 'Cuota al mes',
      sinImpuestos: 'sin impuestos',
      igi: 'IGI ({porcentaje})',
      total: 'Total al mes',
      implantacion: 'Implantación, desde {precio} (pago único)',
      avisos: {
        'impuestos-no-incluidos': 'Impuestos no incluidos (IVA, TVA o MwSt., según el país).',
        'cashdro-una-empresa': 'CashDro funciona en una sola empresa por instalación.',
        'volumen-empresas': 'Con más de {max} empresas, tarifa por volumen: te hacemos la propuesta.',
        'modalidad-b-inminente': 'El alojamiento por Synentor está en desarrollo inminente.',
        'muv-a-medida': 'Con más de {max} usuarios de MUV, a medida.',
        'requiere-adaptacion': 'Algún módulo no está disponible hoy en tu país: en desarrollo inminente o a medida.',
        'pais-propuesta': 'Fuera de la UE y de Suiza, te hacemos la propuesta con el contrato y el impuesto de tu país.',
      },
      botonDemo: 'Pide una demostración',
      botonPropuesta: 'Pide tu propuesta',
      botonPedido: 'Envía mi selección',
      pedidoNota: 'Sin pago en la web: te respondemos con la propuesta y el contrato por escrito.',
      reiniciar: 'Empezar de nuevo',
      pedidoAsunto: 'Solicitud de pedido desde la calculadora',
      sinJs: 'La calculadora necesita JavaScript. Mira las tablas de abajo o escríbenos.',
    },
    pago: {
      titulo: 'Paga con tarjeta',
      boton: 'Paga con tarjeta: {importe}',
      primeroAnual: 'Ahora pagas la cuota anual: {importe}.',
      primeroMensual: 'Ahora pagas la cuota del primer mes: {importe}.',
      conIgi: 'Con el IGI incluido.',
      sinImpuesto: 'Sin impuesto: solo empresas con número de IVA (inversión del sujeto pasivo).',
      implantacion: 'La implantación no se paga aquí: va con el presupuesto.',
      noPagable: 'Esta selección necesita una propuesta: no se puede pagar en la web.',
      datos: 'Datos de la empresa que paga',
      empresa: 'Razón social',
      nrt: 'NRT de la empresa',
      nifIva: 'Número de IVA intracomunitario, con el prefijo del país (por ejemplo, ES)',
      correo: 'Correo para la factura',
      cuotas: 'Las cuotas siguientes',
      cuotaTarjeta: 'Con la misma tarjeta, en cada vencimiento',
      cuotaSepa: 'Domiciliación bancaria SEPA (te enviamos el mandato)',
      cuotaTransferencia: 'Transferencia bancaria',
      condiciones: 'He leído las condiciones de esta página y el aviso legal.',
      seguro: 'La tarjeta la escribes en la página segura del banco (Redsys): Synentor no la ve nunca.',
      ir: 'Ir a la página del banco',
      cancelar: 'Cancelar',
      preparando: 'Preparando el pago…',
      eDatos: 'Revisa los datos: la razón social, el número fiscal, el correo y las condiciones.',
      ePropuesta: 'Esta selección no se puede pagar en la web: pide la propuesta.',
      eApagado: 'El pago con tarjeta no está disponible ahora mismo. Escríbenos.',
      eLimite: 'Demasiados intentos seguidos. Vuelve a probar dentro de un minuto.',
      eRed: 'No hemos podido conectar. No se ha cobrado nada; vuelve a probar.',
      encargoTitulo: 'Paga un encargo',
      encargoTexto: 'Si te hemos enviado un presupuesto con una referencia, puedes pagarlo aquí con tarjeta.',
      referencia: 'Referencia del presupuesto',
      importe: 'Importe en euros, impuestos incluidos',
      nifEncargo: 'NRT o número de IVA de la empresa',
      ok: 'El banco ha aceptado el pago. Te haremos llegar la factura por correo.',
      ko: 'El pago no se ha hecho y no se ha cobrado nada. Puedes volver a probar o escribirnos.',
    },
    tablas: {
      titulo: 'Todas las tarifas',
      suite: 'Synentor Suite ERP-CRM',
      concepto: 'Concepto',
      precio: 'Precio',
      alMes: '{precio} al mes',
      porPersona: '+ por persona en plantilla: {p1} las primeras {h1}, {p2} hasta {h2} y {p3} a partir de ahí, sumando las personas de todas las empresas de la instalación',
      porTienda: '+ {precio} por tienda a partir de la segunda',
      usuarioAdicional: 'Por usuario, desde el primero',
      empresaAdicional: 'Empresa adicional',
      empresaAdicionalPrecio: '{precio} al mes + sus módulos al {porcentaje}',
      paquete: 'Paquete Synentor Completo',
      paqueteUsuario: 'Usuario adicional del paquete: {precio} al mes',
      paqueteGestion: 'Paquete Gestión',
      paqueteMicro: 'Paquete Micro',
      sinIgi: 'Sin IGI',
      conIgi: 'Con el IGI de Andorra ({porcentaje})',
      paqueteObrador: 'Paquete Obrador',
      gestorias: 'Paquete Despachos y gestorías',
      gestoriasPrecio: '{precio} al mes con {empresas} empresas, más {usuario} por usuario; {empresa} por empresa más (hasta {max}) y {nomina} por nómina',
      muv: 'MUV',
      consultoria: 'Consultoría de IA y ventas',
      servicios: 'Energía, migraciones, portal y webs',
      verServicios: 'Todos los detalles, en Servicios',
      implantacion: 'Implantación: {precio} la jornada',
      equipoIa: 'Equipo de IA privada (pago único)',
      equipoIaPrecio: 'Desde {precio}, orientativo: el precio final va en el presupuesto, con el del proveedor del día',
      desde: 'Desde {precio}',
      iaPrivada: 'IA privada: mantenimiento del equipo y de los modelos',
      iaPrivadaPrecio: '{precio} al mes por instalación, con un equipo de IA',
      vigilancia: 'Vigilancia permanente de la instalación (en desarrollo inminente)',
      vigilanciaPrecio: '{precio} al mes por instalación: aviso de lo grave en {aviso} h laborable, respuesta en {respuesta} h laborables e informe mensual, sin datos de negocio',
    },
    condiciones: {
      titulo: 'Condiciones',
      puntos: [
        'Pago anual: compromiso de 12 meses, que se renueva solo cada año; para darse de baja, aviso 60 días antes de la renovación. Pago mensual (+{recargo}): sin permanencia, baja con 30 días de aviso.',
        'En cada renovación anual, la cuota se actualiza con el IPC de Andorra de los 12 meses anteriores, con un máximo del {ipc}.',
        'Soporte y actualizaciones incluidos.',
        'Al terminar, te entregamos el archivo con los datos de tu empresa.',
        'Precios en euros, sin impuestos. En Andorra, IGI del {igi}.',
        'Pago mensual: un {recargo} más.',
      ],
    },
    comparacion: {
      titulo: 'Cómo nos comparamos',
      texto:
        'Un programa de nómina en la nube cobra entre {nominaMin} y {nominaMax} por persona al mes, más una cuota fija. Un ERP internacional, unos {erp} por usuario al mes. Con Synentor pagas una cuota por empresa y {usuario} por usuario.',
      fuente: 'Fuentes: páginas oficiales de precios de los fabricantes, consultadas el {fecha}.',
      grafico: {
        titulo: 'Ejemplo: empresa de {personas} personas y {usuarios} usuarios, al mes',
        synentor: 'Synentor: Base, Compras, RRHH, Fiscal, Productos y TPV',
        separado: 'Programa de nómina en la nube + ERP internacional, por separado',
        rango: 'de {min} a {max}',
        nota: 'Sin impuestos. Por separado, ninguno de los dos lleva la nómina ni la CASS andorranas.',
      },
    },
    faq: {
      titulo: 'Preguntas frecuentes',
      preguntas: [
        {
          p: '¿En qué idiomas está el programa?',
          r: 'En castellano y catalán. Otros idiomas, en desarrollo inminente y adaptación a medida del cliente.',
        },
        {
          p: '¿Dónde se instala?',
          r: 'En tu empresa, en un servidor o un NAS: disponible hoy. Alojado por Synentor en Andorra: en desarrollo inminente.',
        },
        {
          p: '¿Los datos salen a la nube?',
          r: 'Las facturas de los proveedores y los documentos de las personas se leen con una IA que funciona en un equipo de tu empresa. Si alguna función usa un servicio externo, te lo decimos en la propuesta.',
        },
        { p: '¿Funciona en España?', r: 'Sí. Hay módulos disponibles hoy y otros en desarrollo inminente: la calculadora te lo dice módulo a módulo.' },
        { p: '¿Hay permanencia?', r: 'Pago anual: compromiso de 12 meses, que se renueva solo cada año; para darse de baja, aviso 60 días antes de la renovación. Pago mensual (+20 %): sin permanencia, baja con 30 días de aviso.' },
        { p: '¿Quién usa Synentor?', r: 'Nació gestionando cada día un obrador con tiendas de Andorra. Y es el programa con el que trabaja Synentor.' },
      ],
    },
  },
  legal: {
    actualizado: 'Última actualización: {fecha}',
    enlaces: {
      privacidad: 'política de privacidad',
      cookies: 'política de cookies',
    },
    aviso: {
      titulo: 'Aviso legal · Synentor',
      encabezado: 'Aviso legal',
      secciones: [
        {
          t: 'Quién es el titular',
          p: [
            'Esta web, {web}, es de {razon}, sociedad andorrana con domicilio en {direccion}. NRT: {nrt}.',
            'Para cualquier cuestión, escríbenos a {correo} o llámanos al {telefono}.',
          ],
        },
        {
          t: 'Para qué sirve esta web',
          p: [
            'Informa de nuestros servicios de consultoría de inteligencia artificial y de ventas y de nuestros programas. Entrar es gratis y no hace falta registrarse.',
            'Lo que dice la web, incluidos los precios y la calculadora, es información orientativa y no una oferta vinculante. Los precios se muestran sin impuestos. Solo nos obliga lo que diga la propuesta que te enviemos y el contrato que firmemos contigo por escrito.',
            'Enviar el formulario o una selección de la calculadora no crea ningún contrato. Podemos cambiar los servicios, los precios y los contenidos de la web en cualquier momento.',
          ],
        },
        {
          t: 'Synentor Facturación',
          p: [
            'Synentor Facturación es un programa de facturación en línea de {razon}, al que se entra desde {facturacion}. Solo se contrata como empresa o profesional.',
            'Su uso se rige por las condiciones generales y el contrato que se aceptan al darse de alta, que mandan sobre este aviso legal en todo lo que regulen.',
            'Funciona en el servidor propio de Synentor, en el Pirineo, en España (Unión Europea). Cómo tratamos los datos de las cuentas, también si se entra con Google, lo explica la {privacidad}.',
            'Las capturas del programa que se ven en esta web son de una demostración, con datos inventados.',
          ],
        },
        {
          t: 'Cómo puedes usarla',
          p: [
            'Quien usa la web es responsable de cómo la usa. No está permitido:',
          ],
          lista: [
            'usarla contra la ley o contra los derechos de otras personas;',
            'intentar entrar en sus servidores, cambiar su configuración o saltarse sus medidas de seguridad;',
            'enviar por el formulario contenidos ilegales u ofensivos, publicidad que no hemos pedido o datos de otras personas sin su permiso;',
            'mostrarla dentro de otra web o copiarla de forma automática.',
          ],
          despues: [
            'Si alguien no cumple estas condiciones, podemos impedirle el acceso y reclamarle los daños que cause.',
          ],
        },
        {
          t: 'Responsabilidad',
          p: [
            'La información de la web es general: no es asesoramiento profesional ni sustituye al estudio de tu caso. Cuidamos que sea correcta, pero puede contener errores o datos desactualizados, que corregimos en cuanto los vemos.',
            'No garantizamos que la web esté siempre disponible ni libre de errores, virus u otros elementos dañinos, aunque tomamos medidas razonables para evitarlo. En la medida en que la ley lo permita, no respondemos de los daños que se deriven del acceso a la web, de su uso o de no poder usarla, ni de las decisiones que se tomen a partir de su contenido.',
            'Nada de este aviso limita la responsabilidad que la ley no permite excluir. Con un cliente, nuestra responsabilidad es la que dice su contrato.',
          ],
        },
        {
          t: 'Enlaces a otras webs',
          p: [
            'La web enlaza con páginas de otras empresas y organismos. No las controlamos ni respondemos de su contenido, y enlazarlas no quiere decir que tengamos relación con ellas. Consulta sus propias condiciones.',
          ],
        },
        {
          t: 'Propiedad intelectual e industrial',
          p: [
            'La marca y el logotipo de Synentor, los textos, el diseño, las imágenes y el código de esta web son de {razon} o de quien nos ha dado permiso para usarlos. Puedes verlos y guardar una copia para tu uso personal. Para cualquier otro uso (copiarlos, publicarlos, modificarlos o usarlos con fines comerciales) necesitas nuestro permiso por escrito.',
            'Usar la web no te da ninguna licencia sobre ella, sobre nuestra marca ni sobre nuestros programas.',
          ],
        },
        {
          t: 'Datos personales y cookies',
          p: [
            'Cómo tratamos los datos que nos das lo explica la {privacidad}, y qué cookies usamos, la {cookies}.',
          ],
        },
        {
          t: 'Idiomas',
          p: [
            'La web está en catalán, castellano, inglés, francés, portugués, italiano y alemán. Si una traducción no dice lo mismo que el texto en catalán, vale el catalán.',
          ],
        },
        {
          t: 'Ley aplicable y tribunales',
          p: [
            'Este aviso legal, el uso de la web y cualquier discrepancia que se pudiera producir se rigen por las leyes del Principado de Andorra y se dirimirán ante los tribunales del Principado de Andorra, con renuncia a cualquier otro fuero.',
            'Si usas la web como consumidor y una norma que no se puede excluir te reconoce el derecho a acudir a los tribunales de tu domicilio, ese derecho se respeta.',
          ],
        },
        {
          t: 'Si una cláusula no es válida',
          p: [
            'Si un tribunal declara nula o inaplicable una parte de este aviso legal, el resto sigue en vigor. Que no ejerzamos un derecho en un momento dado no quiere decir que renunciemos a él.',
          ],
        },
        {
          t: 'Cambios',
          p: [
            'Podemos cambiar este aviso legal en cualquier momento. Vale el que está publicado cuando usas la web; la fecha de arriba dice cuándo se cambió por última vez.',
          ],
        },
      ],
    },
    privacidad: {
      titulo: 'Política de privacidad · Synentor',
      encabezado: 'Política de privacidad',
      secciones: [
        {
          t: 'Quién trata tus datos',
          p: [
            'El responsable es {razon}, sociedad andorrana con domicilio en {direccion}. NRT: {nrt}. Correo: {correo}. Teléfono: {telefono}.',
            'No hemos designado delegado de protección de datos: para cualquier cuestión sobre tus datos, escríbenos a {correo}.',
          ],
        },
        {
          t: 'Qué datos tratamos, para qué y durante cuánto tiempo',
          p: [
            'Solo los que hacen falta para cada cosa:',
          ],
          lista: [
            'Formulario de contacto. Datos: nombre, correo, asunto y mensaje, y la empresa y el teléfono si los escribes. Para qué: responderte y, si lo pides, prepararte una propuesta. Base: tu consentimiento, que das al marcar la casilla, y, si pides una propuesta, las medidas previas a un contrato. Plazo: el mensaje nos llega por correo y la web no lo guarda; lo conservamos {plazoContacto} desde el último contacto si no llegas a ser cliente y, si lo eres, mientras dure la relación y los plazos que exija la ley.',
            'Comprobación antirrobot del formulario (Cloudflare Turnstile). Datos: la dirección IP y datos técnicos del navegador. Para qué: comprobar que el formulario lo envía una persona. Base: nuestro interés legítimo en proteger la web del abuso. Nosotros no los guardamos.',
            'Prueba de tu decisión sobre las cookies. Datos: un identificador al azar que no te identifica, la versión de la política, lo que decidiste y la fecha; nunca la IP. Para qué: poder demostrar tu consentimiento. Base: la obligación de poder demostrarlo. Plazo: 12 meses.',
            'Registros técnicos del alojamiento (Cloudflare). Datos: la dirección IP, la fecha y la hora, la página pedida y los errores. Para qué: la seguridad y el buen funcionamiento de la web. Base: nuestro interés legítimo. Plazo: hasta {plazoRegistros}.',
            'Estadísticas de visitas (Cloudflare Web Analytics) y un recuento propio de acciones: cuántas veces se pide una demostración, se usa la calculadora, se envía una selección o el formulario, y desde qué campaña se llega. Sin cookies y sin datos que te identifiquen: solo cifras de conjunto, como las páginas vistas, el país o el tipo de navegador. El recuento propio no guarda la IP ni el navegador.',
            'Cookies de otras empresas, solo si las aceptas: lo explica la {cookies}.',
            // Solo con la agenda encendida (src/datos/agenda.ts): la política dice lo que la web hace.
            ...(AGENDA.activa ? ['Reserva de una demostración. Datos: nombre, correo, la empresa si la escribes y la hora elegida. Para qué: apuntar la cita en nuestro calendario de Microsoft 365, mandarte la invitación con el enlace de la videollamada de Teams y avisarnos por correo. Base: tu consentimiento, que das al marcar la casilla. Plazo: el mismo que el formulario. La página solo enseña las horas libres, nunca las citas de otras personas, y pasa la misma comprobación antirrobot.'] : []),
            'Si nos escribes por correo o nos llamas: tus datos de contacto y lo que nos cuentes, para responderte, con la misma base y el mismo plazo que el formulario.',
          ],
        },
        {
          t: 'Synentor Facturación (el programa)',
          p: [
            'Si usas Synentor Facturación ({facturacion}), tratamos también los datos de tu cuenta: nombre, correo, empresa y permisos; la contraseña, siempre cifrada; la configuración del doble factor, y el registro de accesos y de actividad. Para qué: darte acceso, proteger la cuenta y prestar el servicio contratado. Base: el contrato. Plazo: mientras dure el contrato y, después, los plazos que exija la ley.',
            'Entrar con Google. Si lo eliges, Google nos confirma tu correo y nada más: no recibimos tu contraseña de Google, ni tus contactos, ni tus archivos. Google es una empresa de los Estados Unidos y trata ese inicio de sesión según su propia política de privacidad.',
            'Los datos que tu empresa mete en el programa (clientes, proveedores, facturas, nóminas…) son de tu empresa. Los tratamos solo por su encargo y según el contrato, como encargados del tratamiento: no los usamos para nada más, no los cedemos y solo entramos en ellos con su permiso.',
            'Dónde están. En el servidor propio de Synentor, en el Pirineo, en España (Unión Europea), con copias de seguridad cifradas; la Unión Europea tiene un nivel de protección adecuado según la LQPD. La conexión llega cifrada a través de Cloudflare, que protege y dirige el tráfico hasta nuestro servidor. Los correos del programa (avisos, invitaciones y contraseñas) salen de nuestro correo de Microsoft 365; las facturas que envía tu empresa salen de la cuenta de correo que ella configure.',
            'La IA del programa, si contratas sus módulos, funciona en equipos de Synentor: para leer documentos no usamos ningún servicio de IA en la nube.',
            'El programa usa una cookie técnica para mantener la sesión (y otra, temporal, mientras entras con Google o conectas tu correo) y guarda en tu navegador el idioma, el tema y si el menú está plegado. No usa cookies de publicidad ni de estadísticas.',
          ],
        },
        {
          t: 'Quién más ve tus datos',
          p: [
            'No vendemos ni cedemos tus datos. Solo los tratan, por encargo nuestro, los proveedores que hacen funcionar la web y el correo, y las administraciones cuando la ley lo exige:',
          ],
          tabla: 'proveedores',
        },
        {
          t: 'Datos fuera de Andorra',
          p: [
            'Algunos de estos proveedores son de Estados Unidos o tratan datos allí. Elegimos proveedores adheridos al Marco de Privacidad de Datos entre la Unión Europea y Estados Unidos o que se comprometen por contrato con cláusulas tipo. Aun así, Estados Unidos no ofrece el mismo nivel de protección que Andorra o la Unión Europea, y sus autoridades podrían pedir acceso a esos datos.',
          ],
        },
        {
          t: 'Tus derechos',
          p: [
            'Puedes pedirnos acceso a tus datos, rectificarlos, suprimirlos, limitar su tratamiento, llevártelos (portabilidad) u oponerte a que los tratemos. Y puedes retirar tu consentimiento cuando quieras, sin que eso afecte a lo hecho antes.',
            'Escríbenos a {correo}. Si no podemos saber que eres tú, te pediremos un documento que te identifique, que solo usaremos para eso y borraremos después. Te responderemos en el plazo que marca la ley.',
            'Si crees que no hemos atendido bien tus derechos, puedes reclamar ante la Agencia Andorrana de Protección de Datos ({apda}).',
          ],
        },
        {
          t: 'Seguridad',
          p: [
            'Aplicamos medidas técnicas y organizativas adecuadas al riesgo: conexión cifrada, acceso solo de quien lo necesita y proveedores con garantías de seguridad. Ningún sistema es infalible: si una brecha afectara a tus datos, actuaríamos como marca la ley.',
          ],
        },
        {
          t: 'Menores',
          p: [
            'La web está pensada para empresas y profesionales. Si tienes menos de 16 años, no nos envíes datos sin el permiso de tu padre, tu madre o tu tutor.',
          ],
        },
        {
          t: 'Leyes que aplicamos',
          p: [
            'La Llei 29/2021, del 28 de octubre, cualificada de protección de datos personales (LQPD), y su reglamento de aplicación. Andorra no forma parte de la Unión Europea, pero la Comisión Europea reconoce que su protección de datos es adecuada (Decisión 2010/625/UE).',
            'Cuando tratamos datos de personas que están en la Unión Europea porque les ofrecemos nuestros servicios, también aplicamos el Reglamento general de protección de datos (RGPD).',
          ],
        },
        {
          t: 'Cambios',
          p: [
            'Podemos cambiar esta política; vale la que está publicada, con su fecha. Si el cambio afecta a algo que consentiste, te lo volveremos a preguntar.',
          ],
        },
      ],
    },
    cookies: {
      titulo: 'Política de cookies · Synentor',
      encabezado: 'Política de cookies',
      ninguna: 'Hoy no usamos ninguna. Si un día las usamos, te lo preguntaremos antes y aparecerán aquí.',
      secciones: [
        {
          t: 'Qué son',
          p: [
            'Las cookies son pequeños ficheros que una web guarda en tu navegador para recordar algo de tu visita. Aquí también llamamos cookies a otras formas de guardar datos en el navegador, como el almacenamiento local.',
          ],
        },
        {
          t: 'Las que usamos siempre',
          p: [
            'Son las imprescindibles para que la web funcione o para recordar lo que eliges. No necesitan tu consentimiento.',
          ],
          tabla: 'necesarias',
        },
        {
          t: 'Estadísticas sin cookies',
          p: [
            'Contamos las visitas con Cloudflare Web Analytics y las acciones con un recuento propio. Ninguno usa cookies ni guarda datos que te identifiquen.',
          ],
        },
        {
          t: 'Las que solo usamos si las aceptas',
          p: [
            'Son de dos tipos: estadísticas, para saber cómo se usa la web y mejorarla, y publicidad, para medir nuestros anuncios y mostrarte anuncios de Synentor en otras webs. Mientras no las aceptes, la web no carga estas herramientas.',
          ],
          tabla: 'opcionales',
        },
        {
          t: 'Tu decisión',
          p: [
            'La primera vez te lo preguntamos con un aviso: puedes aceptarlas todas, rechazarlas todas o elegir. Las tres opciones están igual de a mano y ninguna viene marcada.',
            'Puedes cambiar de opinión cuando quieras con el botón «{boton}» del pie de página. Si retiras el consentimiento, borramos las cookies de esas herramientas que están en nuestro dominio y la web deja de cargarlas; las que esas empresas ponen en su propio dominio puedes borrarlas desde el navegador.',
            'Tu decisión vale 12 meses; después te lo volvemos a preguntar. Guardamos una prueba de ella sin tu IP, como explica la {privacidad}.',
          ],
        },
        {
          t: 'Desde el navegador',
          p: [
            'También puedes bloquear o borrar las cookies desde tu navegador:',
          ],
          lista: [
            '{chrome}',
            '{firefox}',
            '{safari}',
            '{edge}',
          ],
        },
        {
          t: 'Revisión',
          p: [
            'Actualizamos esta política cuando cambian las herramientas de la web. Vale la que está publicada, con su fecha.',
          ],
        },
      ],
    },
    tablas: {
      cookie: 'Cookie',
      titular: 'Quién la pone',
      finalidad: 'Para qué',
      duracion: 'Duración',
      tipo: 'Tipo',
      propia: 'Propia',
      terceros: 'De otra empresa',
      sesion: 'Hasta que cierras el navegador',
      persistente: 'Hasta que la borres',
      fijaProveedor: 'La fija el proveedor',
      proveedor: 'Proveedor',
      para: 'Para qué',
      donde: 'Dónde trata los datos',
      garantia: 'Garantía',
    },
    finalidades: {
      lang: 'Recordar el idioma que eliges.',
      consentimiento: 'Guardar tu decisión sobre las cookies.',
      franja: 'No volver a enseñarte el aviso de idioma si lo has cerrado (almacenamiento local).',
      cfBm: 'Seguridad: distinguir a las personas de los robots, solo cuando Cloudflare lo necesita.',
      cfClearance: 'Seguridad: recordar que has superado una comprobación antirrobot, solo si Cloudflare te la ha pedido.',
      gaUsuario: 'Distinguir a los visitantes para las estadísticas.',
      gaSesion: 'Mantener el estado de la visita para las estadísticas.',
      clarityUsuario: 'Guardar el identificador de Clarity y sus preferencias, solo para esta web.',
      claritySesion: 'Unir en una sola grabación las páginas de una misma visita.',
      clarityPrimeraVez: 'Saber la primera vez que Clarity vio este navegador en cualquier web que lo use.',
      msAnonchk: 'Uso interno de Microsoft sobre el identificador MUID; Clarity no lo usa para publicidad.',
      msMr: 'Saber si hay que renovar el identificador MUID.',
      msMuid: 'Identificar el navegador en los sitios de Microsoft.',
      msSm: 'Sincronizar el identificador MUID entre los dominios de Microsoft.',
      metaFbp: 'Identificar el navegador para medir y mostrar anuncios de Meta.',
      metaFbc: 'Guardar el anuncio de Meta por el que has llegado.',
      metaFr: 'Mostrar y medir anuncios de Meta.',
      liFatId: 'Medir los resultados de los anuncios de LinkedIn.',
      liSugr: 'Relacionar la visita con miembros de LinkedIn para la publicidad.',
      liBcookie: 'Identificar el navegador para detectar abusos.',
      liLidc: 'Elegir el centro de datos de LinkedIn.',
      liUserMatch: 'Sincronizar identificadores para la publicidad.',
      liAnalyticsSync: 'Registrar cuándo se sincronizó con la cookie de analítica de LinkedIn.',
      liLmsAds: 'Reconocer a miembros de LinkedIn fuera de LinkedIn para la publicidad.',
      liLmsAnalytics: 'Reconocer a miembros de LinkedIn fuera de LinkedIn para la analítica.',
    },
    proveedores: {
      cloudflare: {
        para: 'Alojamiento de la web, comprobación antirrobot del formulario, prueba de los consentimientos, registros técnicos, estadísticas de visitas sin cookies y recuento de acciones. También, la conexión cifrada hasta Synentor Facturación.',
        donde: 'Su red mundial, con sede en Estados Unidos. Las pruebas de consentimiento se guardan en la Unión Europea.',
        garantia: 'Marco de Privacidad de Datos UE-EE. UU. y cláusulas contractuales tipo.',
      },
      resend: {
        para: 'Enviar a nuestro buzón el mensaje del formulario.',
        donde: 'Estados Unidos.',
        garantia: 'Cláusulas contractuales tipo y Marco de Privacidad de Datos UE-EE. UU.',
      },
      microsoft365: {
        para: `El correo de la empresa, donde recibimos y guardamos los mensajes. También, los correos que envía Synentor Facturación (avisos, invitaciones y contraseñas).${AGENDA.activa ? ' También, el calendario y las videollamadas de las demostraciones que se reservan en la web.' : ''}`,
        donde: 'Unión Europea (región europea de Microsoft). La empresa es de Estados Unidos.',
        garantia: 'Marco de Privacidad de Datos UE-EE. UU. y cláusulas contractuales tipo.',
      },
      google: {
        para: 'Estadísticas de visitas (Google Analytics), si las aceptas.',
        donde: 'Estados Unidos y otros países.',
        garantia: 'Marco de Privacidad de Datos UE-EE. UU. y cláusulas contractuales tipo.',
      },
      clarity: {
        para: 'Ver cómo se usa la web (Microsoft Clarity), si lo aceptas.',
        donde: 'Estados Unidos.',
        garantia: 'Marco de Privacidad de Datos UE-EE. UU.',
      },
      meta: {
        para: 'Medir y mostrar anuncios (píxel de Meta), si lo aceptas.',
        donde: 'Irlanda y Estados Unidos.',
        garantia: 'Marco de Privacidad de Datos UE-EE. UU. y cláusulas contractuales tipo.',
      },
      linkedin: {
        para: 'Medir y mostrar anuncios (LinkedIn Insight Tag), si lo aceptas.',
        donde: 'Estados Unidos.',
        garantia: 'Marco de Privacidad de Datos UE-EE. UU. y cláusulas contractuales tipo.',
      },
    },
  },
};
