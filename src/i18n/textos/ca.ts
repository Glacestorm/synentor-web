// Textos en catalán (idioma principal). Reglas: nada que el producto no haga hoy (diseño §6); «en desarrollo inminente
// y adaptación a medida del cliente» solo donde el §7.0 lo dice; ningún precio escrito a mano (los pone la plantilla
// desde la tarifa con {marcadores}).
import { AGENDA } from '../../datos/agenda';

export const ca = {
  meta: {
    marca: 'Synentor',
    lema: 'La teva empresa, connectada.',
    descripcion:
      'Consultoria d’IA i vendes amb programari propi fet a Andorra: Synentor Suite ERP-CRM multiempresa, MUV i treballs d’IA a mida.',
  },
  nav: {
    inicio: 'Inici',
    servicios: 'Serveis',
    facturacion: 'Facturació',
    precios: 'Preus',
    contacto: 'Contacte',
    demo: 'Demana una demostració',
    entrar: 'Entra',
    idioma: 'Idioma',
    menu: 'Menú',
    saltar: 'Vés al contingut',
  },
  franjaIdioma: {
    /** El nombre de este idioma tal como se escribe dentro de una frase (sustituye a {idioma}). */
    idioma: 'català',
    texto: 'Vols veure aquesta pàgina en {idioma}?',
    aceptar: 'Sí, canvia',
    cerrar: 'No, gràcies',
  },
  pie: {
    empresa: 'Empresa',
    legal: 'Legal',
    avisoLegal: 'Avís legal',
    privacidad: 'Privacitat',
    cookies: 'Galetes',
    estadisticas: 'Estadístiques de visites sense galetes (Cloudflare Web Analytics).',
    linkedin: 'Synentor a LinkedIn (s’obre en una pestanya nova)',
  },
  cookiesAviso: {
    titulo: 'Galetes',
    aviso: '{empresas} fan servir galetes per {finalidades}. Només s’activen si les acceptes. Pots rebutjar-les o triar-les, i canviar-ho quan vulguis amb el botó de galetes. Les dades poden sortir d’Andorra i de la Unió Europea.',
    y: ' i ',
    politica: 'Política de galetes',
    aceptar: 'Acceptar-les totes',
    rechazar: 'Rebutjar-les totes',
    configurar: 'Configurar',
    guardar: 'Desar la tria',
    siempre: 'Sempre actives',
    flotante: 'Configuració de galetes',
    necesarias: { nombre: 'Necessàries', texto: 'L’idioma que tries (galeta «lang», 1 any), la teva decisió sobre les galetes («synentor_consentimiento», 12 mesos) i la verificació antirobots dels formularis (Cloudflare). No es poden desactivar.' },
    estadisticas: { nombre: 'Estadístiques', texto: 'Quines pàgines es visiten i com s’hi navega, per millorar la web. Clarity grava la sessió amb el que s’escriu tapat.', finalidad: 'mesurar les visites' },
    publicidad: { nombre: 'Publicitat', texto: 'Per mostrar anuncis de Synentor a qui ja ha visitat la web i saber si funcionen.', finalidad: 'mostrar-te anuncis de Synentor en altres webs' },
    herramientas: {
      ga4: 'Google Analytics (Google): galetes «_ga», fins a 13 mesos.',
      clarity: 'Microsoft Clarity (Microsoft): galetes «_clck», 1 any, i «_clsk», 1 dia.',
      metaPixel: 'Píxel de Meta (Meta Platforms): galeta «_fbp», 90 dies, i les de Meta al seu domini.',
      linkedin: 'LinkedIn Insight Tag (LinkedIn): galetes de LinkedIn al seu domini, fins a 1 any.',
    },
  },
  estados: {
    disponible: 'Disponible',
    inminente: 'En desenvolupament imminent',
    a_medida: 'A mida',
    inminenteLargo: 'En desenvolupament imminent i adaptació a mida del client',
  },
  inicio: {
    titulo: 'Consultoria d’IA i ERP-CRM a Andorra, Espanya i Europa',
    descripcion:
      'ERP-CRM multiempresa fet a Andorra, MUV i consultoria d’IA i vendes per a Andorra, Espanya i Europa. Mira què hi ha disponible al teu país, mòdul a mòdul.',
    portada: {
      antetitulo: 'Consultoria d’IA i vendes · Programari propi fet a Andorra',
      titulo: 'La teva empresa, connectada.',
      subtitulo:
        'Comptabilitat, nòmines, compres, vendes i tràmits en un sol lloc. Amb una IA que fa la feina repetitiva i una consultoria que t’acompanya.',
      botonDemo: 'Demana una demostració',
      botonPrecio: 'Calcula el teu preu',
      nota: 'Des de {base} al mes per empresa · {usuario} per usuari · sense impostos',
      animacion: { pausa: 'Atura l’animació', reanuda: 'Reprèn l’animació' },
      nodos: { compras: 'Compres', ventas: 'Vendes i CRM', rrhh: 'RRHH', contabilidad: 'Comptabilitat', bancos: 'Bancs', muv: 'MUV' },
    },
    problema: {
      titulo: 'Massa programes. Massa fulls de càlcul. Massa feina repetida.',
      puntos: [
        'Factures que algú ha de teclejar una a una.',
        'Nòmines i CASS que depenen d’una sola persona.',
        'Bancs que no quadren fins a final de mes.',
        'Lleis que canvien al BOPA sense que te n’adonis.',
      ],
      cierre: 'Synentor ho posa tot al mateix lloc i fa per tu la feina que es repeteix.',
    },
    pilares: {
      titulo: 'Tres maneres de fer créixer la teva empresa',
      suite: {
        titulo: 'Synentor Suite ERP-CRM',
        texto:
          'La gestió sencera de l’empresa, feta per a Andorra: comptabilitat amb el pla andorrà, tresoreria, compres, vendes i CRM, recursos humans, fiscal i jurídic.',
      },
      muv: {
        titulo: 'MUV',
        texto:
          'El cervell operatiu de l’empresa: mapes de coneixement, tasques amb responsables, dates i dependències, i una IA privada que funciona a la teva oficina.',
      },
      consultoria: {
        titulo: 'Consultoria d’IA i vendes',
        texto:
          'Diagnòstic, formació, assistents i automatitzacions. I treballs d’IA a mida, segons el teu pressupost.',
      },
      mas: 'Descobreix-ho',
    },
    ciberseguridad: {
      etiqueta: 'Disponible ben aviat',
      titulo: 'Ciberseguretat, dins del teu programa',
      texto: 'Contrasenyes filtrades, accessos estranys, simulacres de correus falsos i incidents amb els seus terminis legals. I criptografia postquàntica, en desenvolupament.',
      mas: 'Mira què hi guanyes',
    },
    rrhh: {
      titulo: 'Recursos humans d’Andorra, de debò.',
      texto:
        'Fitxa, contractes, alta a la CASS, nòmina i IRPF andorrà, vacances, horaris, fitxatge amb portal de l’empleat i finiquits. Tot connectat amb la comptabilitat.',
      puntos: [
        'Els documents de les persones es llegeixen amb una IA que funciona a les teves instal·lacions.',
        'Lectura dels documents d’identitat per omplir la fitxa en segons.',
        'Cada canvi queda registrat.',
      ],
      espana:
        'A Espanya: nòmina i lectura de convenis col·lectius del registre oficial (REGCON i BOE), en desenvolupament imminent i adaptació a mida del client.',
      dato:
        'A l’obrador on va néixer, al segon mes gairebé 8 de cada 10 persones que van treballar el mes sencer ja fitxaven des del portal de l’empleat.',
      cifra: {
        etiqueta: 'fitxaven des del portal de l’empleat',
        texto: '{fichan} de les {total} persones que van treballar el mes sencer ({mes}), a l’obrador on va néixer Synentor.',
        fuente: 'Dada mesurada: recompte a la base del programa, sense dades de persones.',
      },
    },
    multiempresa: {
      titulo: 'Moltes empreses. Una sola instal·lació.',
      texto:
        'Cada empresa, aïllada de les altres, amb els seus usuaris i permisos. Ideal per a grups i gestories: canvies d’empresa en un moment.',
      puntos: ['Pagues per empresa i per usuari, no per cada persona de la plantilla.', '{usuario} per usuari al mes, des del primer.', 'Empresa addicional: {empresaAdicional} al mes.'],
    },
    ia: {
      titulo: 'La teva IA, a casa teva.',
      texto:
        'Les factures dels proveïdors i els documents de les persones es llegeixen amb una IA que funciona en un equip de la teva empresa. Aquests documents no surten cap al núvol.',
    },
    compras: {
      titulo: 'Les factures es llegeixen soles.',
      texto:
        'Envia-les per correu o deixa-les en una carpeta: Synentor les llegeix, dona d’alta el proveïdor si cal i prepara l’esborrany perquè només l’hagis de revisar.',
      pasos: ['Factura per correu', 'La IA la llegeix', 'Esborrany per revisar', 'Comptabilitzada'],
    },
    bancos: {
      titulo: 'Qualsevol banc, conciliat.',
      texto: 'Norma 43, OFX, MT940, CAMT.053, CSV o Excel: Synentor llegeix l’extracte i et proposa la conciliació.',
      pasos: ['Extracte del banc', 'Moviments llegits', 'Conciliació proposada', 'La confirmes'],
    },
    juridico: {
      titulo: 'La llei andorrana, vigilada.',
      texto:
        'Vigilància del BOPA, tràmits oficials amb els seus terminis, juntes de socis i prevenció del blanqueig per a subjectes obligats.',
    },
    historia: {
      titulo: 'Neix dins d’una empresa real.',
      texto:
        'Synentor no és una maqueta: va néixer gestionant cada dia una empresa andorrana, un obrador amb botigues. Cada pantalla s’ha fet resolent un problema de veritat.',
      fundador: {
        titulo: '37 anys d’experiència en banca.',
        texto: 'El fundador de Synentor va treballar 37 anys en el sector bancari. Avui posa aquesta experiència al servei de la teva empresa.',
      },
    },
    precio: {
      titulo: 'Un preu clar, sense sorpreses.',
      texto: 'Tria els mòduls que necessites i mira el total al moment. Els que van junts s’afegeixen sols.',
      boton: 'Calcula el teu preu',
    },
    final: {
      titulo: 'Parlem de la teva empresa.',
      texto: 'Et mostrem Synentor amb casos com el teu i et diem, sense compromís, per on començaríem.',
      boton: 'Demana una demostració',
    },
  },
  contacto: {
    titulo: 'Contacte: demana una demostració · Synentor',
    descripcion: 'Escriu-nos i et responem en un dia laborable, de dilluns a divendres de 9:00 a 18:00. Som a les Escaldes-Engordany (Andorra).',
    encabezado: 'Parlem.',
    entrada: 'Explica’ns què necessites. Et responem en un dia laborable, de dilluns a divendres de 9:00 a 18:00 (hora d’Andorra).',
    datos: 'Dades de contacte',
    correo: 'Correu',
    telefono: 'Telèfon',
    direccion: 'Adreça',
    horario: 'Horari',
    horarioTexto: 'De dilluns a divendres, de 9:00 a 18:00 (hora d’Andorra)',
    despues: {
      titulo: 'Què passa després',
      pasos: [
        'Rebem el teu missatge al correu de l’empresa.',
        'Et responem en un dia laborable.',
        'Si ho vols, et preparem una proposta per escrit.',
      ],
    },
    formulario: {
      titulo: 'Envia’ns un missatge',
      nombre: 'Nom',
      correo: 'Correu electrònic',
      empresa: 'Empresa',
      telefono: 'Telèfon',
      asunto: 'Assumpte',
      asuntos: {
        informacion: 'Informació general',
        demostracion: 'Demanar una demostració',
        facturacion: 'Synentor Facturació: informació o demostració',
        pedido: 'Sol·licitud de comanda',
        centralita: 'Centraleta amb IA per a consultoris',
        precios: 'Preus i pressupost',
        consultoria: 'Consultoria d’IA i vendes',
        muv: 'MUV',
        web: 'Disseny de pàgines web',
        gestorias: 'Paquet per a despatxos i gestories',
        otro: 'Altres',
      },
      mensaje: 'Missatge',
      consentimiento: 'He llegit la {politica} i accepto que feu servir aquestes dades per respondre’m.',
      politica: 'política de privacitat',
      obligatorio: 'obligatori',
      enviar: 'Envia el missatge',
      enviando: 'S’està enviant…',
      contador: '{n} de {max}',
      ok: 'Enviat. Et respondrem en un dia laborable.',
      errores: {
        datos: 'Revisa els camps marcats: falta alguna dada o no és vàlida.',
        robot: 'No hem pogut comprovar que no ets un robot. Torna-ho a provar.',
        envio: 'No s’ha pogut enviar ara mateix.',
        red: 'No hi ha connexió.',
      },
      alternativa: 'Escriu-nos directament a {correo}.',
      sinJs: 'Si el formulari no funciona, escriu-nos a {correo}.',
    },
  },
  servicios: {
    titulo: 'ERP-CRM, IA i webs a Andorra, Espanya i Europa · Synentor',
    descripcion:
      'Synentor Suite ERP-CRM mòdul a mòdul i què hi ha disponible a Andorra, Espanya i Europa. MUV, consultoria d’IA i vendes, energia, migracions i webs.',
    encabezado: 'Programa de gestió, IA i webs, sense lletra petita.',
    entrada:
      'Programari propi i consultoria. A cada mòdul et diem si funciona avui al teu país, si està en desenvolupament imminent o si s’adapta a mida.',
    columnas: { andorra: 'Andorra', espana: 'Espanya', otros: 'Portugal, França, Itàlia i Alemanya' },
    suite: {
      titulo: 'Synentor Suite ERP-CRM',
      texto: 'La gestió de l’empresa en un sol lloc. Pagues per empresa i pels mòduls que facis servir.',
      requiere: 'Requereix {modulo}',
      idiomaPrograma:
        'Les pantalles del programa són en català i castellà. Altres idiomes, en desenvolupament imminent i adaptació a mida del client.',
    },
    modulos: {
      base: {
        nombre: 'Synentor Base',
        texto:
          'El motor multiempresa: usuaris i permisos, còpies de seguretat, IA local, entrada única de documents, mestres, fitxa d’empresa i llibre d’actes, comptabilitat amb el pla andorrà, tresoreria i conciliació bancària, quadre de comandament i informes.',
      },
      compras: {
        nombre: 'Compres intel·ligents',
        texto:
          'Les factures dels proveïdors arriben per correu o en una carpeta i es llegeixen soles: alta del proveïdor si cal i esborrany per revisar.',
      },
      ventas_crm: {
        nombre: 'Vendes i CRM',
        texto: 'Clients, projectes, contactes, mapa comercial i registre de factures emeses amb l’IGI.',
      },
      rrhh: {
        nombre: 'Recursos humans i nòmines',
        texto:
          'Fitxa, contractes, alta a la CASS, nòmina i IRPF andorrà, vacances, horaris, fitxatge, portal de l’empleat i finiquits.',
      },
      fiscal: { nombre: 'Fiscal', texto: 'IGI, impost de societats, presentacions i impresos de la DTF. Funciona només amb la Base; amb Compres i Vendes, l’IGI es quadra amb les factures.' },
      juridico: {
        nombre: 'Jurídic i tràmits',
        texto: 'Vigilància del BOPA, tràmits oficials amb els seus terminis, expedients i juntes de socis. El llibre d’actes societaris va a la Base.',
      },
      pbc: {
        nombre: 'Prevenció del blanqueig',
        texto: 'El dossier de cada client per als subjectes obligats: qüestionaris, model de risc, decisions i comunicacions a la UIFAND.',
      },
      productos: { nombre: 'Productes, escandalls i estoc', texto: 'Productes, receptes amb el seu cost i estoc.' },
      costes: {
        nombre: 'Control de costos de compra',
        texto: 'Comparador de preus per proveïdor i article, control de la comanda i avisos de pujades. Amb receptes, el cost de cadascuna; amb el TPV, consum teòric i marge per peça.',
      },
      tpv: {
        nombre: 'TPV i caixa',
        texto: 'Les vendes del TPV HIOPOS i la caixa CashDro, cada dia a la comptabilitat. CashDro, en una sola empresa per instal·lació.',
      },
      electrica: {
        nombre: 'C. Elèctrica',
        texto:
          'Per a assessors energètics: expedients, clients, subministraments i CUPS, factures amb el seu PDF, contractes i venciments, comparació amb el teu catàleg de tarifes, informe i proposta en PDF, seguiment de l’estalvi i portal del client. Mercat elèctric espanyol, tarifes de fins a 3 períodes.',
      },
    },
    costes: {
      titulo: 'Control de costos de compra',
      texto: 'Cada factura i cada albarà que arriben a Compres es converteixen en informació per comprar millor. {precio} al mes, com a complement de Compres.',
      puntos: [
        'Comparador de preus: cada línia es passa a preu per quilo, litre o unitat, i per article veus quin proveïdor surt més barat i quant t’hauries estalviat. Cada xifra obre la seva factura original.',
        'Cistella de compra: prepara comandes en esborrany al proveïdor més barat.',
        'Historial de preus pagats, ofertes de tarifes dels proveïdors i preus sospitosos.',
        'Descomptes de cada proveïdor i control de la comanda: el que s’ha demanat, el que s’ha rebut i el que s’ha facturat, contra el preu promès.',
        'Avisos al quadre de comandament quan un proveïdor apuja un article un 8 % o més, quan pagues més que a un altre proveïdor pel mateix o quan una factura supera el preu de la comanda.',
      ],
      condicionesTitulo: 'Amb receptes i TPV',
      condiciones: [
        'Amb receptes (mòdul Productes): el cost viu de cada recepta amb els últims preus pagats.',
        'Amb receptes i el TPV connectat (avui, HIOPOS): el consum teòric davant del que s’ha comprat i el marge per peça.',
      ],
      nota: 'Cada descripció del proveïdor s’associa una vegada al seu article. Els avisos es veuen al quadre de comandament; no arriben per correu.',
      enlace: 'Afegeix-lo a la calculadora',
    },
    gestorias: {
      titulo: 'Paquet Despatxos i gestories',
      estado: 'Disponible a Andorra; en altres països, a mida',
      texto: 'Per a despatxos que porten la comptabilitat, els impostos i les nòmines de les empreses dels seus clients, tot en una sola instal·lació.',
      precio: '{precio} al mes',
      puntos: [
        'Inclou Comptabilitat, Compres amb lectura de factures, Vendes, Fiscal i Nòmines.',
        '{empresas} empreses client incloses.',
        'Empresa client addicional: {empresa} al mes, fins a {max} empreses.',
        'Nòmines: {nomina} per persona i mes.',
        'Cada usuari del despatx: {usuario} al mes.',
        'Amb més de {max} empreses, sota proposta.',
      ],
      ejemplo: 'Exemple: {empresasEj} empreses, {personasEj} persones i {usuariosEj} usuaris, {totalEj} al mes.',
      condiciones: 'Només per a despatxos professionals que porten empreses dels seus clients. Per a Andorra; en altres països, a mida. Sense impostos, pagament anual.',
      boton: 'Demana una proposta',
    },
    muv: {
      titulo: 'MUV',
      texto:
        'El cervell operatiu de l’empresa: mapes de coneixement, tasques amb responsables, dates i dependències, i una IA privada que funciona a la teva oficina.',
      plazos:
        'Calcula terminis processals i administratius d’Espanya i d’Andorra amb els seus calendaris oficials i els converteix en tasques del mapa. Si la norma admet dues lectures, mostra totes dues i pren la data més primerenca, i avisa si el calendari de l’any encara no s’ha publicat.',
      familyOffices:
        'També per a family offices: el mapa de cada família en un sol lloc, amb el seu patrimoni, les seves societats, els seus documents, les seves decisions i el que venç. Porta cinc plantilles de partida: mapa patrimonial, govern familiar i successió, operació d’inversió, obligacions i venciments, i alta d’una família. No valora carteres ni es connecta amb bancs.',
      precio: 'Llicència per usuari i mes, amb pagament anual, des del primer usuari: de l’1r al {hasta1}è, {precio1}; del {desde2}è al {hasta2}è, {precio2}; del {desde3}è al {hasta3}è, {precio3}. Amb més de {max} usuaris, a mida.',
      equipos: 'Equips recomanats (pagament únic, preu orientatiu): Bàsic, des de {basico}: no mou la IA que redacta. Complet, des de {completo}: porta targeta gràfica i mou tota la IA. El preu final va al pressupost, amb el del proveïdor del dia: la memòria i les targetes gràfiques estan pujant.',
      enDesarrollo: 'Encara no té aplicació mòbil: en desenvolupament.',
    },
    consultoria: {
      titulo: 'Consultoria d’IA i vendes',
      texto:
        'Som una consultoria d’IA i de vendes. Diagnòstic, formació, assistents, automatitzacions i treballs d’IA a mida, segons el teu pressupost.',
      categorias: {
        estrategia: 'Estratègia i diagnòstic',
        formacion: 'Formació',
        asistentes: 'Assistents i atenció al client',
        automatizacion: 'Automatització de processos',
        documentos: 'Documents i coneixement',
        datos: 'Dades, analítica i previsió',
        medida: 'Desenvolupament a mida',
        cumplimiento: 'Compliment i governança',
        soporte: 'Suport i manteniment',
      },
      desde: 'des de {precio}',
      cuota: 'i des de {cuota} al mes',
      nota: 'Preus per a una microempresa, sense impostos (catàleg del {fecha}). Per a empreses més grans, segons la proposta.',
      medida: 'Treballs d’IA a mida: et fem el pressupost.',
    },
    energia: {
      titulo: 'Energia',
      texto: 'T’ajudem a pagar menys llum i a saber on es gasta cada quilowatt.',
      particulares: {
        titulo: 'Estudi de factura per a particulars',
        texto: 'Revisem la teva factura i la potència contractada per {precio}. Te’l tornem si no trobem un estalvi d’almenys {precio} a l’any.',
      },
      empresas: {
        titulo: 'Empreses (Espanya)',
        texto:
          '{precio} per subministrament, o a èxit: el {porcentaje} de l’estalvi comprovat dels 12 primers mesos. Sense estalvi, no cobrem. Tarifes de 6 períodes, hospitals i promotores: a mida.',
      },
      comisiones: 'Avui no cobrem cap comissió de cap comercialitzadora: et recomanem el que et convé a tu.',
      monitorizacion: {
        titulo: 'Monitorització amb Home Assistant i Grafana',
        texto: 'Mesurem el consum de cada quadre elèctric i el veus en un tauler. Les dades es queden en un equip al teu edifici.',
        vivienda: 'Habitatge o petit negoci (1 quadre)',
        pyme: 'Pime o comerç (fins a 6 quadres)',
        edificio: 'Edifici, hotel o promotora',
        granConsumidor: 'Hospital o gran consumidor',
        instalacionDesde: 'Instal·lació des de {precio}',
        instalacionMedida: 'Instal·lació a mida',
        cuota: '{precio} al mes',
        cuotaDesde: 'des de {precio} al mes',
        incluye: 'La instal·lació inclou els mesuradors d’aquests punts. La quota inclou manteniment, còpies, actualitzacions i un informe mensual.',
      },
      programa: 'Ets assessor energètic? Mira C. Elèctrica, a la Suite.',
    },
    migracion: {
      titulo: 'Migració i convivència',
      texto: 'Portem les teves dades del programa anterior. Només et prometem el que avui s’importa de veritat.',
      arranque: {
        nombre: 'Arrencada',
        texto: 'Proveïdors, empleats, productes i contactes des de CSV o Excel; extractes de qualsevol banc (Norma 43, Excel, OFX, QIF, MT940, CAMT.053).',
        precio: '{precio}',
      },
      contabilidad: {
        nombre: 'Comptabilitat anterior (Andorra)',
        texto: 'Diari, majors i sumes i saldos, comprovats i incorporats; estats del 805-B; llibre de factures emeses; factures de proveïdor en PDF.',
        precio: '{precio} el primer exercici i {adicional} cada un més',
      },
      personal: {
        nombre: 'Personal (Andorra)',
        texto: 'Històric de nòmines, cotitzacions de la CASS, vacances i hores.',
        precio: '{precio} fins a {personas} persones',
      },
      aMedida:
        'La resta (clients, cobraments i pagaments pendents, estoc inicial, immobilitzat, connexió directa amb altres programes): a mida.',
      garantia:
        'Garantia: si la migració contractada no està en marxa en {dias} dies des que ens dones totes les teves dades, el primer mes de quota és gratis.',
      convivencia: {
        titulo: 'Convivència amb el teu programa',
        texto:
          'Si vols seguir amb el teu programa una temporada, carreguem cada mes el que exporta: {puesta} de posada en marxa i {cuota} al mes, fins a {cargas} càrregues al mes. Una connexió directa, a mida.',
      },
    },
    portal: {
      titulo: 'Portal de l’empleat',
      texto: 'Nòmines, documents, vacances, sol·licituds, fitxatge, perfil i certificats, des de qualsevol navegador.',
      dato:
        'A l’obrador on va néixer, al segon mes gairebé 8 de cada 10 persones que van treballar el mes sencer ja fitxaven des del portal. Sense paper i sense cap fitxatge a mà.',
      precio:
        'Sol, sense la resta del programa: {cuota} al mes fins a {personas} persones, {adicional} per persona més i {implantacion} d’implantació.',
      incluido: 'Amb Recursos humans, ja hi va inclòs.',
    },
    webs: {
      titulo: 'Pàgines web',
      texto: 'Webs ràpides, en diversos idiomes, amb un formulari que envia de debò i estadístiques sense galetes. Aquesta mateixa web l’hem feta així.',
      esencial: { nombre: 'Web Essencial', texto: 'Una pàgina de presentació, en 1 o 2 idiomes.' },
      profesional: { nombre: 'Web Professional', texto: 'Fins a 6 pàgines, 3 idiomes i posicionament bàsic.' },
      premium: {
        nombre: 'Web Premium',
        texto: 'Fins a 12 pàgines, fins a 7 idiomes, disseny de marca i una calculadora o configurador a mida.',
      },
      desde: 'des de {precio}',
      tienda: 'Botiga en línia: a mida, segons pressupost.',
      extras: 'Pàgina addicional, {pagina}; idioma addicional, {idioma} (la revisió nativa, a part).',
      mantenimiento: 'Manteniment: {basico} al mes (1 hora de canvis) o {plus} al mes (3 hores i informe mensual de visites).',
    },
    ciberseguridad: {
      etiqueta: 'Disponible ben aviat',
      titulo: 'Ciberseguretat: Synentor Escudo',
      texto: 'La seguretat de la teva empresa, dins del mateix programa amb què la gestiones. Quins equips i comptes tens, què falla i què cal fer, explicat amb paraules normals.',
      ventajasTitulo: 'Què hi guanyes',
      ventajas: [
        { titulo: 'Res per instal·lar als equips', texto: 'Aprofita el que Synentor ja sap: comptes, doble factor, accessos i còpies de seguretat. La resta l’apuntes en un inventari senzill.' },
        { titulo: 'Contrasenyes filtrades', texto: 'Comprova si una contrasenya ha sortit en filtracions conegudes sense enviar-la: la contrasenya no surt del teu navegador.' },
        { titulo: 'Accessos estranys', texto: 'Un avís quan algú entra a Synentor des d’una xarxa o un aparell nous, o fora de l’horari.' },
        { titulo: 'Un equip que no hi cau', texto: 'Simulacres de correus falsos i un curs per a qui premi l’enllaç. Els resultats es mostren en conjunt.' },
        { titulo: 'Incidents amb els terminis a la vista', texto: 'Guia pas a pas i compte enrere dels avisos a l’autoritat: 24 hores, 72 hores i un mes, segons la llei andorrana (Llei 22/2022) i la directiva europea NIS2.' },
        { titulo: 'Proves per a qui les demani', texto: 'Un PDF amb el que compleixes i el que falta, per a la teva asseguradora o els teus clients. El que no se sap surt com a «sense dades», mai com a bo.' },
      ],
      nota: 'No substitueix l’antivirus, i el PDF no és un certificat.',
      boton: 'Avisa’m quan estigui disponible',
      poscuantica: {
        etiqueta: 'En desenvolupament',
        titulo: 'Criptografia postquàntica: protegits també demà.',
        texto: 'Els ordinadors quàntics podran trencar part del xifratge que avui fa servir tothom. La criptografia postquàntica utilitza algoritmes pensats per resistir-los, i l’estem preparant per al mòdul de Ciberseguretat.',
        puntos: [
          { titulo: 'Per què ara', texto: 'El que avui es roba xifrat es pot guardar i desxifrar d’aquí a uns anys. Esperar que arribi el problema és fer tard.' },
          { titulo: 'Amb normes públiques', texto: 'Partim dels algoritmes que el NIST, l’institut de normes dels Estats Units, va publicar el 2024 (FIPS 203 i FIPS 204). Res de xifratges inventats.' },
          { titulo: 'Primer, el que ha de durar', texto: 'La prioritat és la informació que ha de continuar protegida d’aquí a molts anys: contractes, nòmines i llibres comptables.' },
        ],
        nota: 'Synentor encara no la inclou. Ho direm aquí quan funcioni.',
      },
    },
    centralita: {
      titulo: 'Centraleta amb IA per a consultoris',
      etiqueta: 'Pròximament',
      texto:
        'Una centraleta que respon les trucades dels pacients les 24 hores: reserves, anul·lacions i canvis de cita, llista d’espera i recordatoris. Sempre diu al pacient que parla amb una IA. Per a consultoris mèdics i clíniques dentals d’Andorra i Espanya.',
      boton: 'Vull més informació',
    },
    implantacion: {
      titulo: 'Implantació i suport',
      texto: 'Instal·lem, configurem, carreguem les dades i formem el teu equip: {jornada} la jornada; la Suite, des de {minimo} jornades.',
      soporte: 'Suport per correu i telèfon, de dilluns a divendres de 9:00 a 18:00 (hora d’Andorra), amb resposta en un dia laborable. Amb la Suite, {horas} hores de suport al mes incloses (no s’acumulen); cada hora de més, {hora} sense impostos.',
    },
  },
  facturacion: {
    titulo: 'Programa de facturació per a Andorra amb IGI · Synentor',
    descripcion:
      'Facturació en línia per a autònoms, pimes i empreses d’Andorra: factures amb IGI, pressupostos, cobraments, compres, bancs i informes.',
    antetitulo: 'Synentor Facturació',
    encabezado: 'Factura a Andorra sense complicar-te.',
    entrada:
      'Un programa de facturació en línia, fet per a l’IGI i el NRT: factures, pressupostos, cobraments, compres, bancs i informes, des de qualsevol navegador.',
    solicitar: 'Demana informació o una demostració',
    entrar: 'Entra',
    entrarNota: 'Si ja ets client, entra a {url}.',
    sinDemo: 'La demostració te la fem nosaltres: no hi ha cap demo oberta al públic.',
    paraQuien: {
      titulo: 'Per a qui és',
      perfiles: [
        { t: 'Autònoms', p: 'Factures i cobraments en ordre, i l’IGI del trimestre preparat per a la teva gestoria, sense fulls de càlcul.' },
        { t: 'Pimes', p: 'Cada persona amb el seu usuari i els seus permisos, compres i despeses, bancs i remeses de rebuts.' },
        { t: 'Empreses', p: 'Usuaris il·limitats, diverses sèries i plantilles, i comptabilitat, inventari o factura electrònica quan els necessitis.' },
      ],
      nota: 'Avui és per a empreses i professionals d’Andorra: IGI, NRT i la DTF. Per a Espanya, encara no.',
    },
    funciones: {
      titulo: 'Què fa',
      grupos: [
        {
          t: 'Vendes',
          p: [
            'Factures, pressupostos, comandes i albarans, i el pas de l’un a l’altre.',
            'Factures recurrents que es fan soles.',
            'Rectificatives, cobraments i venciments.',
            'Marcar diverses factures com a cobrades alhora, amb el seu venciment o la data que triïs.',
            'PDF amb el teu logotip, els teus colors i la teva plantilla.',
            'Enviament per correu des del teu propi compte (Microsoft 365, Gmail o un altre servidor de correu).',
            'Un enllaç privat perquè el teu client vegi i descarregui la seva factura.',
          ],
        },
        {
          t: 'Compres',
          p: ['Compres i despeses amb els seus documents adjunts.', 'Ordres de compra als proveïdors.', 'Nòmines amb la CASS.'],
        },
        {
          t: 'IGI',
          p: [
            'IGI repercutit i suportat de cada trimestre, per preparar el model 900.',
            'IGI calculat línia a línia o sobre el total.',
            'La presentació a la DTF la fas tu o la teva gestoria.',
          ],
        },
        {
          t: 'Bancs',
          p: [
            'Comptes de banc i caixa.',
            'Importes l’extracte del banc (CSV) i concilies cada moviment amb el seu cobrament o el seu pagament.',
            'Remeses de rebuts domiciliats en un fitxer SEPA.',
          ],
        },
        {
          t: 'Gestió',
          p: [
            'Inici amb les teves xifres clau en targetes: cada xifra s’obre en el seu detall i una «i» explica d’on surt.',
            'Gràfics a la pantalla Anàlisi: tries el tipus i el període, compares anys i els exportes en PNG, PDF o Excel.',
            'Contactes i productes, amb etiquetes, camps propis i tarifes de preu per client.',
            'Sèries i numeració, amb el número següent editable.',
            'Més de 30 informes (vendes per client, producte o parròquia, cobraments, compres i impostos), en CSV o Excel.',
            'Un cercador per a tot el programa.',
          ],
        },
        {
          t: 'Equip i seguretat',
          p: [
            'Usuaris amb permisos i invitacions per enllaç.',
            'Doble factor i entrar amb Google.',
            'Accés amb data de fi per al personal temporal.',
            'Registre de l’activitat.',
          ],
        },
      ],
      idiomas: 'Menús en català, castellà, anglès, francès i portuguès.',
      importar: 'Si vens de FacturaDirecta, importem el teu històric.',
    },
    capturas: {
      titulo: 'Així es veu',
      nota: 'Captures de la demostració, amb una empresa i unes dades inventades.',
      lista: [
        { alt: 'Pantalla d’inici amb targetes d’ingressos, despeses i benefici, xifres clau i gràfics', pie: 'Inici: les teves xifres clau en targetes; cadascuna s’obre en el seu detall.' },
        { alt: 'Llista de factures amb una factura dictada en preparació', pie: 'Factures, amb una factura dictada (mòdul Facturar per veu).' },
        { alt: 'Comparació dels ingressos de tres anys, mes a mes, en un gràfic de línies', pie: 'Comparació entre anys (mòdul Informes avançats).' },
        { alt: 'Llista de clients en risc o perduts, amb el seu motiu probable i el seguiment', pie: 'Clients en risc o perduts segons el seu ritme de compra (mòdul Recuperar clients).' },
        { alt: 'Editor d’una campanya amb una oferta amb codi i els botons per redactar amb IA i traduir', pie: 'Una campanya amb oferta, redactada amb IA i traduïda (mòdul Campanyes).' },
        { alt: 'Resum de l’IGI repercutit i suportat d’un trimestre', pie: 'L’IGI del trimestre, per preparar el model 900.' },
        { alt: 'Assistent d’IA local responent sobre els millors clients', pie: 'L’assistent d’IA privada respon sobre les teves xifres (mòduls d’IA).' },
        { alt: 'Remesa de rebuts domiciliats a punt per generar el fitxer SEPA', pie: 'Remeses: els rebuts domiciliats, en un fitxer SEPA.' },
      ],
    },
    datos: {
      titulo: 'Les teves dades, al servidor de Synentor',
      puntos: [
        'El programa funciona al servidor propi de Synentor, al Pirineu, dins de la Unió Europea.',
        'Cada empresa només veu les seves dades, i nosaltres no hi entrem sense el teu permís.',
        'Còpies de seguretat xifrades, connexió xifrada i doble factor.',
      ],
      mas: 'Més detall a la {privacidad}.',
      privacidad: 'política de privadesa',
    },
    tarifa: {
      titulo: 'Tarifa',
      entrada: 'Preu per empresa i al mes, sense IGI. Pagament mensual o anual.',
      planes: {
        autonomo: { nombre: 'Autònom', usuarios: '1 usuari' },
        pyme: { nombre: 'Pime', usuarios: '3 usuaris' },
        empresa: { nombre: 'Empresa', usuarios: 'Usuaris il·limitats' },
      },
      recomendado: 'Recomanat',
      alMes: '{precio} al mes',
      alAnio: 'o {precio} l’any amb pagament anual',
      usuarioAdicional: 'Usuari addicional als plans Autònom i Pime: {precio} al mes.',
      incluyeTitulo: 'Tots els plans inclouen',
      incluye: [
        'Totes les funcions de facturació d’aquesta pàgina.',
        'L’allotjament al servidor de Synentor i les còpies de seguretat.',
        'Les actualitzacions i el suport.',
      ],
      packs: {
        titulo: 'Packs de mòduls',
        gestion: { nombre: 'Pack Gestió', texto: 'Tots els mòduls de gestió.' },
        ia: { nombre: 'Pack IA privada', texto: 'Tots els mòduls d’IA privada.' },
        todo: { nombre: 'Tot inclòs', texto: 'Tots els mòduls, també Campanyes de màrqueting, Vendes en línia, Projectes i hores i TPV de taulell.' },
        porSeparado: 'Per separat: {precio} al mes.',
        nota: 'Els packs se sumen al pla. Els mòduls en preparació entren al seu pack quan estiguin a punt, sense cost addicional.',
      },
      modulos: {
        titulo: 'Mòduls',
        grupos: { gestion: 'Gestió', ia: 'IA privada', todo: 'Vendes, projectes i màrqueting' },
        modulo: 'Mòdul',
        precio: 'Preu',
        preparacion: 'En preparació',
        requiereVoz: 'Requereix el mòdul Veu.',
        lista: {
          inventario: { nombre: 'Inventari', texto: 'Existències per magatzem, entrades i sortides amb les compres i les vendes, traspassos i valoració.' },
          contabilidad: { nombre: 'Comptabilitat', texto: 'Assentaments automàtics de factures, compres, cobraments i nòmines, pla de comptes editable i llibres.' },
          corregir: { nombre: 'Corregir factures', texto: 'Corregeixes una factura ja emesa i el programa fa la rectificativa per la diferència, amb l’historial.' },
          recobro: { nombre: 'Recobrament automàtic', texto: 'Recordatoris per correu de les factures vençudes.' },
          anomalias: { nombre: 'Detector d’anomalies', texto: 'Avisa de compres repetides, imports fora del normal, forats a la numeració o un IGI diferent de l’habitual.' },
          facturaElectronica: { nombre: 'Factura electrònica', texto: 'PDF signat per al portal de factures del Govern i format UBL per a la xarxa Peppol. {incluidas} factures al mes incloses; {precio} cadascuna de més.' },
          informesAvanzados: { nombre: 'Informes avançats', texto: 'Comparativa de fins a 4 anys, classificació ABC, clients en risc, cohorts, estacionalitat i quadre d’indicadors en PDF.' },
          recuperarClientes: { nombre: 'Recuperar clients', texto: 'Detecta els clients en risc o perduts segons el ritme de compra de cadascun, amb un motiu probable tret de les seves dades, el seguiment, un correu que revises abans d’enviar-lo i els euros recuperats.' },
          archivoDocumentos: { nombre: 'Arxiu de documents', texto: 'Desa a la fitxa de cada client pressupostos, contractes i altres documents en PDF o imatge sense límit d’espai. Sense el mòdul, 100 MB per empresa.' },
          asistente: { nombre: 'Assistent del programa', texto: 'T’explica com fer cada cosa al programa.' },
          agenteDatos: { nombre: 'Agent de dades', texto: 'Respon preguntes sobre les teves xifres, només llegint: mai no canvia res.' },
          agenteNormativo: { nombre: 'Agent normatiu d’Andorra', texto: 'Llegeix el BOPA cada dia i t’avisa del que afecta la teva facturació; un canvi només s’aplica si l’aproves.' },
          coordinador: { nombre: 'Coordinador d’agents', texto: 'Passa cada pregunta a l’agent que toca.' },
          voz: { nombre: 'Veu', texto: 'Parles amb el programa i n’escoltes les respostes.' },
          facturarPorVoz: { nombre: 'Facturar per veu', texto: 'Dictes la factura i el programa prepara un esborrany perquè el revisis.' },
          escaner: { nombre: 'Escàner de compres', texto: 'Llegeix les factures dels proveïdors i els tiquets i proposa la compra, amb les seves comprovacions.' },
          resumenDiario: { nombre: 'Resum diari per veu', texto: 'Cada dia, un resum parlat de cobraments, pagaments i avisos.' },
          analisisClientes: { nombre: 'Anàlisi IA de clients', texto: 'El programa calcula les xifres de cada client (evolució, què compra, com paga i el seu risc) i la IA privada les interpreta.' },
          campanas: { nombre: 'Campanyes de màrqueting', texto: 'Correus als teus clients des del teu propi compte, amb la baixa i els consentiments. Ofertes amb codi i reserva, calendari anual d’Andorra i textos redactats amb IA i traduïts a 5 idiomes. Sense límit de Synentor: s’envien per tandes segons els límits del teu proveïdor de correu.' },
          ventasEnLinea: { nombre: 'Vendes en línia', texto: 'Els teus clients paguen amb targeta des de l’enllaç de cada factura, amb el TPV virtual del teu banc (Redsys), i el cobrament s’apunta sol. Les comandes pagades de la teva botiga Shopify arriben com a esborranys de venda. Les comissions del banc van a part.' },
          proyectos: { nombre: 'Projectes i hores', texto: 'Projectes amb client i pressupost d’hores. Cada persona apunta les seves hores, a mà o amb el cronòmetre; les pendents passen a factura amb un clic i cada projecte mostra el facturat, les despeses i el marge. Preu fix amb tots els usuaris.' },
          tpv: { nombre: 'TPV de taulell', texto: 'Ven al taulell des del navegador, amb el lector de codis de barres: efectiu, targeta (al datàfon del teu banc) o mixt, tiquet i tancament de caixa amb el desquadrament. Cada venda és una factura simplificada. Inclou una caixa; cada caixa més, {cajaExtra} al mes.' },
        },
        notaIa:
          'La IA privada funciona en equips de Synentor, no en serveis d’IA al núvol. Si en algun moment no està disponible, el programa continua funcionant sense ella i t’avisa.',
      },
      condiciones: {
        titulo: 'Condicions',
        puntos: [
          'Pagament mensual: el preu de la tarifa, cada mes. Pagament anual: {meses} mensualitats per avançat ({gratis} mesos gratis).',
          'Permanència mínima: {permanenciaMensual} mesos amb pagament mensual i {permanenciaAnual} mesos amb pagament anual.',
          'Renovació automàtica. Per donar-se de baixa, avís {preavisoMensual} dies abans del final del mes (pagament mensual) o {preavisoAnual} dies abans del venciment (pagament anual).',
          'Pujar de pla o afegir mòduls, quan vulguis; baixar o treure’n, a la renovació següent.',
          'Un cop l’any, el preu s’actualitza amb l’IPC d’Andorra, com a màxim un {tope}, i t’ho avisem {aviso} dies abans.',
          'En acabar, pots descarregar les teves dades. Per conservar les factures, mode arxiu de només consulta: {archivo} al mes.',
          'Pausa de temporada (pagament mensual): d’1 a 6 mesos l’any, en només consulta i amb la numeració intacta, per {pausa} al mes.',
          'Prova de 30 dies: l’activem nosaltres si ens la demanes.',
          'Només per a empreses i professionals.',
        ],
      },
      servicios: {
        titulo: 'Serveis',
        puesta: 'Posada en marxa (opcional): {precio}, pagament únic.',
        desarrollo: 'Desenvolupament a mida: {precio} l’hora.',
      },
      nota: 'Preus sense IGI ({igi}). El que val és el contracte que signem amb tu.',
    },
    cierre: {
      titulo: 'Ho mirem junts?',
      texto: 'Explica’ns com factures avui i t’ensenyem el programa amb dades de prova.',
    },
  },
  precios: {
    titulo: 'Preus de l’ERP-CRM i de MUV a Andorra, Espanya i Europa',
    descripcion: 'Tria país, mòduls i persones i calcula al moment el preu de Synentor Suite ERP-CRM i de MUV. Sense impostos i, a Andorra, també amb l’IGI.',
    encabezado: 'Calcula el preu del teu programa de gestió.',
    entrada: 'Tria el país, els mòduls i les persones. El total surt al moment, sense impostos; a Andorra, també amb l’IGI.',
    configurador: {
      pais: 'País',
      paises: { AD: 'Andorra', ES: 'Espanya', PT: 'Portugal', FR: 'França', IT: 'Itàlia', DE: 'Alemanya', BE: 'Bèlgica', LU: 'Luxemburg', CH: 'Suïssa', UE: 'Un altre país de la UE', OTRO: 'Fora de la UE i de Suïssa' },
      modalidad: 'On el vols',
      modalidadA: 'Instal·lat a la teva empresa',
      modalidadB: 'Allotjat per Synentor a Andorra (+{precio} al mes)',
      pago: 'Pagament',
      anual: 'Anual',
      mensual: 'Mensual (+{porcentaje})',
      suite: 'Synentor Suite ERP-CRM',
      paquete: 'Paquet Synentor Complet',
      paqueteTexto: 'Base, Compres, Vendes i CRM, Fiscal i MUV: {precio} al mes més {usuario} per usuari, amb un mínim de {usuarios}.',
      paqueteTitulo: 'Paquet',
      sinPaquete: 'Sense paquet: mòduls a la carta',
      paqueteGestion: 'Paquet Gestió',
      paqueteGestionTexto: 'Base, Compres, Vendes i CRM i Fiscal, sense MUV: {precio} al mes més {usuario} per usuari, amb un mínim de {usuarios}.',
      paqueteMicro: 'Paquet Micro',
      paqueteMicroTexto: 'Base i Fiscal, per a autònoms i microempreses: {precio} al mes més {usuario} per usuari.',
      paqueteObrador: 'Paquet Obrador',
      paqueteObradorTexto: 'Base, Compres, Productes, TPV i Recursos humans: {precio} al mes més {usuario} per usuari, amb un mínim de {usuarios}; amb el control de costos, {conCostes}.',
      conObrador: 'Amb el paquet Obrador',
      usuarios: 'Usuaris del programa',
      usuariosMinimo: 'Mínim {n} usuaris amb aquest paquet.',
      empresa: 'Empresa {n}',
      principal: 'Empresa principal',
      personas: 'Persones en plantilla',
      tiendas: 'Botigues amb TPV',
      anadirEmpresa: 'Afegeix una empresa',
      quitarEmpresa: 'Treu aquesta empresa',
      menos: 'Menys',
      mas: 'Més',
      verResumen: 'Veure el pressupost',
      alMes: 'al mes',
      muvUsuarios: 'Usuaris de MUV',
      anadidoPor: 'Afegit: el requereix un altre mòdul',
      incluidoPaquete: 'Inclòs al paquet',
      estados: { disponible: 'Disponible', inminente: 'En desenvolupament imminent', a_medida: 'A mida' },
      lineas: {
        base: 'Synentor Base',
        paquete: 'Paquet Synentor Complet',
        'empresa-adicional': 'Empresa addicional',
        personas: 'Persones en plantilla (Recursos humans)',
        'usuarios-adicionales': 'Usuaris',
        'paquete-usuarios': 'Usuaris del paquet (ERP-CRM i MUV)',
        'paquete-gestion': 'Paquet Gestió',
        'paquete-micro': 'Paquet Micro',
        'paquete-obrador': 'Paquet Obrador',
        'paquete-obrador-costes': 'Paquet Obrador amb control de costos',
        'tpv-tiendas': 'Botigues addicionals del TPV',
        'modalidad-b': 'Allotjament per Synentor',
        'muv-usuarios': 'MUV',
        'recargo-mensual': 'Pagament mensual',
        'ajuste-pais': 'Ajust per país',
      },
      resumen: 'El teu pressupost',
      cuota: 'Quota al mes',
      sinImpuestos: 'sense impostos',
      igi: 'IGI ({porcentaje})',
      total: 'Total al mes',
      implantacion: 'Implantació, des de {precio} (pagament únic)',
      avisos: {
        'impuestos-no-incluidos': 'Impostos no inclosos (IVA, TVA o MwSt., segons el país).',
        'cashdro-una-empresa': 'CashDro funciona en una sola empresa per instal·lació.',
        'volumen-empresas': 'Amb més de {max} empreses, tarifa per volum: et fem la proposta.',
        'modalidad-b-inminente': 'L’allotjament per Synentor està en desenvolupament imminent.',
        'muv-a-medida': 'Amb més de {max} usuaris de MUV, a mida.',
        'requiere-adaptacion': 'Algun mòdul no està disponible avui al teu país: en desenvolupament imminent o a mida.',
        'pais-propuesta': 'Fora de la UE i de Suïssa, et fem la proposta amb el contracte i l’impost del teu país.',
      },
      botonDemo: 'Demana una demostració',
      botonPropuesta: 'Demana la teva proposta',
      botonPedido: 'Envia la meva selecció',
      pedidoNota: 'Sense pagament a la web: et responem amb la proposta i el contracte per escrit.',
      reiniciar: 'Torna a començar',
      pedidoAsunto: 'Sol·licitud de comanda des del calculador',
      sinJs: 'El calculador necessita JavaScript. Mira les taules de sota o escriu-nos.',
    },
    pago: {
      titulo: 'Paga amb targeta',
      boton: 'Paga amb targeta: {importe}',
      primeroAnual: 'Ara pagues la quota anual: {importe}.',
      primeroMensual: 'Ara pagues la quota del primer mes: {importe}.',
      conIgi: 'Amb l’IGI inclòs.',
      sinImpuesto: 'Sense impost: només empreses amb número d’IVA (inversió del subjecte passiu).',
      implantacion: 'La implantació no es paga aquí: va amb el pressupost.',
      noPagable: 'Aquesta selecció necessita una proposta: no es pot pagar a la web.',
      datos: 'Dades de l’empresa que paga',
      empresa: 'Raó social',
      nrt: 'NRT de l’empresa',
      nifIva: 'Número d’IVA intracomunitari, amb el prefix del país (per exemple, ES)',
      correo: 'Correu per a la factura',
      cuotas: 'Les quotes següents',
      cuotaTarjeta: 'Amb la mateixa targeta, cada venciment',
      cuotaSepa: 'Domiciliació bancària SEPA (t’enviem el mandat)',
      cuotaTransferencia: 'Transferència bancària',
      condiciones: 'He llegit les condicions d’aquesta pàgina i l’avís legal.',
      seguro: 'La targeta l’escrius a la pàgina segura del banc (Redsys): Synentor no la veu mai.',
      ir: 'Ves a la pàgina del banc',
      cancelar: 'Cancel·la',
      preparando: 'Preparant el pagament…',
      eDatos: 'Revisa les dades: la raó social, el número fiscal, el correu i les condicions.',
      ePropuesta: 'Aquesta selecció no es pot pagar a la web: demana la proposta.',
      eApagado: 'El pagament amb targeta no està disponible ara mateix. Escriu-nos.',
      eLimite: 'Massa intents seguits. Torna-ho a provar d’aquí a un minut.',
      eRed: 'No hem pogut connectar. No s’ha cobrat res; torna-ho a provar.',
      encargoTitulo: 'Paga un encàrrec',
      encargoTexto: 'Si t’hem enviat un pressupost amb una referència, el pots pagar aquí amb targeta.',
      referencia: 'Referència del pressupost',
      importe: 'Import en euros, impostos inclosos',
      nifEncargo: 'NRT o número d’IVA de l’empresa',
      ok: 'El banc ha acceptat el pagament. Et farem arribar la factura per correu.',
      ko: 'El pagament no s’ha fet i no s’ha cobrat res. Ho pots tornar a provar o escriure’ns.',
    },
    tablas: {
      titulo: 'Totes les tarifes',
      suite: 'Synentor Suite ERP-CRM',
      concepto: 'Concepte',
      precio: 'Preu',
      alMes: '{precio} al mes',
      porPersona: '+ per persona en plantilla: {p1} les primeres {h1}, {p2} fins a {h2} i {p3} a partir d\'aquí, sumant les persones de totes les empreses de la instal·lació',
      porTienda: '+ {precio} per botiga a partir de la segona',
      usuarioAdicional: 'Per usuari, des del primer',
      empresaAdicional: 'Empresa addicional',
      empresaAdicionalPrecio: '{precio} al mes + els seus mòduls al {porcentaje}',
      paquete: 'Paquet Synentor Complet',
      paqueteUsuario: 'Usuari addicional del paquet: {precio} al mes',
      paqueteGestion: 'Paquet Gestió',
      paqueteMicro: 'Paquet Micro',
      sinIgi: 'Sense IGI',
      conIgi: 'Amb IGI d’Andorra ({porcentaje})',
      paqueteObrador: 'Paquet Obrador',
      gestorias: 'Paquet Despatxos i gestories',
      gestoriasPrecio: '{precio} al mes amb {empresas} empreses, més {usuario} per usuari; {empresa} per empresa més (fins a {max}) i {nomina} per nòmina',
      muv: 'MUV',
      consultoria: 'Consultoria d’IA i vendes',
      servicios: 'Energia, migracions, portal i webs',
      verServicios: 'Tots els detalls, a Serveis',
      implantacion: 'Implantació: {precio} la jornada',
      equipoIa: 'Equip d’IA privada (pagament únic)',
      equipoIaPrecio: 'Des de {precio}, orientatiu: el preu final va al pressupost, amb el del proveïdor del dia',
      desde: 'Des de {precio}',
      iaPrivada: 'IA privada: manteniment de l’equip i dels models',
      iaPrivadaPrecio: '{precio} al mes per instal·lació, amb un equip d’IA',
      vigilancia: 'Vigilància permanent de la instal·lació (en desenvolupament imminent)',
      vigilanciaPrecio: '{precio} al mes per instal·lació: avís del que és greu en {aviso} h laborable, resposta en {respuesta} h laborables i informe mensual, sense dades de negoci',
    },
    condiciones: {
      titulo: 'Condicions',
      puntos: [
        'Pagament anual: compromís de 12 mesos, que es renova sol cada any; per donar-se de baixa, avís 60 dies abans de la renovació. Pagament mensual (+{recargo}): sense permanència, baixa amb 30 dies d’avís.',
        'A cada renovació anual, la quota s’actualitza amb l’IPC d’Andorra dels 12 mesos anteriors, amb un màxim del {ipc}.',
        'Suport i actualitzacions inclosos.',
        'En acabar, et lliurem l’arxiu amb les dades de la teva empresa.',
        'Preus en euros, sense impostos. A Andorra, IGI del {igi}.',
        'Pagament mensual: {recargo} més.',
      ],
    },
    comparacion: {
      titulo: 'Com ens comparem',
      texto:
        'Un programa de nòmina al núvol cobra entre {nominaMin} i {nominaMax} per persona al mes, més una quota fixa. Un ERP internacional, uns {erp} per usuari al mes. Amb Synentor pagues una quota per empresa i {usuario} per usuari.',
      fuente: 'Fonts: pàgines oficials de preus dels fabricants, consultades el {fecha}.',
      grafico: {
        titulo: 'Exemple: empresa de {personas} persones i {usuarios} usuaris, al mes',
        synentor: 'Synentor: Base, Compres, RRHH, Fiscal, Productes i TPV',
        separado: 'Programa de nòmina al núvol + ERP internacional, per separat',
        rango: 'de {min} a {max}',
        nota: 'Sense impostos. Per separat, cap dels dos porta la nòmina ni la CASS andorranes.',
      },
    },
    faq: {
      titulo: 'Preguntes freqüents',
      preguntas: [
        {
          p: 'En quins idiomes és el programa?',
          r: 'En català i castellà. Altres idiomes, en desenvolupament imminent i adaptació a mida del client.',
        },
        {
          p: 'On s’instal·la?',
          r: 'A la teva empresa, en un servidor o un NAS: disponible avui. Allotjat per Synentor a Andorra: en desenvolupament imminent.',
        },
        {
          p: 'Les dades surten al núvol?',
          r: 'Les factures dels proveïdors i els documents de les persones es llegeixen amb una IA que funciona en un equip de la teva empresa. Si alguna funció fa servir un servei extern, t’ho diem a la proposta.',
        },
        { p: 'Funciona a Espanya?', r: 'Sí. Hi ha mòduls disponibles avui i d’altres en desenvolupament imminent: el calculador t’ho diu mòdul a mòdul.' },
        { p: 'Hi ha permanència?', r: 'Pagament anual: compromís de 12 mesos, que es renova sol cada any; per donar-se de baixa, avís 60 dies abans de la renovació. Pagament mensual (+20 %): sense permanència, baixa amb 30 dies d’avís.' },
        { p: 'Qui fa servir Synentor?', r: 'Va néixer gestionant cada dia un obrador amb botigues d’Andorra. I és el programa amb què treballa Synentor.' },
      ],
    },
  },
  legal: {
    actualizado: 'Darrera actualització: {fecha}',
    enlaces: {
      privacidad: 'política de privadesa',
      cookies: 'política de galetes',
    },
    aviso: {
      titulo: 'Avís legal · Synentor',
      encabezado: 'Avís legal',
      secciones: [
        {
          t: 'Qui n’és el titular',
          p: [
            'Aquest web, {web}, és de {razon}, societat andorrana amb domicili a {direccion}. NRT: {nrt}.',
            'Per a qualsevol qüestió, escriu-nos a {correo} o truca’ns al {telefono}.',
          ],
        },
        {
          t: 'Per a què serveix aquest web',
          p: [
            'Informa dels nostres serveis de consultoria d’intel·ligència artificial i de vendes i dels nostres programes. Entrar-hi és gratuït i no cal registrar-se.',
            'El que diu el web, inclosos els preus i la calculadora, és informació orientativa i no una oferta vinculant. Els preus es mostren sense impostos. Només ens obliga el que digui la proposta que t’enviem i el contracte que signem amb tu per escrit.',
            'Enviar el formulari o una selecció de la calculadora no crea cap contracte. Podem canviar els serveis, els preus i els continguts del web en qualsevol moment.',
          ],
        },
        {
          t: 'Synentor Facturació',
          p: [
            'Synentor Facturació és un programa de facturació en línia de {razon}, al qual s’entra des de {facturacion}. Només es contracta com a empresa o professional.',
            'El seu ús es regeix per les condicions generals i el contracte que s’accepten en donar-se d’alta, que prevalen sobre aquest avís legal en tot el que regulin.',
            'Funciona al servidor propi de Synentor, al Pirineu, a Espanya (Unió Europea). Com tractem les dades dels comptes, també si s’hi entra amb Google, ho explica la {privacidad}.',
            'Les captures del programa que es veuen en aquest web són d’una demostració, amb dades inventades.',
          ],
        },
        {
          t: 'Com el pots fer servir',
          p: [
            'Qui fa servir el web és responsable de l’ús que en fa. No està permès:',
          ],
          lista: [
            'fer-lo servir contra la llei o contra els drets d’altres persones;',
            'intentar entrar als seus servidors, canviar-ne la configuració o saltar-se’n les mesures de seguretat;',
            'enviar pel formulari continguts il·legals o ofensius, publicitat que no hem demanat o dades d’altres persones sense el seu permís;',
            'mostrar-lo dins d’un altre web o copiar-lo de manera automàtica.',
          ],
          despues: [
            'Si algú no compleix aquestes condicions, li podem impedir l’accés i reclamar-li els danys que causi.',
          ],
        },
        {
          t: 'Responsabilitat',
          p: [
            'La informació del web és general: no és assessorament professional ni substitueix l’estudi del teu cas. Vetllem perquè sigui correcta, però pot contenir errors o dades desactualitzades, que corregim tan bon punt els veiem.',
            'No garantim que el web estigui sempre disponible ni lliure d’errors, virus o altres elements nocius, tot i que prenem mesures raonables per evitar-ho. En la mesura que la llei ho permeti, no responem dels danys que es derivin de l’accés al web, del seu ús o de no poder-lo fer servir, ni de les decisions que es prenguin a partir del seu contingut.',
            'Res d’aquest avís no limita la responsabilitat que la llei no permet excloure. Amb un client, la nostra responsabilitat és la que diu el seu contracte.',
          ],
        },
        {
          t: 'Enllaços a altres webs',
          p: [
            'El web enllaça amb pàgines d’altres empreses i organismes. No les controlem ni responem del seu contingut, i enllaçar-les no vol dir que hi tinguem cap relació. Consulta’n les condicions pròpies.',
          ],
        },
        {
          t: 'Propietat intel·lectual i industrial',
          p: [
            'La marca i el logotip de Synentor, els textos, el disseny, les imatges i el codi d’aquest web són de {razon} o de qui ens ha donat permís per fer-los servir. Els pots veure i guardar-ne una còpia per al teu ús personal. Per a qualsevol altre ús (copiar-los, publicar-los, modificar-los o fer-los servir amb finalitats comercials) necessites el nostre permís per escrit.',
            'Fer servir el web no et dona cap llicència sobre el web, sobre la nostra marca ni sobre els nostres programes.',
          ],
        },
        {
          t: 'Dades personals i galetes',
          p: [
            'Com tractem les dades que ens dones ho explica la {privacidad}, i quines galetes fem servir, la {cookies}.',
          ],
        },
        {
          t: 'Idiomes',
          p: [
            'El web és en català, castellà, anglès, francès, portuguès, italià i alemany. Si una traducció no diu el mateix que el text en català, val el català.',
          ],
        },
        {
          t: 'Llei aplicable i tribunals',
          p: [
            'Aquest avís legal, l’ús del web i qualsevol discrepància que es pogués produir es regeixen per les lleis del Principat d’Andorra i es dirimiran davant dels tribunals del Principat d’Andorra, amb renúncia a qualsevol altre fur.',
            'Si fas servir el web com a consumidor i una norma que no es pot excloure et reconeix el dret d’anar als tribunals del teu domicili, aquest dret es respecta.',
          ],
        },
        {
          t: 'Si una clàusula no és vàlida',
          p: [
            'Si un tribunal declara nul·la o inaplicable una part d’aquest avís legal, la resta continua vigent. Que no exercim un dret en un moment donat no vol dir que hi renunciem.',
          ],
        },
        {
          t: 'Canvis',
          p: [
            'Podem canviar aquest avís legal en qualsevol moment. Val el que està publicat quan fas servir el web; la data de dalt diu quan es va canviar per última vegada.',
          ],
        },
      ],
    },
    privacidad: {
      titulo: 'Política de privadesa · Synentor',
      encabezado: 'Política de privadesa',
      secciones: [
        {
          t: 'Qui tracta les teves dades',
          p: [
            'El responsable és {razon}, societat andorrana amb domicili a {direccion}. NRT: {nrt}. Correu: {correo}. Telèfon: {telefono}.',
            'No hem designat delegat de protecció de dades: per a qualsevol qüestió sobre les teves dades, escriu-nos a {correo}.',
          ],
        },
        {
          t: 'Quines dades tractem, per a què i durant quant de temps',
          p: [
            'Només les que calen per a cada cosa:',
          ],
          lista: [
            'Formulari de contacte. Dades: nom, correu, assumpte i missatge, i l’empresa i el telèfon si els escrius. Per a què: respondre’t i, si ho demanes, preparar-te una proposta. Base: el teu consentiment, que dones en marcar la casella, i, si demanes una proposta, les mesures prèvies a un contracte. Termini: el missatge ens arriba per correu i el web no el guarda; el conservem {plazoContacto} des de l’últim contacte si no arribes a ser client i, si ho ets, mentre duri la relació i els terminis que exigeixi la llei.',
            'Comprovació antirobots dels formularis (Cloudflare Turnstile). Dades: l’adreça IP i dades tècniques del navegador. Per a què: comprovar que els envia una persona. Base: el nostre interès legítim a protegir el web de l’abús. Nosaltres no les guardem.',
            'Prova de la teva decisió sobre les galetes. Dades: un identificador a l’atzar que no t’identifica, la versió de la política, el que vas decidir i la data; mai la IP. Per a què: poder demostrar el teu consentiment. Base: l’obligació de poder-lo demostrar. Termini: 12 mesos.',
            'Registres tècnics de l’allotjament (Cloudflare). Dades: l’adreça IP, la data i l’hora, la pàgina demanada i els errors. Per a què: la seguretat i el bon funcionament del web. Base: el nostre interès legítim. Termini: fins a {plazoRegistros}.',
            'Estadístiques de visites (Cloudflare Web Analytics) i un recompte propi d’accions: quantes vegades es demana una demostració, es fa servir la calculadora, s’envia una selecció o el formulari, s’examina un web o se’n demana l’informe, i des de quina campanya s’arriba. Sense galetes i sense dades que t’identifiquin: només xifres de conjunt, com les pàgines vistes, el país o el tipus de navegador. El recompte propi no guarda la IP ni el navegador.',
            'Galetes d’altres empreses, només si les acceptes: ho explica la {cookies}.',
            // Solo con la agenda encendida (src/datos/agenda.ts): la política dice lo que la web hace.
            ...(AGENDA.activa ? ['Reserva d’una demostració. Dades: nom, correu, l’empresa si l’escrius i l’hora triada. Per a què: apuntar la cita al nostre calendari de Microsoft 365, enviar-te la invitació amb l’enllaç de la videotrucada de Teams i avisar-nos per correu. Base: el teu consentiment, que dones en marcar la casella. Termini: el mateix que el formulari. La pàgina només ensenya les hores lliures, mai les cites d’altres persones, i passa la mateixa comprovació antirobots.'] : []),
            'Examen d’un web. Dades: el domini que escrius. Per a què: mirar el que es veu des de fora i ensenyar-te’n la nota; el web no guarda ni el domini ni el resultat. Si demanes l’informe, el teu correu, per enviar-te’l; el servei que envia els correus en conserva una còpia 30 dies. Si marques que vols que t’escriguem, ens arriben el teu correu, el domini i la nota, per ajudar-te a arreglar-ho, amb el mateix termini que el formulari. Base: el teu consentiment, que dones en demanar l’examen i en marcar cada casella. Passa la mateixa comprovació antirobots.',
            'Si ens escrius per correu o ens truques: les teves dades de contacte i el que ens expliquis, per respondre’t, amb la mateixa base i el mateix termini que el formulari.',
          ],
        },
        {
          t: 'Synentor Facturació (el programa)',
          p: [
            'Si fas servir Synentor Facturació ({facturacion}), també tractem les dades del teu compte: nom, correu, empresa i permisos; la contrasenya, sempre xifrada; la configuració del doble factor, i el registre d’accessos i d’activitat. Per a què: donar-te accés, protegir el compte i prestar el servei contractat. Base: el contracte. Termini: mentre duri el contracte i, després, els terminis que exigeixi la llei.',
            'Entrar amb Google. Si ho tries, Google ens confirma el teu correu i res més: no rebem la teva contrasenya de Google, ni els teus contactes, ni els teus fitxers. Google és una empresa dels Estats Units i tracta aquest inici de sessió segons la seva pròpia política de privadesa.',
            'Les dades que la teva empresa posa al programa (clients, proveïdors, factures, nòmines…) són de la teva empresa. Les tractem només per encàrrec seu i segons el contracte, com a encarregats del tractament: no les fem servir per a res més, no les cedim i només hi entrem amb el seu permís.',
            'On són. Al servidor propi de Synentor, al Pirineu, a Espanya (Unió Europea), amb còpies de seguretat xifrades; la Unió Europea té un nivell de protecció adequat segons la LQPD. La connexió arriba xifrada a través de Cloudflare, que protegeix i dirigeix el trànsit fins al nostre servidor. Els correus del programa (avisos, invitacions i contrasenyes) surten del nostre correu de Microsoft 365; les factures que envia la teva empresa surten del compte de correu que ella configuri.',
            'La IA del programa, si en contractes els mòduls, funciona en equips de Synentor: per llegir documents no fem servir cap servei d’IA al núvol.',
            'El programa fa servir una galeta tècnica per mantenir la sessió (i una altra, temporal, mentre entres amb Google o connectes el teu correu) i guarda al teu navegador l’idioma, el tema i si el menú està plegat. No fa servir galetes de publicitat ni d’estadístiques.',
          ],
        },
        {
          t: 'Qui més veu les teves dades',
          p: [
            'No venem ni cedim les teves dades. Només les tracten, per encàrrec nostre, els proveïdors que fan funcionar el web i el correu, i les administracions quan la llei ho exigeix:',
          ],
          tabla: 'proveedores',
        },
        {
          t: 'Dades fora d’Andorra',
          p: [
            'Alguns d’aquests proveïdors són dels Estats Units o hi tracten dades. Triem proveïdors adherits al Marc de Privadesa de Dades entre la Unió Europea i els Estats Units o que s’hi comprometen per contracte amb clàusules tipus. Tot i així, els Estats Units no ofereixen el mateix nivell de protecció que Andorra o la Unió Europea, i les seves autoritats podrien demanar accés a aquestes dades.',
          ],
        },
        {
          t: 'Els teus drets',
          p: [
            'Ens pots demanar accés a les teves dades, rectificar-les, suprimir-les, limitar-ne el tractament, endur-te-les (portabilitat) o oposar-te que les tractem. I pots retirar el teu consentiment quan vulguis, sense que això afecti el que s’ha fet abans.',
            'Escriu-nos a {correo}. Si no podem saber que ets tu, et demanarem un document que t’identifiqui, que només farem servir per a això i després esborrarem. Et respondrem en el termini que marca la llei.',
            'Si creus que no hem atès bé els teus drets, pots reclamar davant l’Agència Andorrana de Protecció de Dades ({apda}).',
          ],
        },
        {
          t: 'Seguretat',
          p: [
            'Apliquem mesures tècniques i organitzatives adequades al risc: connexió xifrada, accés només de qui ho necessita i proveïdors amb garanties de seguretat. Cap sistema no és infal·lible: si una bretxa afectés les teves dades, actuaríem com marca la llei.',
          ],
        },
        {
          t: 'Menors',
          p: [
            'El web està pensat per a empreses i professionals. Si tens menys de 16 anys, no ens enviïs dades sense el permís del teu pare, la teva mare o el teu tutor.',
          ],
        },
        {
          t: 'Lleis que apliquem',
          p: [
            'La Llei 29/2021, del 28 d’octubre, qualificada de protecció de dades personals (LQPD), i el seu reglament d’aplicació. Andorra no forma part de la Unió Europea, però la Comissió Europea reconeix que la seva protecció de dades és adequada (Decisió 2010/625/UE).',
            'Quan tractem dades de persones que són a la Unió Europea perquè els oferim els nostres serveis, també apliquem el Reglament general de protecció de dades (RGPD).',
          ],
        },
        {
          t: 'Canvis',
          p: [
            'Podem canviar aquesta política; val la que està publicada, amb la seva data. Si el canvi afecta alguna cosa que vas consentir, t’ho tornarem a preguntar.',
          ],
        },
      ],
    },
    cookies: {
      titulo: 'Política de galetes · Synentor',
      encabezado: 'Política de galetes',
      ninguna: 'Avui no en fem servir cap. Si algun dia en fem servir, t’ho preguntarem abans i apareixeran aquí.',
      secciones: [
        {
          t: 'Què són',
          p: [
            'Les galetes (cookies) són petits fitxers que un web guarda al teu navegador per recordar alguna cosa de la teva visita. Aquí també anomenem galetes altres maneres de guardar dades al navegador, com l’emmagatzematge local.',
          ],
        },
        {
          t: 'Les que fem servir sempre',
          p: [
            'Són les imprescindibles perquè el web funcioni o per recordar el que tries. No necessiten el teu consentiment.',
          ],
          tabla: 'necesarias',
        },
        {
          t: 'Estadístiques sense galetes',
          p: [
            'Comptem les visites amb Cloudflare Web Analytics i les accions amb un recompte propi. Cap dels dos fa servir galetes ni guarda dades que t’identifiquin.',
          ],
        },
        {
          t: 'Les que només fem servir si les acceptes',
          p: [
            'N’hi ha de dos tipus: estadístiques, per saber com es fa servir el web i millorar-lo, i publicitat, per mesurar els nostres anuncis i mostrar-te anuncis de Synentor en altres webs. Mentre no les acceptis, el web no carrega aquestes eines.',
          ],
          tabla: 'opcionales',
        },
        {
          t: 'La teva decisió',
          p: [
            'La primera vegada t’ho preguntem amb un avís: les pots acceptar totes, rebutjar-les totes o triar. Les tres opcions estan igual d’a mà i cap no ve marcada.',
            'Pots canviar d’opinió quan vulguis amb el botó «{boton}» del peu de pàgina. Si retires el consentiment, esborrem les galetes d’aquestes eines que són al nostre domini i el web les deixa de carregar; les que aquestes empreses posen al seu propi domini les pots esborrar des del navegador.',
            'La teva decisió val 12 mesos; després t’ho tornem a preguntar. En guardem una prova sense la teva IP, com explica la {privacidad}.',
          ],
        },
        {
          t: 'Des del navegador',
          p: [
            'També pots bloquejar o esborrar les galetes des del teu navegador:',
          ],
          lista: [
            '{chrome}',
            '{firefox}',
            '{safari}',
            '{edge}',
          ],
        },
        {
          t: 'Revisió',
          p: [
            'Actualitzem aquesta política quan canvien les eines del web. Val la que està publicada, amb la seva data.',
          ],
        },
      ],
    },
    tablas: {
      cookie: 'Galeta',
      titular: 'Qui la posa',
      finalidad: 'Per a què',
      duracion: 'Durada',
      tipo: 'Tipus',
      propia: 'Pròpia',
      terceros: 'D’una altra empresa',
      sesion: 'Fins que tanques el navegador',
      persistente: 'Fins que l’esborris',
      fijaProveedor: 'La fixa el proveïdor',
      proveedor: 'Proveïdor',
      para: 'Per a què',
      donde: 'On tracta les dades',
      garantia: 'Garantia',
    },
    finalidades: {
      lang: 'Recordar l’idioma que tries.',
      consentimiento: 'Guardar la teva decisió sobre les galetes.',
      franja: 'No tornar-te a mostrar l’avís d’idioma si l’has tancat (emmagatzematge local).',
      cfBm: 'Seguretat: distingir les persones dels robots, només quan Cloudflare ho necessita.',
      cfClearance: 'Seguretat: recordar que has superat una comprovació antirobots, només si Cloudflare te l’ha demanada.',
      gaUsuario: 'Distingir els visitants per a les estadístiques.',
      gaSesion: 'Mantenir l’estat de la visita per a les estadístiques.',
      clarityUsuario: 'Guardar l’identificador de Clarity i les seves preferències, només per a aquest web.',
      claritySesion: 'Unir en una sola gravació les pàgines d’una mateixa visita.',
      clarityPrimeraVez: 'Saber la primera vegada que Clarity va veure aquest navegador en qualsevol web que el faci servir.',
      msAnonchk: 'Ús intern de Microsoft sobre l’identificador MUID; Clarity no el fa servir per a publicitat.',
      msMr: 'Saber si cal renovar l’identificador MUID.',
      msMuid: 'Identificar el navegador als llocs de Microsoft.',
      msSm: 'Sincronitzar l’identificador MUID entre els dominis de Microsoft.',
      metaFbp: 'Identificar el navegador per mesurar i mostrar anuncis de Meta.',
      metaFbc: 'Guardar l’anunci de Meta pel qual has arribat.',
      metaFr: 'Mostrar i mesurar anuncis de Meta.',
      liFatId: 'Mesurar els resultats dels anuncis de LinkedIn.',
      liSugr: 'Relacionar la visita amb membres de LinkedIn per a la publicitat.',
      liBcookie: 'Identificar el navegador per detectar abusos.',
      liLidc: 'Triar el centre de dades de LinkedIn.',
      liUserMatch: 'Sincronitzar identificadors per a la publicitat.',
      liAnalyticsSync: 'Registrar quan es va sincronitzar amb la galeta d’analítica de LinkedIn.',
      liLmsAds: 'Reconèixer membres de LinkedIn fora de LinkedIn per a la publicitat.',
      liLmsAnalytics: 'Reconèixer membres de LinkedIn fora de LinkedIn per a l’analítica.',
    },
    proveedores: {
      cloudflare: {
        para: 'Allotjament del web, comprovació antirobots dels formularis, prova dels consentiments, registres tècnics, estadístiques de visites sense galetes i recompte d’accions. També, la connexió xifrada fins a Synentor Facturació.',
        donde: 'La seva xarxa mundial, amb seu als Estats Units. Les proves de consentiment es guarden a la Unió Europea.',
        garantia: 'Marc de Privadesa de Dades UE-EUA i clàusules contractuals tipus.',
      },
      resend: {
        para: 'Enviar a la nostra bústia el missatge del formulari i, a qui el demana, l’informe de l’examen del seu web. Conserva els enviaments 30 dies.',
        donde: 'Estats Units.',
        garantia: 'Clàusules contractuals tipus i Marc de Privadesa de Dades UE-EUA.',
      },
      microsoft365: {
        para: `El correu de l’empresa, on rebem i guardem els missatges. També, els correus que envia Synentor Facturació (avisos, invitacions i contrasenyes).${AGENDA.activa ? ' També, el calendari i les videotrucades de les demostracions que es reserven al web.' : ''}`,
        donde: 'Unió Europea (regió europea de Microsoft). L’empresa és dels Estats Units.',
        garantia: 'Marc de Privadesa de Dades UE-EUA i clàusules contractuals tipus.',
      },
      google: {
        para: 'Estadístiques de visites (Google Analytics), si les acceptes.',
        donde: 'Estats Units i altres països.',
        garantia: 'Marc de Privadesa de Dades UE-EUA i clàusules contractuals tipus.',
      },
      clarity: {
        para: 'Veure com es fa servir el web (Microsoft Clarity), si ho acceptes.',
        donde: 'Estats Units.',
        garantia: 'Marc de Privadesa de Dades UE-EUA.',
      },
      meta: {
        para: 'Mesurar i mostrar anuncis (píxel de Meta), si ho acceptes.',
        donde: 'Irlanda i Estats Units.',
        garantia: 'Marc de Privadesa de Dades UE-EUA i clàusules contractuals tipus.',
      },
      linkedin: {
        para: 'Mesurar i mostrar anuncis (LinkedIn Insight Tag), si ho acceptes.',
        donde: 'Estats Units.',
        garantia: 'Marc de Privadesa de Dades UE-EUA i clàusules contractuals tipus.',
      },
    },
  },
} as const;

/** La forma que tienen que tener todos los idiomas: las mismas claves, con texto. */
type Ampliar<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Ampliar<U>[]
    : { [K in keyof T]: Ampliar<T[K]> };
export type Textos = Ampliar<typeof ca>;
