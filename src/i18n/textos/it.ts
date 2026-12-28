// Textos en italiano. Mismas claves que el catalán (lo comprueba pruebas/textos.test.ts). Traducción de Claude, pendiente de una lectura nativa (diseño §3).
import { AGENDA } from '../../datos/agenda';
import type { Textos } from './ca';

export const it: Textos = {
  meta: {
    marca: 'Synentor',
    lema: 'La sua azienda, connessa.',
    descripcion:
      'Consulenza di IA e vendite con software proprio sviluppato in Andorra: Synentor Suite ERP-CRM multiazienda, MUV e progetti di IA su misura.',
  },
  nav: {
    inicio: 'Home',
    servicios: 'Servizi',
    facturacion: 'Fatturazione',
    precios: 'Prezzi',
    contacto: 'Contatti',
    demo: 'Richieda una demo',
    entrar: 'Accedi',
    idioma: 'Lingua',
    menu: 'Menu',
    saltar: 'Vai al contenuto',
  },
  franjaIdioma: {
    idioma: 'italiano',
    texto: 'Desidera vedere questa pagina in {idioma}?',
    aceptar: 'Sì, cambia',
    cerrar: 'No, grazie',
  },
  pie: {
    empresa: 'Azienda',
    legal: 'Note legali',
    avisoLegal: 'Avviso legale',
    privacidad: 'Privacy',
    cookies: 'Cookie',
    estadisticas: 'Statistiche delle visite senza cookie (Cloudflare Web Analytics).',
    linkedin: 'Synentor su LinkedIn (si apre in una nuova scheda)',
  },
  cookiesAviso: {
    titulo: 'Cookie',
    aviso: '{empresas} usano i cookie per {finalidades}. Si attivano solo se li accetta. Può rifiutarli o sceglierli, e cambiare idea quando vuole con il pulsante dei cookie. I dati possono uscire da Andorra e dall’Unione europea.',
    y: ' e ',
    politica: 'Cookie policy',
    aceptar: 'Accetta tutti',
    rechazar: 'Rifiuta tutti',
    configurar: 'Personalizza',
    guardar: 'Salva la mia scelta',
    siempre: 'Sempre attivi',
    flotante: 'Impostazioni dei cookie',
    necesarias: { nombre: 'Necessari', texto: 'La lingua che sceglie (cookie «lang», 1 anno), la sua scelta sui cookie («synentor_consentimiento», 12 mesi) e la verifica antirobot del modulo di contatto (Cloudflare). Non si possono disattivare.' },
    estadisticas: { nombre: 'Statistiche', texto: 'Quali pagine si visitano e come si naviga, per migliorare il sito. Clarity registra la sessione oscurando ciò che si scrive.', finalidad: 'misurare le visite' },
    publicidad: { nombre: 'Pubblicità', texto: 'Per mostrare annunci di Synentor a chi ha già visitato il sito e sapere se funzionano.', finalidad: 'mostrarle annunci di Synentor su altri siti' },
    herramientas: {
      ga4: 'Google Analytics (Google): cookie «_ga», fino a 13 mesi.',
      clarity: 'Microsoft Clarity (Microsoft): cookie «_clck», 1 anno, e «_clsk», 1 giorno.',
      metaPixel: 'Pixel di Meta (Meta Platforms): cookie «_fbp», 90 giorni, e quelli di Meta sul suo dominio.',
      linkedin: 'LinkedIn Insight Tag (LinkedIn): cookie di LinkedIn sul suo dominio, fino a 1 anno.',
    },
  },
  estados: {
    disponible: 'Disponibile',
    inminente: 'In sviluppo imminente',
    a_medida: 'Su misura',
    inminenteLargo: 'In sviluppo imminente e adattamento su misura per il cliente',
  },
  inicio: {
    titulo: 'Consulenza di IA ed ERP-CRM in Andorra, Spagna ed Europa',
    descripcion:
      'ERP-CRM multiazienda sviluppato in Andorra, MUV e consulenza di IA e vendite per Andorra, Spagna ed Europa. Veda cosa è disponibile nel Suo paese.',
    portada: {
      antetitulo: 'Consulenza di IA e vendite · Software proprio sviluppato in Andorra',
      titulo: 'La sua azienda, connessa.',
      subtitulo:
        'Contabilità, buste paga, acquisti, vendite e pratiche in un unico posto. Con un’IA che svolge il lavoro ripetitivo e una consulenza che La accompagna.',
      botonDemo: 'Richieda una demo',
      botonPrecio: 'Calcoli il suo prezzo',
      nota: 'Da {base} al mese per azienda · {usuario} per utente · imposte escluse',
      animacion: { pausa: 'Metti in pausa l’animazione', reanuda: 'Riprendi l’animazione' },
      nodos: { compras: 'Acquisti', ventas: 'Vendite e CRM', rrhh: 'Risorse umane', contabilidad: 'Contabilità', bancos: 'Banche', muv: 'MUV' },
    },
    problema: {
      titulo: 'Troppi programmi. Troppi fogli di calcolo. Troppo lavoro ripetuto.',
      puntos: [
        'Fatture che qualcuno deve digitare una per una.',
        'Buste paga e CASS che dipendono da una sola persona.',
        'Banche che non quadrano fino a fine mese.',
        'Leggi che cambiano sul BOPA senza che Lei se ne accorga.',
      ],
      cierre: 'Synentor mette tutto nello stesso posto e svolge al posto Suo il lavoro che si ripete.',
    },
    pilares: {
      titulo: 'Tre modi per far crescere la sua azienda',
      suite: {
        titulo: 'Synentor Suite ERP-CRM',
        texto:
          'La gestione completa dell’azienda, pensata per l’Andorra: contabilità con il piano dei conti andorrano, tesoreria, acquisti, vendite e CRM, risorse umane, fiscale e giuridico.',
      },
      muv: {
        titulo: 'MUV',
        texto:
          'Il cervello operativo dell’azienda: mappe di conoscenza, attività con responsabili, scadenze e dipendenze, e un’IA privata che funziona nel Suo ufficio.',
      },
      consultoria: {
        titulo: 'Consulenza di IA e vendite',
        texto: 'Diagnosi, formazione, assistenti e automazioni. E progetti di IA su misura, in base al Suo budget.',
      },
      mas: 'Scopra di più',
    },
    ciberseguridad: {
      etiqueta: 'Disponibile a breve',
      titulo: 'La cibersicurezza, nel Suo programma',
      texto: 'Password trapelate, accessi insoliti, simulazioni di e-mail false e incidenti con le loro scadenze di legge. E crittografia post-quantistica, in sviluppo.',
      mas: 'Veda che cosa ci guadagna',
    },
    rrhh: {
      titulo: 'Risorse umane dell’Andorra, davvero.',
      texto:
        'Scheda, contratti, iscrizione alla CASS, busta paga e IRPF andorrano, ferie, orari, timbratura con portale del dipendente e liquidazioni. Tutto collegato alla contabilità.',
      puntos: [
        'I documenti delle persone vengono letti da un’IA che funziona nei Suoi locali.',
        'Lettura dei documenti di identità per compilare la scheda in pochi secondi.',
        'Ogni modifica viene registrata.',
      ],
      espana:
        'In Spagna: buste paga e lettura dei contratti collettivi dal registro ufficiale (REGCON e BOE), in sviluppo imminente e adattamento su misura per il cliente.',
      dato:
        'Nel laboratorio in cui è nato, già al secondo mese quasi 8 persone su 10 tra quelle che avevano lavorato tutto il mese timbravano dal portale del dipendente.',
      cifra: {
        etiqueta: 'timbravano dal portale del dipendente',
        texto: '{fichan} su {total} persone che hanno lavorato tutto il mese ({mes}), nel laboratorio in cui è nato Synentor.',
        fuente: 'Dato misurato: conteggio nella base dati del programma, senza dati personali.',
      },
    },
    multiempresa: {
      titulo: 'Molte aziende. Una sola installazione.',
      texto:
        'Ogni azienda è isolata dalle altre, con i propri utenti e permessi. Ideale per gruppi e studi di consulenza: si cambia azienda in un attimo.',
      puntos: ['Si paga per azienda e per utente, non per ogni persona in organico.', '{usuario} per utente al mese, dal primo.', 'Azienda aggiuntiva: {empresaAdicional} al mese.'],
    },
    ia: {
      titulo: 'La Sua IA, a casa Sua.',
      texto:
        'Le fatture dei fornitori e i documenti delle persone vengono letti da un’IA che funziona su un computer della Sua azienda. Questi documenti non vanno nel cloud.',
    },
    compras: {
      titulo: 'Le fatture si leggono da sole.',
      texto:
        'Le invii per e-mail o le lasci in una cartella: Synentor le legge, registra il fornitore se serve e prepara la bozza, così Lei deve solo verificarla.',
      pasos: ['Fattura per e-mail', 'L’IA la legge', 'Bozza da verificare', 'Contabilizzata'],
    },
    bancos: {
      titulo: 'Qualsiasi banca, riconciliata.',
      texto: 'Norma 43, OFX, MT940, CAMT.053, CSV o Excel: Synentor legge l’estratto conto e Le propone la riconciliazione.',
      pasos: ['Estratto conto della banca', 'Movimenti letti', 'Riconciliazione proposta', 'Lei la conferma'],
    },
    juridico: {
      titulo: 'La legge andorrana, sotto controllo.',
      texto:
        'Monitoraggio del BOPA, pratiche ufficiali con le loro scadenze, assemblee dei soci e prevenzione del riciclaggio per i soggetti obbligati.',
    },
    historia: {
      titulo: 'Nasce all’interno di un’azienda reale.',
      texto:
        'Synentor non è un prototipo: è nato gestendo ogni giorno un’azienda andorrana, un laboratorio con negozi. Ogni schermata è stata realizzata risolvendo un problema vero.',
      fundador: {
        titulo: '37 anni di esperienza in banca.',
        texto: 'Il fondatore di Synentor ha lavorato 37 anni nel settore bancario. Oggi mette questa esperienza al servizio della Sua azienda.',
      },
    },
    precio: {
      titulo: 'Un prezzo chiaro, senza sorprese.',
      texto: 'Scelga i moduli di cui ha bisogno e veda subito il totale. Quelli che vanno insieme si aggiungono da soli.',
      boton: 'Calcoli il suo prezzo',
    },
    final: {
      titulo: 'Parliamo della Sua azienda.',
      texto: 'Le mostriamo Synentor con casi simili al Suo e Le diciamo, senza impegno, da dove cominceremmo.',
      boton: 'Richieda una demo',
    },
  },
  contacto: {
    titulo: 'Contatti: richieda una demo · Synentor',
    descripcion: 'Ci scriva e Le risponderemo entro un giorno lavorativo, dal lunedì al venerdì dalle 9:00 alle 18:00. Siamo a Escaldes-Engordany (Andorra).',
    encabezado: 'Parliamone.',
    entrada: 'Ci racconti di cosa ha bisogno. Rispondiamo entro un giorno lavorativo, dal lunedì al venerdì dalle 9:00 alle 18:00 (ora dell’Andorra).',
    datos: 'Dati di contatto',
    correo: 'E-mail',
    telefono: 'Telefono',
    direccion: 'Indirizzo',
    horario: 'Orario',
    horarioTexto: 'Dal lunedì al venerdì, dalle 9:00 alle 18:00 (ora dell’Andorra)',
    despues: {
      titulo: 'Cosa succede dopo',
      pasos: [
        'Riceviamo il Suo messaggio nella casella e-mail dell’azienda.',
        'Le rispondiamo entro un giorno lavorativo.',
        'Se lo desidera, Le prepariamo una proposta scritta.',
      ],
    },
    formulario: {
      titulo: 'Ci invii un messaggio',
      nombre: 'Nome',
      correo: 'Indirizzo e-mail',
      empresa: 'Azienda',
      telefono: 'Telefono',
      asunto: 'Oggetto',
      asuntos: {
        informacion: 'Informazioni generali',
        demostracion: 'Richiedere una demo',
        facturacion: 'Synentor Facturación: informazioni o demo',
        pedido: 'Richiesta d’ordine',
        centralita: 'Centralino con IA per ambulatori',
        precios: 'Prezzi e preventivo',
        consultoria: 'Consulenza di IA e vendite',
        muv: 'MUV',
        web: 'Realizzazione di siti web',
        gestorias: 'Pacchetto per studi professionali e di consulenza',
        otro: 'Altro',
      },
      mensaje: 'Messaggio',
      consentimiento: 'Ho letto l’{politica} e accetto che questi dati vengano utilizzati per rispondermi.',
      politica: 'informativa sulla privacy',
      obligatorio: 'obbligatorio',
      enviar: 'Invia il messaggio',
      enviando: 'Invio in corso…',
      contador: '{n} di {max}',
      ok: 'Inviato. Le risponderemo entro un giorno lavorativo.',
      errores: {
        datos: 'Controlli i campi segnalati: manca qualche dato oppure non è valido.',
        robot: 'Non siamo riusciti a verificare che Lei non sia un robot. Riprovi.',
        envio: 'In questo momento non è stato possibile inviare il messaggio.',
        red: 'Nessuna connessione.',
      },
      alternativa: 'Ci scriva direttamente a {correo}.',
      sinJs: 'Se il modulo non funziona, ci scriva a {correo}.',
    },
  },
  servicios: {
    titulo: 'ERP-CRM, IA e siti in Andorra, Spagna ed Europa · Synentor',
    descripcion:
      'Synentor Suite ERP-CRM modulo per modulo e cosa è disponibile in Andorra, Spagna ed Europa. MUV, consulenza di IA e vendite, energia, migrazioni e siti web.',
    encabezado: 'Gestionale, IA e siti web, senza clausole nascoste.',
    entrada:
      'Software proprio e consulenza. Per ogni modulo Le diciamo se funziona oggi nel Suo Paese, se è in sviluppo imminente o se viene adattato su misura.',
    columnas: { andorra: 'Andorra', espana: 'Spagna', otros: 'Portogallo, Francia, Italia e Germania' },
    suite: {
      titulo: 'Synentor Suite ERP-CRM',
      texto: 'La gestione dell’azienda in un unico posto. Si paga per azienda e per i moduli che si usano.',
      requiere: 'Richiede {modulo}',
      idiomaPrograma:
        'Le schermate del programma sono in spagnolo e catalano. Altre lingue: in sviluppo imminente e adattamento su misura per il cliente.',
    },
    modulos: {
      base: {
        nombre: 'Synentor Base',
        texto:
          'Il motore multiazienda: utenti e permessi, copie di sicurezza, IA locale, ingresso unico dei documenti, anagrafiche, scheda dell’azienda e libro degli atti, contabilità con il piano dei conti andorrano, tesoreria e riconciliazione bancaria, cruscotto e report.',
      },
      compras: {
        nombre: 'Acquisti intelligenti',
        texto:
          'Le fatture dei fornitori arrivano per e-mail o in una cartella e si leggono da sole: registrazione del fornitore se serve e bozza da verificare.',
      },
      ventas_crm: {
        nombre: 'Vendite e CRM',
        texto: 'Clienti, progetti, contatti, mappa commerciale e registro delle fatture emesse con l’IGI.',
      },
      rrhh: {
        nombre: 'Risorse umane e buste paga',
        texto:
          'Scheda, contratti, iscrizione alla CASS, busta paga e IRPF andorrano, ferie, orari, timbratura, portale del dipendente e liquidazioni.',
      },
      fiscal: { nombre: 'Fiscale', texto: 'IGI, imposta sulle società, dichiarazioni e moduli della DTF. Funziona con la sola Base; con Acquisti e Vendite, l’IGI si quadra con le fatture.' },
      juridico: {
        nombre: 'Giuridico e pratiche',
        texto: 'Monitoraggio del BOPA, pratiche ufficiali con le loro scadenze, fascicoli e assemblee dei soci. Il libro degli atti societari fa parte della Base.',
      },
      pbc: {
        nombre: 'Prevenzione del riciclaggio',
        texto: 'Il dossier di ogni cliente per i soggetti obbligati: questionari, modello di rischio, decisioni e comunicazioni alla UIFAND.',
      },
      productos: { nombre: 'Prodotti, distinte base e magazzino', texto: 'Prodotti, ricette con il relativo costo e magazzino.' },
      costes: {
        nombre: 'Controllo dei costi di acquisto',
        texto: 'Confronto dei prezzi per fornitore e articolo, controllo dell’ordine e avvisi sugli aumenti. Con le ricette, il costo di ciascuna; con il POS, consumo teorico e margine per pezzo.',
      },
      tpv: {
        nombre: 'POS e cassa',
        texto: 'Le vendite del POS HIOPOS e la cassa CashDro, ogni giorno in contabilità. CashDro, in una sola azienda per installazione.',
      },
      electrica: {
        nombre: 'C. Eléctrica',
        texto:
          'Per i consulenti energetici: pratiche, clienti, forniture e CUPS, fatture con il relativo PDF, contratti e scadenze, confronto con il Suo catalogo di tariffe, rapporto e proposta in PDF, monitoraggio del risparmio e portale del cliente. Mercato elettrico spagnolo, tariffe fino a 3 periodi.',
      },
    },
    costes: {
      titulo: 'Controllo dei costi di acquisto',
      texto: 'Ogni fattura e ogni documento di trasporto che arrivano in Acquisti diventano informazioni per acquistare meglio. {precio} al mese, come complemento di Acquisti.',
      puntos: [
        'Confronto prezzi: ogni riga viene riportata a un prezzo al chilo, al litro o all’unità e, per ogni articolo, vede quale fornitore costa meno e quanto avrebbe risparmiato. Ogni cifra apre la relativa fattura originale.',
        'Carrello acquisti: prepara ordini in bozza al fornitore più conveniente.',
        'Storico dei prezzi pagati, offerte di listino dei fornitori e prezzi sospetti.',
        'Sconti di ogni fornitore e controllo dell’ordine: quanto ordinato, ricevuto e fatturato, rispetto al prezzo promesso.',
        'Avvisi nel cruscotto quando un fornitore aumenta il prezzo di un articolo dell’8% o più, quando paga a un fornitore più che a un altro per lo stesso articolo o quando una fattura supera il prezzo dell’ordine.',
      ],
      condicionesTitulo: 'Con ricette e POS',
      condiciones: [
        'Con le ricette (modulo Prodotti): il costo aggiornato di ogni ricetta con gli ultimi prezzi pagati.',
        'Con le ricette e il POS collegato (oggi, HIOPOS): il consumo teorico rispetto a quanto acquistato e il margine per pezzo.',
      ],
      nota: 'Ogni descrizione del fornitore viene associata una sola volta al relativo articolo. Gli avvisi compaiono nel cruscotto; non arrivano per e-mail.',
      enlace: 'Lo aggiunga nel calcolatore',
    },
    gestorias: {
      titulo: 'Pacchetto Studi professionali e di consulenza',
      estado: 'Disponibile in Andorra; negli altri paesi, su misura',
      texto: 'Per gli studi che tengono la contabilità, le imposte e le buste paga delle aziende dei propri clienti, tutto in un’unica installazione.',
      precio: '{precio} al mese',
      puntos: [
        'Include Contabilità, Acquisti con lettura delle fatture, Vendite, Fiscale e Buste paga.',
        '{empresas} aziende clienti incluse.',
        'Azienda cliente aggiuntiva: {empresa} al mese, fino a {max} aziende.',
        'Buste paga: {nomina} per persona al mese.',
        'Ogni utente dello studio: {usuario} al mese.',
        'Oltre {max} aziende, su proposta.',
      ],
      ejemplo: 'Esempio: {empresasEj} aziende, {personasEj} persone e {usuariosEj} utenti, {totalEj} al mese.',
      condiciones: 'Solo per studi professionali che gestiscono le aziende dei propri clienti. Per Andorra; negli altri Paesi, su misura. Imposte escluse, pagamento annuale.',
      boton: 'Richieda una proposta',
    },
    muv: {
      titulo: 'MUV',
      texto:
        'Il cervello operativo dell’azienda: mappe di conoscenza, attività con responsabili, scadenze e dipendenze, e un’IA privata che funziona nel Suo ufficio.',
      plazos:
        'Calcola i termini processuali e amministrativi di Spagna e Andorra con i rispettivi calendari ufficiali e li trasforma in attività della mappa. Se la norma ammette due letture, mostra entrambe e adotta la data che cade prima, e avvisa se il calendario dell’anno non è ancora stato pubblicato.',
      familyOffices:
        'Anche per i family office: la mappa di ogni famiglia in un unico posto, con il suo patrimonio, le sue società, i suoi documenti, le sue decisioni e ciò che scade. Include cinque modelli di partenza: mappa patrimoniale, governance familiare e successione, operazione di investimento, obblighi e scadenze, e inserimento di una nuova famiglia. Non valuta portafogli e non si collega alle banche.',
      precio: 'Licenza per utente al mese, con pagamento annuale, dal primo utente: dal 1º al {hasta1}º, {precio1}; dal {desde2}º al {hasta2}º, {precio2}; dal {desde3}º al {hasta3}º, {precio3}. Con più di {max} utenti, su misura.',
      equipos: 'Computer consigliati (pagamento unico, prezzo indicativo): Base, da {basico}: non esegue l’IA che redige i testi. Completo, da {completo}: ha la scheda grafica ed esegue tutta l’IA. Il prezzo finale è nel preventivo, con quello del fornitore del giorno: la memoria e le schede grafiche stanno aumentando.',
      enDesarrollo: 'Non ha ancora l’app per dispositivi mobili: in sviluppo.',
    },
    consultoria: {
      titulo: 'Consulenza di IA e vendite',
      texto:
        'Siamo una consulenza di IA e di vendite. Diagnosi, formazione, assistenti, automazioni e progetti di IA su misura, in base al Suo budget.',
      categorias: {
        estrategia: 'Strategia e diagnosi',
        formacion: 'Formazione',
        asistentes: 'Assistenti e assistenza clienti',
        automatizacion: 'Automazione dei processi',
        documentos: 'Documenti e conoscenza',
        datos: 'Dati, analisi e previsioni',
        medida: 'Sviluppo su misura',
        cumplimiento: 'Conformità e governance',
        soporte: 'Supporto e manutenzione',
      },
      desde: 'da {precio}',
      cuota: 'e da {cuota} al mese',
      nota: 'Prezzi per una microimpresa, imposte escluse (catalogo del {fecha}). Per aziende più grandi, secondo la proposta.',
      medida: 'Progetti di IA su misura: Le prepariamo il preventivo.',
    },
    energia: {
      titulo: 'Energia',
      texto: 'La aiutiamo a pagare meno la luce e a sapere dove si consuma ogni kilowatt.',
      particulares: {
        titulo: 'Analisi della bolletta per privati',
        texto: 'Esaminiamo la Sua bolletta e la potenza contrattuale a {precio}. Gliela rimborsiamo se non troviamo un risparmio di almeno {precio} all’anno.',
      },
      empresas: {
        titulo: 'Aziende (Spagna)',
        texto:
          '{precio} per fornitura, oppure a risultato: il {porcentaje} del risparmio verificato nei primi 12 mesi. Senza risparmio, non addebitiamo nulla. Tariffe a 6 periodi, ospedali e imprese di costruzione: su misura.',
      },
      comisiones: 'Oggi non riceviamo alcuna commissione da nessun fornitore di energia: Le consigliamo ciò che conviene a Lei.',
      monitorizacion: {
        titulo: 'Monitoraggio con Home Assistant e Grafana',
        texto: 'Misuriamo il consumo di ogni quadro elettrico e Lei lo vede in una dashboard. I dati restano su un computer nel Suo edificio.',
        vivienda: 'Abitazione o piccola attività (1 quadro)',
        pyme: 'PMI o negozio (fino a 6 quadri)',
        edificio: 'Edificio, hotel o impresa di costruzione',
        granConsumidor: 'Ospedale o grande consumatore',
        instalacionDesde: 'Installazione da {precio}',
        instalacionMedida: 'Installazione su misura',
        cuota: '{precio} al mese',
        cuotaDesde: 'da {precio} al mese',
        incluye: 'L’installazione include i contatori di quei punti. Il canone include manutenzione, copie di sicurezza, aggiornamenti e un rapporto mensile.',
      },
      programa: 'È un consulente energetico? Scopra C. Eléctrica, nella Suite.',
    },
    migracion: {
      titulo: 'Migrazione e convivenza',
      texto: 'Portiamo i Suoi dati dal programma precedente. Le promettiamo solo ciò che oggi si importa davvero.',
      arranque: {
        nombre: 'Avvio',
        texto: 'Fornitori, dipendenti, prodotti e contatti da CSV o Excel; estratti conto di qualsiasi banca (Norma 43, Excel, OFX, QIF, MT940, CAMT.053).',
        precio: '{precio}',
      },
      contabilidad: {
        nombre: 'Contabilità precedente (Andorra)',
        texto: 'Libro giornale, mastri e bilancio di verifica, controllati e incorporati; bilanci del 805-B; registro delle fatture emesse; fatture dei fornitori in PDF.',
        precio: '{precio} il primo esercizio e {adicional} per ciascuno in più',
      },
      personal: {
        nombre: 'Personale (Andorra)',
        texto: 'Storico delle buste paga, contributi alla CASS, ferie e ore.',
        precio: '{precio} fino a {personas} persone',
      },
      aMedida:
        'Il resto (clienti, incassi e pagamenti in sospeso, magazzino iniziale, immobilizzazioni, collegamento diretto con altri programmi): su misura.',
      garantia:
        'Garanzia: se la migrazione contrattata non è operativa entro {dias} giorni da quando ci fornisci tutti i tuoi dati, il primo mese di canone è gratis.',
      convivencia: {
        titulo: 'Convivenza con il Suo programma',
        texto:
          'Se desidera continuare per un po’ con il Suo programma, carichiamo ogni mese ciò che esporta: {puesta} di avviamento e {cuota} al mese, fino a {cargas} caricamenti al mese. Un collegamento diretto, su misura.',
      },
    },
    portal: {
      titulo: 'Portale del dipendente',
      texto: 'Buste paga, documenti, ferie, richieste, timbratura, profilo e certificati, da qualsiasi browser.',
      dato:
        'Nel laboratorio in cui è nato, già al secondo mese quasi 8 persone su 10 tra quelle che avevano lavorato tutto il mese timbravano dal portale. Senza carta e senza nessuna timbratura a mano.',
      precio:
        'Da solo, senza il resto del programma: {cuota} al mese fino a {personas} persone, {adicional} per ogni persona in più e {implantacion} di implementazione.',
      incluido: 'Con Risorse umane è già incluso.',
    },
    webs: {
      titulo: 'Siti web',
      texto: 'Siti veloci, in più lingue, con un modulo che invia davvero e statistiche senza cookie. Anche questo sito è stato realizzato così.',
      esencial: { nombre: 'Web Essenziale', texto: 'Una pagina di presentazione, in 1 o 2 lingue.' },
      profesional: { nombre: 'Web Professionale', texto: 'Fino a 6 pagine, 3 lingue e posizionamento di base.' },
      premium: {
        nombre: 'Web Premium',
        texto: 'Fino a 12 pagine, fino a 7 lingue, design di marca e un calcolatore o configuratore su misura.',
      },
      desde: 'da {precio}',
      tienda: 'Negozio online: su misura, secondo preventivo.',
      extras: 'Pagina aggiuntiva, {pagina}; lingua aggiuntiva, {idioma} (la revisione madrelingua è a parte).',
      mantenimiento: 'Manutenzione: {basico} al mese (1 ora di modifiche) oppure {plus} al mese (3 ore e rapporto mensile delle visite).',
    },
    ciberseguridad: {
      etiqueta: 'Disponibile a breve',
      titulo: 'Cibersicurezza: Synentor Escudo',
      texto: 'La sicurezza della Sua azienda, nello stesso programma con cui la gestisce. Quali dispositivi e account ha, che cosa non va e che cosa fare, spiegato con parole semplici.',
      ventajasTitulo: 'Che cosa ci guadagna',
      ventajas: [
        { titulo: 'Niente da installare sui computer', texto: 'Usa ciò che Synentor sa già: account, doppia autenticazione, accessi e copie di sicurezza. Il resto lo annota in un inventario semplice.' },
        { titulo: 'Password trapelate', texto: 'Verifichi se una password è comparsa in fughe di dati note senza inviarla: la password non esce dal Suo browser.' },
        { titulo: 'Accessi insoliti', texto: 'Un avviso quando qualcuno entra in Synentor da una rete o da un dispositivo nuovi, o fuori orario.' },
        { titulo: 'Un team che non abbocca', texto: 'Simulazioni di e-mail false e un corso per chi fa clic sul link. I risultati si mostrano nell’insieme.' },
        { titulo: 'Incidenti con le scadenze in vista', texto: 'Guida passo per passo e conto alla rovescia per gli avvisi all’autorità: 24 ore, 72 ore e un mese, secondo la legge andorrana (Llei 22/2022) e la direttiva europea NIS2.' },
        { titulo: 'Prove per chi le chiede', texto: 'Un PDF con ciò che è in regola e ciò che manca, per la Sua assicurazione o i Suoi clienti. Ciò che non si sa compare come «senza dati», mai come a posto.' },
      ],
      nota: 'Non sostituisce l’antivirus, e il PDF non è un certificato.',
      boton: 'Avvisatemi quando sarà disponibile',
      poscuantica: {
        etiqueta: 'In sviluppo',
        titulo: 'Crittografia post-quantistica: protetti anche domani.',
        texto: 'I computer quantistici potranno violare parte della cifratura che oggi usano tutti. La crittografia post-quantistica usa algoritmi pensati per resistere, e la stiamo preparando per il modulo di Cibersicurezza.',
        puntos: [
          { titulo: 'Perché adesso', texto: 'I dati cifrati rubati oggi si possono conservare e decifrare tra qualche anno. Aspettare che il problema arrivi significa arrivare tardi.' },
          { titulo: 'Con norme pubbliche', texto: 'Partiamo dagli algoritmi pubblicati nel 2024 dal NIST, l’istituto di normazione degli Stati Uniti (FIPS 203 e FIPS 204). Nessuna cifratura fatta in casa.' },
          { titulo: 'Prima, ciò che deve durare', texto: 'La priorità sono le informazioni che devono restare protette per molti anni: contratti, buste paga e libri contabili.' },
        ],
        nota: 'Synentor non la include ancora. Lo diremo qui quando funzionerà.',
      },
    },
    centralita: {
      titulo: 'Centralino con IA per ambulatori',
      etiqueta: 'In arrivo',
      texto:
        'Un centralino che risponde alle chiamate dei pazienti 24 ore su 24: prenotazioni, annullamenti e cambi di appuntamento, lista d’attesa e promemoria. Dice sempre al paziente che sta parlando con un’IA. Per studi medici e cliniche dentistiche di Andorra e Spagna.',
      boton: 'Desidero maggiori informazioni',
    },
    implantacion: {
      titulo: 'Implementazione e supporto',
      texto: 'Installiamo, configuriamo, carichiamo i dati e formiamo il Suo team: {jornada} a giornata; la Suite, da {minimo} giornate.',
      soporte: 'Supporto per e-mail e telefono, dal lunedì al venerdì dalle 9:00 alle 18:00 (ora dell’Andorra), con risposta entro un giorno lavorativo. Con la Suite, {horas} ore di supporto al mese incluse (non cumulabili); ogni ora in più, {hora} tasse escluse.',
    },
  },
  facturacion: {
    titulo: 'Programma di fatturazione per Andorra con IGI · Synentor',
    descripcion:
      'Fatturazione online per professionisti, PMI e aziende di Andorra: fatture con IGI, preventivi, incassi, acquisti, banche e report.',
    antetitulo: 'Synentor Facturación',
    encabezado: 'Fatturare in Andorra, senza complicazioni.',
    entrada:
      'Un programma di fatturazione online, pensato per l’IGI e il NRT: fatture, preventivi, incassi, acquisti, banche e report, da qualsiasi browser.',
    solicitar: 'Chiedi informazioni o una demo',
    entrar: 'Accedi',
    entrarNota: 'Se sei già cliente, accedi su {url}.',
    sinDemo: 'La dimostrazione te la facciamo noi: non c’è una demo aperta al pubblico.',
    paraQuien: {
      titulo: 'Per chi è',
      perfiles: [
        { t: 'Professionisti', p: 'Fatture e incassi in ordine, e l’IGI del trimestre pronto per il tuo commercialista, senza fogli di calcolo.' },
        { t: 'PMI', p: 'Ogni persona con il suo utente e i suoi permessi, acquisti e spese, banche e distinte di addebito.' },
        { t: 'Aziende', p: 'Utenti illimitati, più serie e modelli, e contabilità, magazzino o fattura elettronica quando ti servono.' },
      ],
      nota: 'Oggi è per aziende e professionisti di Andorra: IGI, NRT e la DTF. Per la Spagna, non ancora.',
    },
    funciones: {
      titulo: 'Cosa fa',
      grupos: [
        {
          t: 'Vendite',
          p: [
            'Fatture, preventivi, ordini e documenti di trasporto, e il passaggio dall’uno all’altro.',
            'Fatture ricorrenti che si fanno da sole.',
            'Note di rettifica, incassi e scadenze.',
            'Segnare più fatture come incassate in una volta, alla scadenza o nella data che scegli.',
            'PDF con il tuo logo, i tuoi colori e il tuo modello.',
            'Invio per e-mail dal tuo account (Microsoft 365, Gmail o un altro server di posta).',
            'Un link privato perché il tuo cliente veda e scarichi la sua fattura.',
          ],
        },
        {
          t: 'Acquisti',
          p: ['Acquisti e spese con i documenti allegati.', 'Ordini di acquisto ai fornitori.', 'Buste paga con la CASS.'],
        },
        {
          t: 'IGI',
          p: [
            'IGI a debito e a credito di ogni trimestre, per preparare il modello 900.',
            'IGI calcolato riga per riga o sul totale.',
            'La presentazione alla DTF la fai tu o il tuo commercialista.',
          ],
        },
        {
          t: 'Banche',
          p: [
            'Conti bancari e cassa.',
            'Importi l’estratto conto (CSV) e riconcili ogni movimento con il suo incasso o pagamento.',
            'Distinte di addebito diretto in un file SEPA.',
          ],
        },
        {
          t: 'Gestione',
          p: [
            'Una schermata iniziale con i tuoi numeri chiave in schede: ogni numero apre il suo dettaglio e una «i» spiega da dove viene.',
            'Grafici nella schermata Analisi: scegli il tipo e il periodo, confronti gli anni e li esporti in PNG, PDF o Excel.',
            'Contatti e prodotti, con etichette, campi personalizzati e listini per cliente.',
            'Serie e numerazione, con il numero successivo modificabile.',
            'Oltre 30 report (vendite per cliente, prodotto o parrocchia, incassi, acquisti e imposte), in CSV o Excel.',
            'Una ricerca in tutto il programma.',
          ],
        },
        {
          t: 'Squadra e sicurezza',
          p: [
            'Utenti con permessi e inviti tramite link.',
            'Autenticazione a due fattori e accesso con Google.',
            'Accesso con data di fine per il personale temporaneo.',
            'Registro delle attività.',
          ],
        },
      ],
      idiomas: 'Menu in catalano, spagnolo, inglese, francese e portoghese.',
      importar: 'Se arrivi da FacturaDirecta, importiamo il tuo storico.',
    },
    capturas: {
      titulo: 'Come si presenta',
      nota: 'Schermate della dimostrazione, con un’azienda e dati inventati.',
      lista: [
        { alt: 'Schermata iniziale con le schede entrate, spese e utile, i numeri chiave e i grafici', pie: 'Inizio: i tuoi numeri chiave in schede; ognuna apre il suo dettaglio.' },
        { alt: 'Elenco delle fatture con una fattura dettata in preparazione', pie: 'Fatture, con una fattura dettata (modulo Fatturare a voce).' },
        { alt: 'Confronto delle entrate di tre anni, mese per mese, in un grafico a linee', pie: 'Confronto tra anni (modulo Report avanzati).' },
        { alt: 'Elenco dei clienti a rischio o persi, con il motivo probabile e il follow-up', pie: 'Clienti a rischio o persi secondo il loro ritmo di acquisto (modulo Recuperare clienti).' },
        { alt: 'Editor di una campagna con un’offerta con codice e i pulsanti per scrivere con l’IA e tradurre', pie: 'Una campagna con offerta, scritta con l’IA e tradotta (modulo Campagne).' },
        { alt: 'Riepilogo dell’IGI a debito e a credito di un trimestre', pie: 'L’IGI del trimestre, per preparare il modello 900.' },
        { alt: 'Assistente di IA locale che risponde sui migliori clienti', pie: 'L’assistente di IA privata risponde sui tuoi numeri (moduli di IA).' },
        { alt: 'Distinta di addebiti diretti pronta per generare il file SEPA', pie: 'Distinte: gli addebiti diretti, in un file SEPA.' },
      ],
    },
    datos: {
      titulo: 'I tuoi dati, sul server di Synentor',
      puntos: [
        'Il programma funziona sul server proprio di Synentor, nei Pirenei, all’interno dell’Unione europea.',
        'Ogni azienda vede solo i propri dati, e noi non vi accediamo senza il tuo permesso.',
        'Backup cifrati, connessione cifrata e autenticazione a due fattori.',
      ],
      mas: 'Maggiori dettagli nell’{privacidad}.',
      privacidad: 'informativa sulla privacy',
    },
    tarifa: {
      titulo: 'Prezzi',
      entrada: 'Prezzo per azienda e al mese, IGI esclusa. Pagamento mensile o annuale.',
      planes: {
        autonomo: { nombre: 'Professionista', usuarios: '1 utente' },
        pyme: { nombre: 'PMI', usuarios: '3 utenti' },
        empresa: { nombre: 'Azienda', usuarios: 'Utenti illimitati' },
      },
      recomendado: 'Consigliato',
      alMes: '{precio} al mese',
      alAnio: 'o {precio} all’anno con pagamento annuale',
      usuarioAdicional: 'Utente aggiuntivo nei piani Professionista e PMI: {precio} al mese.',
      incluyeTitulo: 'Tutti i piani includono',
      incluye: [
        'Tutte le funzioni di fatturazione di questa pagina.',
        'L’hosting sul server di Synentor e i backup.',
        'Gli aggiornamenti e l’assistenza.',
      ],
      packs: {
        titulo: 'Pacchetti di moduli',
        gestion: { nombre: 'Pacchetto Gestione', texto: 'Tutti i moduli di gestione.' },
        ia: { nombre: 'Pacchetto IA privata', texto: 'Tutti i moduli di IA privata.' },
        todo: { nombre: 'Tutto incluso', texto: 'Tutti i moduli, anche Campagne di marketing, Vendite online, Progetti e ore e Cassa da banco.' },
        porSeparado: 'Separatamente: {precio} al mese.',
        nota: 'I pacchetti si aggiungono al piano. I moduli in preparazione entrano nel loro pacchetto quando sono pronti, senza costi aggiuntivi.',
      },
      modulos: {
        titulo: 'Moduli',
        grupos: { gestion: 'Gestione', ia: 'IA privata', todo: 'Vendite, progetti e marketing' },
        modulo: 'Modulo',
        precio: 'Prezzo',
        preparacion: 'In preparazione',
        requiereVoz: 'Richiede il modulo Voce.',
        lista: {
          inventario: { nombre: 'Magazzino', texto: 'Giacenze per magazzino, entrate e uscite con acquisti e vendite, trasferimenti e valorizzazione.' },
          contabilidad: { nombre: 'Contabilità', texto: 'Scritture automatiche di fatture, acquisti, incassi e buste paga, piano dei conti modificabile e libri.' },
          corregir: { nombre: 'Correggere fatture', texto: 'Correggi una fattura già emessa e il programma crea la nota di rettifica per la differenza, con lo storico.' },
          recobro: { nombre: 'Solleciti automatici', texto: 'Promemoria per e-mail delle fatture scadute.' },
          anomalias: { nombre: 'Rilevatore di anomalie', texto: 'Segnala acquisti doppi, importi fuori dal normale, buchi nella numerazione o un’IGI diversa dal solito.' },
          facturaElectronica: { nombre: 'Fattura elettronica', texto: 'PDF firmato per il portale fatture del Govern e formato UBL per la rete Peppol. {incluidas} fatture al mese incluse; {precio} per ogni fattura in più.' },
          informesAvanzados: { nombre: 'Report avanzati', texto: 'Confronto fino a 4 anni, classificazione ABC, clienti a rischio, coorti, stagionalità e cruscotto di indicatori in PDF.' },
          recuperarClientes: { nombre: 'Recuperare clienti', texto: 'Individua i clienti a rischio o persi secondo il ritmo di acquisto di ciascuno, con un motivo probabile ricavato dai loro dati, il follow-up, un’e-mail che rivedi prima dell’invio e gli euro recuperati.' },
          archivoDocumentos: { nombre: 'Archivio documenti', texto: 'Conserva nella scheda di ogni cliente preventivi, contratti e altri documenti in PDF o immagine senza limiti di spazio. Senza il modulo, 100 MB per azienda.' },
          asistente: { nombre: 'Assistente del programma', texto: 'Ti spiega come fare ogni cosa nel programma.' },
          agenteDatos: { nombre: 'Agente dati', texto: 'Risponde a domande sui tuoi numeri, solo in lettura: non cambia mai nulla.' },
          agenteNormativo: { nombre: 'Agente normativo di Andorra', texto: 'Legge il BOPA ogni giorno e ti avvisa di ciò che riguarda la tua fatturazione; una modifica si applica solo se la approvi.' },
          coordinador: { nombre: 'Coordinatore degli agenti', texto: 'Passa ogni domanda all’agente giusto.' },
          voz: { nombre: 'Voce', texto: 'Parli con il programma e ascolti le sue risposte.' },
          facturarPorVoz: { nombre: 'Fatturare a voce', texto: 'Detti la fattura e il programma prepara una bozza da controllare.' },
          escaner: { nombre: 'Scanner acquisti', texto: 'Legge le fatture dei fornitori e gli scontrini e propone l’acquisto, con i suoi controlli.' },
          resumenDiario: { nombre: 'Riepilogo giornaliero a voce', texto: 'Ogni giorno, un riepilogo parlato di incassi, pagamenti e avvisi.' },
          analisisClientes: { nombre: 'Analisi IA dei clienti', texto: 'Il programma calcola i numeri di ogni cliente (andamento, cosa compra, come paga e il suo rischio) e l’IA privata li interpreta.' },
          campanas: { nombre: 'Campagne di marketing', texto: 'E-mail ai tuoi clienti dal tuo account, con la disiscrizione e i consensi. Offerte con codice e prenotazione, calendario annuale di Andorra e testi scritti con l’IA e tradotti in 5 lingue. Nessun limite di Synentor: partono a blocchi secondo i limiti del tuo provider di posta.' },
          ventasEnLinea: { nombre: 'Vendite online', texto: 'I tuoi clienti pagano con carta dal link di ogni fattura, con il POS virtuale della tua banca (Redsys), e l’incasso si registra da solo. Gli ordini pagati del tuo negozio Shopify arrivano come bozze di vendita. Le commissioni della banca sono a parte.' },
          proyectos: { nombre: 'Progetti e ore', texto: 'Progetti con cliente e budget di ore. Ognuno registra le proprie ore, a mano o con il cronometro; quelle in sospeso diventano fattura con un clic e ogni progetto mostra il fatturato, le spese e il margine. Prezzo fisso con tutti gli utenti.' },
          tpv: { nombre: 'Cassa da banco', texto: 'Vendi al banco dal browser, con il lettore di codici a barre: contanti, carta (sul POS della tua banca) o misto, scontrino e chiusura di cassa con la differenza. Ogni vendita è una fattura semplificata. Una cassa inclusa; ogni cassa in più, {cajaExtra} al mese.' },
        },
        notaIa:
          'L’IA privata funziona su macchine di Synentor, non su servizi di IA nel cloud. Se in un dato momento non è disponibile, il programma continua a funzionare senza e ti avvisa.',
      },
      condiciones: {
        titulo: 'Condizioni',
        puntos: [
          'Pagamento mensile: il prezzo di listino, ogni mese. Pagamento annuale: {meses} mensilità anticipate ({gratis} mesi gratis).',
          'Durata minima: {permanenciaMensual} mesi con pagamento mensile e {permanenciaAnual} mesi con pagamento annuale.',
          'Rinnovo automatico. Per disdire, preavviso di {preavisoMensual} giorni prima della fine del mese (pagamento mensile) o di {preavisoAnual} giorni prima della scadenza (pagamento annuale).',
          'Passare a un piano superiore o aggiungere moduli, quando vuoi; scendere o toglierli, al rinnovo successivo.',
          'Una volta all’anno, il prezzo si aggiorna con l’IPC di Andorra, al massimo del {tope}, e te lo comunichiamo {aviso} giorni prima.',
          'Alla fine, puoi scaricare i tuoi dati. Per conservare le fatture, modalità archivio in sola lettura: {archivo} al mese.',
          'Pausa stagionale (pagamento mensile): da 1 a 6 mesi l’anno, in sola lettura e con la numerazione intatta, per {pausa} al mese.',
          'Prova di 30 giorni: la attiviamo noi se ce la chiedi.',
          'Solo per aziende e professionisti.',
        ],
      },
      servicios: {
        titulo: 'Servizi',
        puesta: 'Avviamento (facoltativo): {precio}, pagamento unico.',
        desarrollo: 'Sviluppo su misura: {precio} all’ora.',
      },
      nota: 'Prezzi IGI esclusa ({igi}). Fa fede il contratto che firmiamo con te.',
    },
    cierre: {
      titulo: 'Lo guardiamo insieme?',
      texto: 'Raccontaci come fatturi oggi e ti mostriamo il programma con dati di prova.',
    },
  },
  precios: {
    titulo: 'Prezzi dell’ERP-CRM e di MUV in Andorra, Spagna ed Europa',
    descripcion: 'Scelga il paese, i moduli e le persone e calcoli subito il prezzo di Synentor Suite ERP-CRM e di MUV. Senza imposte e, in Andorra, anche con l’IGI.',
    encabezado: 'Calcoli il prezzo del suo software gestionale.',
    entrada: 'Scelga il Paese, i moduli e le persone. Il totale appare subito, imposte escluse; in Andorra anche con l’IGI.',
    configurador: {
      pais: 'Paese',
      paises: { AD: 'Andorra', ES: 'Spagna', PT: 'Portogallo', FR: 'Francia', IT: 'Italia', DE: 'Germania', BE: 'Belgio', LU: 'Lussemburgo', CH: 'Svizzera', UE: 'Altro Paese dell’UE', OTRO: 'Fuori dall’UE e dalla Svizzera' },
      modalidad: 'Dove lo desidera',
      modalidadA: 'Installato nella Sua azienda',
      modalidadB: 'Ospitato da Synentor in Andorra (+{precio} al mese)',
      pago: 'Pagamento',
      anual: 'Annuale',
      mensual: 'Mensile (+{porcentaje})',
      suite: 'Synentor Suite ERP-CRM',
      paquete: 'Pacchetto Synentor Completo',
      paqueteTexto: 'Base, Acquisti, Vendite e CRM, Fiscale e MUV: {precio} al mese più {usuario} per utente, con un minimo di {usuarios}.',
      paqueteTitulo: 'Pacchetto',
      sinPaquete: 'Senza pacchetto: moduli a scelta',
      paqueteGestion: 'Pacchetto Gestione',
      paqueteGestionTexto: 'Base, Acquisti, Vendite e CRM e Fiscale, senza MUV: {precio} al mese più {usuario} per utente, con un minimo di {usuarios}.',
      paqueteMicro: 'Pacchetto Micro',
      paqueteMicroTexto: 'Base e Fiscale, per autonomi e microimprese: {precio} al mese più {usuario} per utente.',
      paqueteObrador: 'Pacchetto Obrador',
      paqueteObradorTexto: 'Base, Acquisti, Prodotti, POS e Risorse umane: {precio} al mese più {usuario} per utente, con un minimo di {usuarios}; con il controllo dei costi, {conCostes}.',
      conObrador: 'Con il pacchetto Obrador',
      usuarios: 'Utenti del programma',
      usuariosMinimo: 'Minimo {n} utenti con questo pacchetto.',
      empresa: 'Azienda {n}',
      principal: 'Azienda principale',
      personas: 'Persone in organico',
      tiendas: 'Negozi con cassa',
      anadirEmpresa: 'Aggiunga un’azienda',
      quitarEmpresa: 'Rimuova questa azienda',
      menos: 'Meno',
      mas: 'Più',
      verResumen: 'Veda il preventivo',
      alMes: 'al mese',
      muvUsuarios: 'Utenti di MUV',
      anadidoPor: 'Aggiunto: richiesto da un altro modulo',
      incluidoPaquete: 'Incluso nel pacchetto',
      estados: { disponible: 'Disponibile', inminente: 'In sviluppo imminente', a_medida: 'Su misura' },
      lineas: {
        base: 'Synentor Base',
        paquete: 'Pacchetto Synentor Completo',
        'empresa-adicional': 'Azienda aggiuntiva',
        personas: 'Persone in organico (Risorse umane)',
        'usuarios-adicionales': 'Utenti',
        'paquete-usuarios': 'Utenti del pacchetto (ERP-CRM e MUV)',
        'paquete-gestion': 'Pacchetto Gestione',
        'paquete-micro': 'Pacchetto Micro',
        'paquete-obrador': 'Pacchetto Obrador',
        'paquete-obrador-costes': 'Pacchetto Obrador con controllo dei costi',
        'tpv-tiendas': 'Negozi aggiuntivi della cassa',
        'modalidad-b': 'Hosting da parte di Synentor',
        'muv-usuarios': 'MUV',
        'recargo-mensual': 'Pagamento mensile',
        'ajuste-pais': 'Adeguamento per Paese',
      },
      resumen: 'Il Suo preventivo',
      cuota: 'Canone al mese',
      sinImpuestos: 'imposte escluse',
      igi: 'IGI ({porcentaje})',
      total: 'Totale al mese',
      implantacion: 'Implementazione, da {precio} (pagamento unico)',
      avisos: {
        'impuestos-no-incluidos': 'Imposte escluse (IVA, TVA o MwSt., a seconda del Paese).',
        'cashdro-una-empresa': 'CashDro funziona in una sola azienda per installazione.',
        'volumen-empresas': 'Con più di {max} aziende, tariffa a volume: Le prepariamo una proposta.',
        'modalidad-b-inminente': 'L’hosting da parte di Synentor è in sviluppo imminente.',
        'muv-a-medida': 'Con più di {max} utenti di MUV, su misura.',
        'requiere-adaptacion': 'Qualche modulo oggi non è disponibile nel Suo Paese: in sviluppo imminente o su misura.',
        'pais-propuesta': 'Fuori dall’UE e dalla Svizzera, Le facciamo la proposta con il contratto e l’imposta del Suo Paese.',
      },
      botonDemo: 'Richieda una demo',
      botonPropuesta: 'Richieda la sua proposta',
      botonPedido: 'Invii la mia selezione',
      pedidoNota: 'Nessun pagamento sul sito: Le rispondiamo con la proposta e il contratto per iscritto.',
      reiniciar: 'Ricominci da capo',
      pedidoAsunto: 'Richiesta d’ordine dal calcolatore',
      sinJs: 'Il calcolatore richiede JavaScript. Consulti le tabelle qui sotto oppure ci scriva.',
    },
    pago: {
      titulo: 'Paghi con carta',
      boton: 'Paghi con carta: {importe}',
      primeroAnual: 'Ora paga il canone annuale: {importe}.',
      primeroMensual: 'Ora paga il canone del primo mese: {importe}.',
      conIgi: 'IGI andorrana inclusa.',
      sinImpuesto: 'Senza imposta: solo aziende con partita IVA (inversione contabile).',
      implantacion: 'L’implementazione non si paga qui: va con il preventivo.',
      noPagable: 'Questa selezione richiede una proposta: non si può pagare sul sito.',
      datos: 'Dati dell’azienda che paga',
      empresa: 'Ragione sociale',
      nrt: 'NRT dell’azienda',
      nifIva: 'Partita IVA intracomunitaria, con il prefisso del paese (per esempio, IT)',
      correo: 'E-mail per la fattura',
      cuotas: 'Le rate successive',
      cuotaTarjeta: 'Con la stessa carta, a ogni scadenza',
      cuotaSepa: 'Addebito diretto SEPA (Le inviamo il mandato)',
      cuotaTransferencia: 'Bonifico bancario',
      condiciones: 'Ho letto le condizioni di questa pagina e le note legali.',
      seguro: 'La carta la inserisce nella pagina sicura della banca (Redsys): Synentor non la vede mai.',
      ir: 'Vai alla pagina della banca',
      cancelar: 'Annulla',
      preparando: 'Preparazione del pagamento…',
      eDatos: 'Controlli i dati: ragione sociale, numero fiscale, e-mail e condizioni.',
      ePropuesta: 'Questa selezione non si può pagare sul sito: chieda la proposta.',
      eApagado: 'Il pagamento con carta non è disponibile in questo momento. Ci scriva.',
      eLimite: 'Troppi tentativi di seguito. Riprovi tra un minuto.',
      eRed: 'Non è stato possibile collegarsi. Non è stato addebitato nulla; riprovi.',
      encargoTitulo: 'Paghi un incarico',
      encargoTexto: 'Se Le abbiamo inviato un preventivo con un riferimento, può pagarlo qui con carta.',
      referencia: 'Riferimento del preventivo',
      importe: 'Importo in euro, imposte incluse',
      nifEncargo: 'NRT o partita IVA dell’azienda',
      ok: 'La banca ha accettato il pagamento. Le invieremo la fattura per e-mail.',
      ko: 'Il pagamento non è stato effettuato e non è stato addebitato nulla. Può riprovare o scriverci.',
    },
    tablas: {
      titulo: 'Tutte le tariffe',
      suite: 'Synentor Suite ERP-CRM',
      concepto: 'Voce',
      precio: 'Prezzo',
      alMes: '{precio} al mese',
      porPersona: '+ per persona in organico: {p1} le prime {h1}, {p2} fino a {h2} e {p3} oltre, sommando le persone di tutte le società dell’installazione',
      porTienda: '+ {precio} per negozio a partire dal secondo',
      usuarioAdicional: 'Per utente, dal primo',
      empresaAdicional: 'Azienda aggiuntiva',
      empresaAdicionalPrecio: '{precio} al mese + i suoi moduli al {porcentaje}',
      paquete: 'Pacchetto Synentor Completo',
      paqueteUsuario: 'Utente aggiuntivo del pacchetto: {precio} al mese',
      paqueteGestion: 'Pacchetto Gestione',
      paqueteMicro: 'Pacchetto Micro',
      sinIgi: 'Senza IGI',
      conIgi: 'Con l’IGI di Andorra ({porcentaje})',
      paqueteObrador: 'Pacchetto Obrador',
      gestorias: 'Pacchetto Studi professionali e di consulenza',
      gestoriasPrecio: '{precio} al mese con {empresas} aziende, più {usuario} per utente; {empresa} per ogni azienda in più (fino a {max}) e {nomina} per busta paga',
      muv: 'MUV',
      consultoria: 'Consulenza di IA e vendite',
      servicios: 'Energia, migrazioni, portale e siti web',
      verServicios: 'Tutti i dettagli, in Servizi',
      implantacion: 'Implementazione: {precio} a giornata',
      equipoIa: 'Computer per l’IA privata (pagamento unico)',
      equipoIaPrecio: 'Da {precio}, indicativo: il prezzo finale è nel preventivo, con quello del fornitore del giorno',
      desde: 'Da {precio}',
      iaPrivada: 'IA privata: manutenzione del computer e dei modelli',
      iaPrivadaPrecio: '{precio} al mese per installazione, con un computer per l’IA',
      vigilancia: 'Monitoraggio permanente dell’installazione (in sviluppo imminente)',
      vigilanciaPrecio: '{precio} al mese per installazione: avviso dei problemi gravi entro {aviso} h lavorativa, risposta entro {respuesta} h lavorative e rapporto mensile, senza dati aziendali',
    },
    condiciones: {
      titulo: 'Condizioni',
      puntos: [
        'Pagamento annuale: impegno di 12 mesi, rinnovato automaticamente ogni anno; per disdire, preavviso di 60 giorni prima del rinnovo. Pagamento mensile (+{recargo}): senza vincolo, disdetta con 30 giorni di preavviso.',
        'A ogni rinnovo annuale, il canone si aggiorna con l’indice dei prezzi al consumo di Andorra dei 12 mesi precedenti, fino a un massimo del {ipc}.',
        'Supporto e aggiornamenti inclusi.',
        'Al termine, Le consegniamo l’archivio con i dati della Sua azienda.',
        'Prezzi in euro, imposte escluse. In Andorra, IGI del {igi}.',
        'Pagamento mensile: un {recargo} in più.',
      ],
    },
    comparacion: {
      titulo: 'Come ci confrontiamo',
      texto:
        'Un programma di buste paga nel cloud costa tra {nominaMin} e {nominaMax} per persona al mese, più un canone fisso. Un ERP internazionale, circa {erp} per utente al mese. Con Synentor si paga un canone per azienda e {usuario} per utente.',
      fuente: 'Fonti: pagine ufficiali dei prezzi dei produttori, consultate il {fecha}.',
      grafico: {
        titulo: 'Esempio: azienda di {personas} persone e {usuarios} utenti, al mese',
        synentor: 'Synentor: Base, Acquisti, Risorse umane, Fiscale, Prodotti e POS',
        separado: 'Programma di buste paga nel cloud + ERP internazionale, separati',
        rango: 'da {min} a {max}',
        nota: 'Imposte escluse. Separati, nessuno dei due gestisce le buste paga né la CASS andorrane.',
      },
    },
    faq: {
      titulo: 'Domande frequenti',
      preguntas: [
        {
          p: 'In quali lingue è il programma?',
          r: 'In spagnolo e catalano. Altre lingue: in sviluppo imminente e adattamento su misura per il cliente.',
        },
        {
          p: 'Dove si installa?',
          r: 'Nella Sua azienda, su un server o un NAS: disponibile oggi. Ospitato da Synentor in Andorra: in sviluppo imminente.',
        },
        {
          p: 'I dati vanno nel cloud?',
          r: 'Le fatture dei fornitori e i documenti delle persone vengono letti da un’IA che funziona su un computer della Sua azienda. Se qualche funzione usa un servizio esterno, Glielo diciamo nella proposta.',
        },
        { p: 'Funziona in Spagna?', r: 'Sì. Ci sono moduli disponibili oggi e altri in sviluppo imminente: il calcolatore Glielo indica modulo per modulo.' },
        { p: 'C’è un vincolo contrattuale?', r: 'Pagamento annuale: impegno di 12 mesi, rinnovato automaticamente ogni anno; per disdire, preavviso di 60 giorni prima del rinnovo. Pagamento mensile (+20 %): senza vincolo, disdetta con 30 giorni di preavviso.' },
        { p: 'Chi usa Synentor?', r: 'È nato gestendo ogni giorno un laboratorio con negozi in Andorra. Ed è il programma con cui lavora Synentor.' },
      ],
    },
  },
  legal: {
    actualizado: 'Ultimo aggiornamento: {fecha}',
    enlaces: {
      privacidad: 'informativa sulla privacy',
      cookies: 'cookie policy',
    },
    aviso: {
      titulo: 'Avviso legale · Synentor',
      encabezado: 'Avviso legale',
      secciones: [
        {
          t: 'Chi è il titolare',
          p: [
            'Questo sito, {web}, appartiene a {razon}, società andorrana con sede in {direccion}. NRT (codice fiscale andorrano): {nrt}.',
            'Per qualsiasi questione, ci scriva a {correo} o ci chiami al {telefono}.',
          ],
        },
        {
          t: 'A cosa serve questo sito',
          p: [
            'Presenta i nostri servizi di consulenza in intelligenza artificiale e vendite e i nostri software. L’accesso è gratuito e non è necessario registrarsi.',
            'Quanto riportato sul sito, compresi i prezzi e il calcolatore, è un’informazione indicativa e non un’offerta vincolante. I prezzi sono indicati al netto delle imposte. Ci vincolano soltanto la proposta che Le inviamo e il contratto che firmiamo con Lei per iscritto.',
            'L’invio del modulo o di una selezione del calcolatore non crea alcun contratto. Possiamo modificare in qualsiasi momento i servizi, i prezzi e i contenuti del sito.',
          ],
        },
        {
          t: 'Synentor Facturación',
          p: [
            'Synentor Facturación è un programma di fatturazione online di {razon}, a cui si accede da {facturacion}. Si sottoscrive solo come azienda o professionista.',
            'Il suo uso è regolato dalle condizioni generali e dal contratto accettati al momento dell’iscrizione, che prevalgono su queste note legali in tutto ciò che disciplinano.',
            'Funziona sul server proprio di Synentor, nei Pirenei, in Spagna (Unione europea). Come trattiamo i dati degli account, anche quando si accede con Google, lo spiega l’{privacidad}.',
            'Le schermate del programma mostrate in questo sito provengono da una dimostrazione, con dati inventati.',
          ],
        },
        {
          t: 'Come può usarlo',
          p: [
            'Chi usa il sito è responsabile dell’uso che ne fa. Non è consentito:',
          ],
          lista: [
            'usarlo contro la legge o contro i diritti di altre persone;',
            'tentare di entrare nei suoi server, modificarne la configurazione o aggirarne le misure di sicurezza;',
            'inviare tramite il modulo contenuti illeciti od offensivi, pubblicità che non abbiamo richiesto o dati di altre persone senza il loro permesso;',
            'mostrarlo all’interno di un altro sito o copiarlo in modo automatico.',
          ],
          despues: [
            'Se qualcuno non rispetta queste condizioni, possiamo impedirgli l’accesso e chiedergli il risarcimento dei danni causati.',
          ],
        },
        {
          t: 'Responsabilità',
          p: [
            'Le informazioni del sito sono generali: non costituiscono consulenza professionale né sostituiscono l’esame del Suo caso. Ci impegniamo affinché siano corrette, ma possono contenere errori o dati non aggiornati, che correggiamo non appena li rileviamo.',
            'Non garantiamo che il sito sia sempre disponibile né privo di errori, virus o altri elementi dannosi, pur adottando misure ragionevoli per evitarlo. Nei limiti consentiti dalla legge, non rispondiamo dei danni derivanti dall’accesso al sito, dal suo uso o dall’impossibilità di usarlo, né delle decisioni prese sulla base dei suoi contenuti.',
            'Nulla di quanto qui indicato limita la responsabilità che la legge non consente di escludere. Nei confronti di un cliente, la nostra responsabilità è quella prevista dal suo contratto.',
          ],
        },
        {
          t: 'Link ad altri siti',
          p: [
            'Il sito contiene link a pagine di altre aziende ed enti. Non le controlliamo né rispondiamo del loro contenuto, e il fatto di inserire un link non significa che abbiamo rapporti con loro. Consulti le loro condizioni.',
          ],
        },
        {
          t: 'Proprietà intellettuale e industriale',
          p: [
            'Il marchio e il logo di Synentor, i testi, il design, le immagini e il codice di questo sito appartengono a {razon} o a chi ci ha autorizzato a usarli. Può visualizzarli e salvarne una copia per uso personale. Per qualsiasi altro uso (copiarli, pubblicarli, modificarli o usarli a fini commerciali) occorre la nostra autorizzazione scritta.',
            'L’uso del sito non Le conferisce alcuna licenza sul sito, sul nostro marchio né sui nostri software.',
          ],
        },
        {
          t: 'Dati personali e cookie',
          p: [
            'Come trattiamo i dati che ci fornisce è spiegato nell’{privacidad}; quali cookie usiamo, nella {cookies}.',
          ],
        },
        {
          t: 'Lingue',
          p: [
            'Il sito è disponibile in catalano, spagnolo, inglese, francese, portoghese, italiano e tedesco. Se una traduzione non dice la stessa cosa del testo in catalano, prevale il catalano.',
          ],
        },
        {
          t: 'Legge applicabile e tribunali',
          p: [
            'Le presenti note legali, l’uso del sito e qualsiasi controversia che dovesse sorgere sono disciplinati dalle leggi del Principato di Andorra e saranno decisi dai tribunali del Principato di Andorra, con rinuncia a qualsiasi altro foro.',
            'Se utilizza il sito come consumatore e una norma inderogabile Le riconosce il diritto di rivolgersi ai tribunali del Suo domicilio, tale diritto è rispettato.',
          ],
        },
        {
          t: 'Se una clausola non è valida',
          p: [
            'Se un tribunale dichiara nulla o inapplicabile una parte delle presenti note legali, il resto rimane in vigore. Il mancato esercizio di un diritto in un dato momento non costituisce rinuncia allo stesso.',
          ],
        },
        {
          t: 'Modifiche',
          p: [
            'Possiamo modificare le presenti note legali in qualsiasi momento. Vale la versione pubblicata quando utilizza il sito; la data in alto indica l’ultima modifica.',
          ],
        },
      ],
    },
    privacidad: {
      titulo: 'Informativa sulla privacy · Synentor',
      encabezado: 'Informativa sulla privacy',
      secciones: [
        {
          t: 'Chi tratta i Suoi dati',
          p: [
            'Il titolare del trattamento è {razon}, società andorrana con sede in {direccion}. NRT (codice fiscale andorrano): {nrt}. E-mail: {correo}. Telefono: {telefono}.',
            'Non abbiamo nominato un responsabile della protezione dei dati: per qualsiasi questione sui Suoi dati, ci scriva a {correo}.',
          ],
        },
        {
          t: 'Quali dati trattiamo, per quale scopo e per quanto tempo',
          p: [
            'Solo quelli necessari per ciascuna finalità:',
          ],
          lista: [
            'Modulo di contatto. Dati: nome, e-mail, oggetto e messaggio e, se li indica, l’azienda e il telefono. Finalità: risponderLe e, se lo richiede, prepararLe una proposta. Base giuridica: il Suo consenso, che presta spuntando la casella, e, se richiede una proposta, le misure precontrattuali. Durata: il messaggio ci arriva per e-mail e il sito non lo conserva; lo conserviamo per {plazoContacto} dall’ultimo contatto se non diventa cliente e, se lo diventa, per tutta la durata del rapporto e per i termini previsti dalla legge.',
            'Verifica antirobot del modulo (Cloudflare Turnstile). Dati: l’indirizzo IP e dati tecnici del browser. Finalità: verificare che il modulo sia inviato da una persona. Base giuridica: il nostro legittimo interesse a proteggere il sito dagli abusi. Noi non li conserviamo.',
            'Prova della Sua scelta sui cookie. Dati: un identificativo casuale che non La identifica, la versione dell’informativa, ciò che ha deciso e la data; mai l’IP. Finalità: poter dimostrare il Suo consenso. Base giuridica: l’obbligo di poterlo dimostrare. Durata: 12 mesi.',
            'Log tecnici dell’hosting (Cloudflare). Dati: l’indirizzo IP, la data e l’ora, la pagina richiesta e gli errori. Finalità: la sicurezza e il corretto funzionamento del sito. Base giuridica: il nostro legittimo interesse. Durata: fino a {plazoRegistros}.',
            'Statistiche delle visite (Cloudflare Web Analytics) e un conteggio proprio delle azioni: quante volte si chiede una dimostrazione, si usa il calcolatore, si invia una selezione o il modulo, e da quale campagna si arriva. Senza cookie e senza dati che La identifichino: solo dati aggregati, come le pagine viste, il Paese o il tipo di browser. Il conteggio proprio non conserva né l’IP né il browser.',
            'Cookie di altre aziende, solo se li accetta: è spiegato nella {cookies}.',
            // Solo con la agenda encendida (src/datos/agenda.ts): la política dice lo que la web hace.
            ...(AGENDA.activa ? ['Prenotazione di una dimostrazione. Dati: nome, e-mail, l’azienda se la indica e l’orario scelto. Finalità: segnare l’appuntamento nel nostro calendario Microsoft 365, inviarLe l’invito con il link della videochiamata Teams e avvisarci per e-mail. Base giuridica: il Suo consenso, che dà spuntando la casella. Durata: la stessa del modulo. La pagina mostra solo gli orari liberi, mai gli appuntamenti di altre persone, e usa la stessa verifica antirobot.'] : []),
            'Se ci scrive per e-mail o ci telefona: i Suoi dati di contatto e ciò che ci racconta, per risponderLe, con la stessa base giuridica e la stessa durata del modulo.',
          ],
        },
        {
          t: 'Synentor Facturación (il programma)',
          p: [
            'Se usi Synentor Facturación ({facturacion}), trattiamo anche i dati del tuo account: nome, e-mail, azienda e permessi; la password, sempre cifrata; le impostazioni dell’autenticazione a due fattori, e il registro degli accessi e delle attività. Finalità: darti accesso, proteggere l’account e fornire il servizio contrattato. Base: il contratto. Durata: per tutta la durata del contratto e, dopo, per i termini richiesti dalla legge.',
            'Accesso con Google. Se lo scegli, Google ci conferma il tuo indirizzo e-mail e nient’altro: non riceviamo la tua password di Google, né i tuoi contatti, né i tuoi file. Google è un’azienda degli Stati Uniti e tratta questo accesso secondo la propria informativa sulla privacy.',
            'I dati che la tua azienda inserisce nel programma (clienti, fornitori, fatture, buste paga…) sono della tua azienda. Li trattiamo solo per suo conto e secondo il contratto, come responsabili del trattamento: non li usiamo per altro, non li cediamo e vi accediamo solo con il suo permesso.',
            'Dove si trovano. Sul server proprio di Synentor, nei Pirenei, in Spagna (Unione europea), con backup cifrati; secondo la LQPD, l’Unione europea offre un livello di protezione adeguato. La connessione arriva cifrata tramite Cloudflare, che protegge e instrada il traffico fino al nostro server. Le e-mail del programma (avvisi, inviti e password) partono dalla nostra posta di Microsoft 365; le fatture che invia la tua azienda partono dall’account di posta che essa configura.',
            'L’IA del programma, se ne attivi i moduli, funziona su macchine di Synentor: per leggere i documenti non usiamo alcun servizio di IA nel cloud.',
            'Il programma usa un cookie tecnico per mantenere la sessione (e un altro, temporaneo, mentre accedi con Google o colleghi la tua posta) e salva nel tuo browser la lingua, il tema e se il menu è chiuso. Non usa cookie di pubblicità né di statistica.',
          ],
        },
        {
          t: 'Chi altro vede i Suoi dati',
          p: [
            'Non vendiamo né cediamo i Suoi dati. Li trattano soltanto i fornitori che, per nostro conto, fanno funzionare il sito e la posta elettronica, e le pubbliche amministrazioni quando la legge lo richiede:',
          ],
          tabla: 'proveedores',
        },
        {
          t: 'Dati fuori da Andorra',
          p: [
            'Alcuni di questi fornitori hanno sede negli Stati Uniti o vi trattano dati. Scegliamo fornitori che aderiscono al quadro UE-USA per la protezione dei dati personali o che si impegnano contrattualmente tramite clausole contrattuali standard. Ciononostante, gli Stati Uniti non offrono lo stesso livello di protezione di Andorra o dell’Unione europea, e le loro autorità potrebbero chiedere l’accesso a tali dati.',
          ],
        },
        {
          t: 'I Suoi diritti',
          p: [
            'Può chiederci di accedere ai Suoi dati, di rettificarli, di cancellarli, di limitarne il trattamento, di portarli con sé (portabilità) oppure opporsi al loro trattamento. E può revocare il Suo consenso quando vuole, senza che ciò incida su quanto fatto in precedenza.',
            'Ci scriva a {correo}. Se non possiamo verificare che sia Lei, Le chiederemo un documento che La identifichi, che useremo solo a questo scopo e poi cancelleremo. Le risponderemo entro il termine previsto dalla legge.',
            'Se ritiene che non abbiamo dato seguito correttamente ai Suoi diritti, può presentare reclamo all’Agència Andorrana de Protecció de Dades (Agenzia andorrana per la protezione dei dati, APDA): {apda}.',
          ],
        },
        {
          t: 'Sicurezza',
          p: [
            'Applichiamo misure tecniche e organizzative adeguate al rischio: connessione cifrata, accesso riservato a chi ne ha bisogno e fornitori con garanzie di sicurezza. Nessun sistema è infallibile: se una violazione riguardasse i Suoi dati, agiremmo come previsto dalla legge.',
          ],
        },
        {
          t: 'Minori',
          p: [
            'Il sito è rivolto ad aziende e professionisti. Se ha meno di 16 anni, non ci invii dati senza il permesso di Suo padre, di Sua madre o del Suo tutore.',
          ],
        },
        {
          t: 'Leggi che applichiamo',
          p: [
            'La Llei 29/2021, del 28 d’octubre, qualificada de protecció de dades personals (legge qualificata andorrana 29/2021, del 28 ottobre, sulla protezione dei dati personali, LQPD) e il relativo regolamento di attuazione. Andorra non fa parte dell’Unione europea, ma la Commissione europea riconosce che la sua protezione dei dati è adeguata (decisione 2010/625/UE).',
            'Quando trattiamo dati di persone che si trovano nell’Unione europea perché offriamo loro i nostri servizi, applichiamo anche il Regolamento generale sulla protezione dei dati (GDPR).',
          ],
        },
        {
          t: 'Modifiche',
          p: [
            'Possiamo modificare questa informativa; vale quella pubblicata, con la sua data. Se la modifica riguarda qualcosa a cui ha acconsentito, Glielo chiederemo di nuovo.',
          ],
        },
      ],
    },
    cookies: {
      titulo: 'Cookie policy · Synentor',
      encabezado: 'Cookie policy',
      ninguna: 'Al momento non ne usiamo nessuno. Se un giorno li useremo, Glielo chiederemo prima e compariranno qui.',
      secciones: [
        {
          t: 'Cosa sono',
          p: [
            'I cookie sono piccoli file che un sito salva nel Suo browser per ricordare qualcosa della Sua visita. Qui chiamiamo cookie anche altri modi di salvare dati nel browser, come la memoria locale.',
          ],
        },
        {
          t: 'Quelli che usiamo sempre',
          p: [
            'Sono quelli indispensabili perché il sito funzioni o per ricordare ciò che sceglie. Non richiedono il Suo consenso.',
          ],
          tabla: 'necesarias',
        },
        {
          t: 'Statistiche senza cookie',
          p: [
            'Contiamo le visite con Cloudflare Web Analytics e le azioni con un conteggio proprio. Nessuno dei due usa cookie né conserva dati che La identifichino.',
          ],
        },
        {
          t: 'Quelli che usiamo solo se li accetta',
          p: [
            'Sono di due tipi: statistiche, per sapere come viene usato il sito e migliorarlo, e pubblicità, per misurare i nostri annunci e mostrarLe annunci di Synentor su altri siti. Finché non li accetta, il sito non carica questi strumenti.',
          ],
          tabla: 'opcionales',
        },
        {
          t: 'La Sua scelta',
          p: [
            'La prima volta Glielo chiediamo con un avviso: può accettarli tutti, rifiutarli tutti o scegliere. Le tre opzioni sono ugualmente a portata di mano e nessuna è preselezionata.',
            'Può cambiare idea quando vuole con il pulsante «{boton}» a piè di pagina. Se revoca il consenso, cancelliamo i cookie di questi strumenti che si trovano sul nostro dominio e il sito smette di caricarli; quelli che queste aziende mettono sul proprio dominio può cancellarli dal browser.',
            'La Sua scelta vale 12 mesi; poi Glielo chiediamo di nuovo. Ne conserviamo una prova senza il Suo IP, come spiegato nell’{privacidad}.',
          ],
        },
        {
          t: 'Dal browser',
          p: [
            'Può anche bloccare o cancellare i cookie dal Suo browser:',
          ],
          lista: [
            '{chrome}',
            '{firefox}',
            '{safari}',
            '{edge}',
          ],
        },
        {
          t: 'Revisione',
          p: [
            'Aggiorniamo questa informativa quando cambiano gli strumenti del sito. Vale quella pubblicata, con la sua data.',
          ],
        },
      ],
    },
    tablas: {
      cookie: 'Cookie',
      titular: 'Chi lo installa',
      finalidad: 'Finalità',
      duracion: 'Durata',
      tipo: 'Tipo',
      propia: 'Nostro',
      terceros: 'Di un’altra azienda',
      sesion: 'Fino alla chiusura del browser',
      persistente: 'Finché non lo cancella',
      fijaProveedor: 'Stabilita dal fornitore',
      proveedor: 'Fornitore',
      para: 'Finalità',
      donde: 'Dove tratta i dati',
      garantia: 'Garanzia',
    },
    finalidades: {
      lang: 'Ricordare la lingua che sceglie.',
      consentimiento: 'Salvare la Sua scelta sui cookie.',
      franja: 'Non mostrarLe più l’avviso della lingua se lo ha chiuso (memoria locale).',
      cfBm: 'Sicurezza: distinguere le persone dai robot, solo quando Cloudflare ne ha bisogno.',
      cfClearance: 'Sicurezza: ricordare che ha superato una verifica antirobot, solo se Cloudflare l’ha richiesta.',
      gaUsuario: 'Distinguere i visitatori per le statistiche.',
      gaSesion: 'Mantenere lo stato della visita per le statistiche.',
      clarityUsuario: 'Salvare l’identificativo di Clarity e le sue preferenze, solo per questo sito.',
      claritySesion: 'Riunire in un’unica registrazione le pagine di una stessa visita.',
      clarityPrimeraVez: 'Sapere quando Clarity ha visto per la prima volta questo browser su qualsiasi sito che lo utilizzi.',
      msAnonchk: 'Uso interno di Microsoft relativo all’identificativo MUID; Clarity non lo usa per la pubblicità.',
      msMr: 'Sapere se occorre rinnovare l’identificativo MUID.',
      msMuid: 'Identificare il browser sui siti di Microsoft.',
      msSm: 'Sincronizzare l’identificativo MUID tra i domini di Microsoft.',
      metaFbp: 'Identificare il browser per misurare e mostrare annunci di Meta.',
      metaFbc: 'Salvare l’annuncio di Meta da cui proviene la visita.',
      metaFr: 'Mostrare e misurare annunci di Meta.',
      liFatId: 'Misurare i risultati degli annunci di LinkedIn.',
      liSugr: 'Collegare la visita a membri di LinkedIn per la pubblicità.',
      liBcookie: 'Identificare il browser per rilevare abusi.',
      liLidc: 'Scegliere il data center di LinkedIn.',
      liUserMatch: 'Sincronizzare identificativi per la pubblicità.',
      liAnalyticsSync: 'Registrare quando è avvenuta la sincronizzazione con il cookie di analisi di LinkedIn.',
      liLmsAds: 'Riconoscere membri di LinkedIn fuori da LinkedIn per la pubblicità.',
      liLmsAnalytics: 'Riconoscere membri di LinkedIn fuori da LinkedIn per l’analisi.',
    },
    proveedores: {
      cloudflare: {
        para: 'Hosting del sito, verifica antirobot del modulo, prova dei consensi, log tecnici, statistiche delle visite senza cookie e conteggio delle azioni. Inoltre, la connessione cifrata fino a Synentor Facturación.',
        donde: 'La sua rete mondiale, con sede negli Stati Uniti. Le prove del consenso sono conservate nell’Unione europea.',
        garantia: 'Quadro UE-USA per la protezione dei dati personali e clausole contrattuali standard.',
      },
      resend: {
        para: 'Inviare alla nostra casella di posta il messaggio del modulo.',
        donde: 'Stati Uniti.',
        garantia: 'Clausole contrattuali standard e quadro UE-USA per la protezione dei dati personali.',
      },
      microsoft365: {
        para: `La posta elettronica aziendale, dove riceviamo e conserviamo i messaggi. Inoltre, le e-mail inviate da Synentor Facturación (avvisi, inviti e password).${AGENDA.activa ? ' Inoltre, il calendario e le videochiamate delle dimostrazioni prenotate sul sito.' : ''}`,
        donde: 'Unione europea (regione europea di Microsoft). L’azienda ha sede negli Stati Uniti.',
        garantia: 'Quadro UE-USA per la protezione dei dati personali e clausole contrattuali standard.',
      },
      google: {
        para: 'Statistiche delle visite (Google Analytics), se le accetta.',
        donde: 'Stati Uniti e altri Paesi.',
        garantia: 'Quadro UE-USA per la protezione dei dati personali e clausole contrattuali standard.',
      },
      clarity: {
        para: 'Vedere come viene usato il sito (Microsoft Clarity), se lo accetta.',
        donde: 'Stati Uniti.',
        garantia: 'Quadro UE-USA per la protezione dei dati personali.',
      },
      meta: {
        para: 'Misurare e mostrare annunci (pixel di Meta), se lo accetta.',
        donde: 'Irlanda e Stati Uniti.',
        garantia: 'Quadro UE-USA per la protezione dei dati personali e clausole contrattuali standard.',
      },
      linkedin: {
        para: 'Misurare e mostrare annunci (LinkedIn Insight Tag), se lo accetta.',
        donde: 'Stati Uniti.',
        garantia: 'Quadro UE-USA per la protezione dei dati personali e clausole contrattuali standard.',
      },
    },
  },
};
