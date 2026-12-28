// Textos en alemán. Mismas claves que el catalán (lo comprueba pruebas/textos.test.ts). Traducción de Claude, pendiente de una lectura nativa (diseño §3).
import { AGENDA } from '../../datos/agenda';
import type { Textos } from './ca';

export const de: Textos = {
  meta: {
    marca: 'Synentor',
    lema: 'Ihr Unternehmen, vernetzt.',
    descripcion:
      'KI- und Vertriebsberatung mit eigener Software aus Andorra: Synentor Suite ERP-CRM für mehrere Unternehmen, MUV und maßgeschneiderte KI-Projekte.',
  },
  nav: {
    inicio: 'Startseite',
    servicios: 'Leistungen',
    facturacion: 'Rechnungen',
    precios: 'Preise',
    contacto: 'Kontakt',
    demo: 'Demo anfragen',
    entrar: 'Anmelden',
    idioma: 'Sprache',
    menu: 'Menü',
    saltar: 'Zum Inhalt springen',
  },
  franjaIdioma: {
    idioma: 'Deutsch',
    texto: 'Möchten Sie diese Seite auf {idioma} ansehen?',
    aceptar: 'Ja, wechseln',
    cerrar: 'Nein, danke',
  },
  pie: {
    empresa: 'Unternehmen',
    legal: 'Rechtliches',
    avisoLegal: 'Impressum',
    privacidad: 'Datenschutz',
    cookies: 'Cookies',
    estadisticas: 'Besucherstatistik ohne Cookies (Cloudflare Web Analytics).',
    linkedin: 'Synentor auf LinkedIn (öffnet sich in einem neuen Tab)',
  },
  cookiesAviso: {
    titulo: 'Cookies',
    aviso: '{empresas} verwenden Cookies, um {finalidades}. Sie werden nur aktiviert, wenn Sie zustimmen. Sie können sie ablehnen oder auswählen und Ihre Wahl jederzeit über die Cookie-Schaltfläche ändern. Daten können Andorra und die Europäische Union verlassen.',
    y: ' und ',
    politica: 'Cookie-Richtlinie',
    aceptar: 'Alle akzeptieren',
    rechazar: 'Alle ablehnen',
    configurar: 'Anpassen',
    guardar: 'Auswahl speichern',
    siempre: 'Immer aktiv',
    flotante: 'Cookie-Einstellungen',
    necesarias: { nombre: 'Notwendig', texto: 'Die gewählte Sprache (Cookie „lang“, 1 Jahr), Ihre Cookie-Auswahl („synentor_consentimiento“, 12 Monate) und die Bot-Prüfung der Formulare (Cloudflare). Sie lassen sich nicht deaktivieren.' },
    estadisticas: { nombre: 'Statistik', texto: 'Welche Seiten besucht werden und wie man sich bewegt, um die Website zu verbessern. Clarity zeichnet die Sitzung auf, Eingaben bleiben verdeckt.', finalidad: 'die Besuche zu messen' },
    publicidad: { nombre: 'Werbung', texto: 'Um Personen, die die Website schon besucht haben, Synentor-Anzeigen zu zeigen und zu messen, ob sie wirken.', finalidad: 'Ihnen Synentor-Anzeigen auf anderen Websites zu zeigen' },
    herramientas: {
      ga4: 'Google Analytics (Google): Cookies „_ga“, bis zu 13 Monate.',
      clarity: 'Microsoft Clarity (Microsoft): Cookie „_clck“, 1 Jahr, und „_clsk“, 1 Tag.',
      metaPixel: 'Meta-Pixel (Meta Platforms): Cookie „_fbp“, 90 Tage, und die von Meta auf ihrer Domain.',
      linkedin: 'LinkedIn Insight Tag (LinkedIn): LinkedIn-Cookies auf ihrer Domain, bis zu 1 Jahr.',
    },
  },
  estados: {
    disponible: 'Verfügbar',
    inminente: 'Demnächst verfügbar',
    a_medida: 'Individuell',
    inminenteLargo: 'Entwicklung steht unmittelbar bevor, mit individueller Anpassung an den Kunden',
  },
  inicio: {
    titulo: 'KI-Beratung und ERP-CRM in Andorra, Spanien und Europa',
    descripcion:
      'Mehrmandanten-ERP-CRM aus Andorra, MUV sowie KI- und Vertriebsberatung für Andorra, Spanien und Europa. Was in Ihrem Land verfügbar ist, Modul für Modul.',
    portada: {
      antetitulo: 'KI- und Vertriebsberatung · Eigene Software aus Andorra',
      titulo: 'Ihr Unternehmen, vernetzt.',
      subtitulo:
        'Buchhaltung, Lohnabrechnung, Einkauf, Vertrieb und Behördengänge an einem Ort. Mit einer KI, die die Routinearbeit übernimmt, und einer Beratung, die Sie begleitet.',
      botonDemo: 'Demo anfragen',
      botonPrecio: 'Preis berechnen',
      nota: 'Ab {base} pro Monat je Unternehmen · {usuario} pro Nutzer · zzgl. Steuern',
      animacion: { pausa: 'Animation anhalten', reanuda: 'Animation fortsetzen' },
      nodos: { compras: 'Einkauf', ventas: 'Vertrieb und CRM', rrhh: 'Personal', contabilidad: 'Buchhaltung', bancos: 'Banken', muv: 'MUV' },
    },
    problema: {
      titulo: 'Zu viele Programme. Zu viele Tabellen. Zu viel doppelte Arbeit.',
      puntos: [
        'Rechnungen, die jemand einzeln abtippen muss.',
        'Lohnabrechnung und CASS, die von einer einzigen Person abhängen.',
        'Bankkonten, die erst zum Monatsende stimmen.',
        'Gesetze, die sich im BOPA ändern, ohne dass Sie es erfahren.',
      ],
      cierre: 'Synentor bringt alles an einen Ort und erledigt die wiederkehrende Arbeit für Sie.',
    },
    pilares: {
      titulo: 'Drei Wege, Ihr Unternehmen wachsen zu lassen',
      suite: {
        titulo: 'Synentor Suite ERP-CRM',
        texto:
          'Die komplette Unternehmensverwaltung, gemacht für Andorra: Buchhaltung nach andorranischem Kontenplan, Liquidität, Einkauf, Vertrieb und CRM, Personalwesen, Steuern und Recht.',
      },
      muv: {
        titulo: 'MUV',
        texto:
          'Das operative Gehirn des Unternehmens: Wissenslandkarten, Aufgaben mit Verantwortlichen, Terminen und Abhängigkeiten sowie eine private KI, die in Ihrem Büro läuft.',
      },
      consultoria: {
        titulo: 'KI- und Vertriebsberatung',
        texto: 'Diagnose, Schulung, Assistenten und Automatisierungen. Dazu maßgeschneiderte KI-Projekte, passend zu Ihrem Budget.',
      },
      mas: 'Mehr erfahren',
    },
    ciberseguridad: {
      etiqueta: 'Bald verfügbar',
      titulo: 'Cybersicherheit, in Ihrem Programm',
      texto: 'Geleakte Passwörter, ungewöhnliche Anmeldungen, Übungen mit gefälschten E-Mails und Vorfälle mit ihren gesetzlichen Fristen. Und Post-Quanten-Kryptografie, in Entwicklung.',
      mas: 'Ihre Vorteile ansehen',
    },
    rrhh: {
      titulo: 'Personalwesen für Andorra, wirklich.',
      texto:
        'Personalakte, Verträge, Anmeldung bei der CASS, Lohnabrechnung und andorranische Einkommensteuer (IRPF), Urlaub, Arbeitszeiten, Zeiterfassung mit Mitarbeiterportal und Abschlussabrechnungen. Alles mit der Buchhaltung verbunden.',
      puntos: [
        'Die Dokumente der Mitarbeitenden werden von einer KI gelesen, die in Ihren Räumen läuft.',
        'Ausweisdokumente werden gelesen, um die Personalakte in Sekunden auszufüllen.',
        'Jede Änderung wird protokolliert.',
      ],
      espana:
        'In Spanien: Lohnabrechnung und Auslesen der Tarifverträge aus dem amtlichen Register (REGCON und BOE), Entwicklung steht unmittelbar bevor, mit individueller Anpassung an den Kunden.',
      dato:
        'In der Backstube, in der alles begann, stempelten im zweiten Monat fast 8 von 10 Personen, die den ganzen Monat gearbeitet hatten, bereits über das Mitarbeiterportal.',
      cifra: {
        etiqueta: 'stempelten über das Mitarbeiterportal',
        texto: '{fichan} von {total} Personen, die den ganzen Monat gearbeitet haben ({mes}), in der Backstube, in der Synentor entstanden ist.',
        fuente: 'Gemessener Wert: Zählung in der Datenbank des Programms, ohne personenbezogene Daten.',
      },
    },
    multiempresa: {
      titulo: 'Viele Unternehmen. Eine einzige Installation.',
      texto:
        'Jedes Unternehmen ist von den anderen getrennt, mit eigenen Nutzern und Berechtigungen. Ideal für Unternehmensgruppen und Kanzleien: Sie wechseln im Handumdrehen zwischen den Unternehmen.',
      puntos: ['Sie zahlen pro Unternehmen und pro Nutzer, nicht für jede Person im Personal.', '{usuario} pro Nutzer und Monat, ab dem ersten.', 'Zusätzliches Unternehmen: {empresaAdicional} pro Monat.'],
    },
    ia: {
      titulo: 'Ihre KI, bei Ihnen zu Hause.',
      texto:
        'Lieferantenrechnungen und Dokumente der Mitarbeitenden werden von einer KI gelesen, die auf einem Rechner in Ihrem Unternehmen läuft. Diese Dokumente gelangen nicht in die Cloud.',
    },
    compras: {
      titulo: 'Rechnungen lesen sich von selbst.',
      texto:
        'Senden Sie sie per E-Mail oder legen Sie sie in einem Ordner ab: Synentor liest sie, legt bei Bedarf den Lieferanten an und bereitet den Entwurf vor, sodass Sie ihn nur noch prüfen müssen.',
      pasos: ['Rechnung per E-Mail', 'Die KI liest sie', 'Entwurf zur Prüfung', 'Gebucht'],
    },
    bancos: {
      titulo: 'Jede Bank, abgestimmt.',
      texto: 'Norma 43, OFX, MT940, CAMT.053, CSV oder Excel: Synentor liest den Kontoauszug und schlägt Ihnen den Abgleich vor.',
      pasos: ['Kontoauszug der Bank', 'Buchungen gelesen', 'Abgleich vorgeschlagen', 'Sie bestätigen'],
    },
    juridico: {
      titulo: 'Das andorranische Recht, im Blick.',
      texto:
        'Überwachung des BOPA, amtliche Verfahren mit ihren Fristen, Gesellschafterversammlungen und Geldwäscheprävention für Verpflichtete.',
    },
    historia: {
      titulo: 'Entstanden in einem echten Unternehmen.',
      texto:
        'Synentor ist kein Modell: Es entstand, indem es jeden Tag ein andorranisches Unternehmen verwaltete, eine Backstube mit Filialen. Jeder Bildschirm wurde gebaut, um ein echtes Problem zu lösen.',
      fundador: {
        titulo: '37 Jahre Erfahrung im Bankwesen.',
        texto: 'Der Gründer von Synentor hat 37 Jahre im Bankensektor gearbeitet. Heute stellt er diese Erfahrung in den Dienst Ihres Unternehmens.',
      },
    },
    precio: {
      titulo: 'Ein klarer Preis, ohne Überraschungen.',
      texto: 'Wählen Sie die Module, die Sie brauchen, und sehen Sie sofort die Summe. Module, die zusammengehören, werden automatisch ergänzt.',
      boton: 'Preis berechnen',
    },
    final: {
      titulo: 'Sprechen wir über Ihr Unternehmen.',
      texto: 'Wir zeigen Ihnen Synentor an Beispielen wie Ihrem und sagen Ihnen unverbindlich, wo wir anfangen würden.',
      boton: 'Demo anfragen',
    },
  },
  contacto: {
    titulo: 'Kontakt: Demo anfragen · Synentor',
    descripcion: 'Schreiben Sie uns, wir antworten innerhalb eines Werktags, montags bis freitags von 9:00 bis 18:00 Uhr. Wir sind in Escaldes-Engordany (Andorra).',
    encabezado: 'Sprechen wir miteinander.',
    entrada: 'Sagen Sie uns, was Sie brauchen. Wir antworten innerhalb eines Werktags, montags bis freitags von 9:00 bis 18:00 Uhr (Ortszeit Andorra).',
    datos: 'Kontaktdaten',
    correo: 'E-Mail',
    telefono: 'Telefon',
    direccion: 'Adresse',
    horario: 'Öffnungszeiten',
    horarioTexto: 'Montag bis Freitag, 9:00 bis 18:00 Uhr (Ortszeit Andorra)',
    despues: {
      titulo: 'Wie es danach weitergeht',
      pasos: [
        'Wir erhalten Ihre Nachricht im E-Mail-Postfach des Unternehmens.',
        'Wir antworten Ihnen innerhalb eines Werktags.',
        'Auf Wunsch erstellen wir Ihnen ein schriftliches Angebot.',
      ],
    },
    formulario: {
      titulo: 'Senden Sie uns eine Nachricht',
      nombre: 'Name',
      correo: 'E-Mail-Adresse',
      empresa: 'Unternehmen',
      telefono: 'Telefon',
      asunto: 'Betreff',
      asuntos: {
        informacion: 'Allgemeine Informationen',
        demostracion: 'Demo anfragen',
        facturacion: 'Synentor Facturación: Informationen oder Demo',
        pedido: 'Bestellanfrage',
        centralita: 'KI-Telefonzentrale für Arztpraxen',
        precios: 'Preise und Angebot',
        consultoria: 'KI- und Vertriebsberatung',
        muv: 'MUV',
        web: 'Webseitengestaltung',
        gestorias: 'Paket für Kanzleien und Steuerbüros',
        otro: 'Sonstiges',
      },
      mensaje: 'Nachricht',
      consentimiento: 'Ich habe die {politica} gelesen und bin damit einverstanden, dass Sie diese Daten verwenden, um mir zu antworten.',
      politica: 'Datenschutzerklärung',
      obligatorio: 'Pflichtfeld',
      enviar: 'Nachricht senden',
      enviando: 'Wird gesendet…',
      contador: '{n} von {max}',
      ok: 'Gesendet. Wir antworten Ihnen innerhalb eines Werktags.',
      errores: {
        datos: 'Bitte prüfen Sie die markierten Felder: Es fehlt eine Angabe oder sie ist ungültig.',
        robot: 'Wir konnten nicht bestätigen, dass Sie kein Roboter sind. Bitte versuchen Sie es erneut.',
        envio: 'Die Nachricht konnte gerade nicht gesendet werden.',
        red: 'Keine Verbindung.',
      },
      alternativa: 'Schreiben Sie uns direkt an {correo}.',
      sinJs: 'Wenn das Formular nicht funktioniert, schreiben Sie uns an {correo}.',
    },
  },
  servicios: {
    titulo: 'ERP-CRM, KI und Webseiten in Andorra, Spanien und Europa',
    descripcion:
      'Synentor Suite ERP-CRM Modul für Modul und was in Andorra, Spanien und Europa verfügbar ist. MUV, KI- und Vertriebsberatung, Energie, Migrationen, Webseiten.',
    encabezado: 'ERP-Software, KI und Websites, ohne Kleingedrucktes.',
    entrada:
      'Eigene Software und Beratung. Bei jedem Modul sagen wir Ihnen, ob es heute in Ihrem Land funktioniert, ob die Entwicklung unmittelbar bevorsteht oder ob es individuell angepasst wird.',
    columnas: { andorra: 'Andorra', espana: 'Spanien', otros: 'Portugal, Frankreich, Italien und Deutschland' },
    suite: {
      titulo: 'Synentor Suite ERP-CRM',
      texto: 'Die Unternehmensverwaltung an einem Ort. Sie zahlen pro Unternehmen und für die Module, die Sie nutzen.',
      requiere: 'Setzt {modulo} voraus',
      idiomaPrograma:
        'Die Oberfläche des Programms gibt es auf Spanisch und Katalanisch. Weitere Sprachen: Entwicklung steht unmittelbar bevor, mit individueller Anpassung an den Kunden.',
    },
    modulos: {
      base: {
        nombre: 'Synentor Base',
        texto:
          'Der Mehrmandanten-Kern: Nutzer und Berechtigungen, Datensicherungen, lokale KI, zentraler Dokumenteneingang, Stammdaten, Unternehmensakte und Beschlussbuch, Buchhaltung nach andorranischem Kontenplan, Liquidität und Bankabgleich, Cockpit und Berichte.',
      },
      compras: {
        nombre: 'Intelligenter Einkauf',
        texto:
          'Lieferantenrechnungen kommen per E-Mail oder in einem Ordner an und werden von selbst gelesen: bei Bedarf Anlage des Lieferanten und Entwurf zur Prüfung.',
      },
      ventas_crm: {
        nombre: 'Vertrieb und CRM',
        texto: 'Kunden, Projekte, Kontakte, Vertriebskarte und Register der ausgestellten Rechnungen mit IGI.',
      },
      rrhh: {
        nombre: 'Personalwesen und Lohnabrechnung',
        texto:
          'Personalakte, Verträge, Anmeldung bei der CASS, Lohnabrechnung und andorranische Einkommensteuer (IRPF), Urlaub, Arbeitszeiten, Zeiterfassung, Mitarbeiterportal und Abschlussabrechnungen.',
      },
      fiscal: { nombre: 'Steuern', texto: 'IGI, Körperschaftsteuer, Steuererklärungen und Formulare der DTF. Funktioniert schon mit der Base; mit Einkauf und Verkauf wird die IGI mit den Rechnungen abgeglichen.' },
      juridico: {
        nombre: 'Recht und Verfahren',
        texto: 'Überwachung des BOPA, amtliche Verfahren mit ihren Fristen, Akten und Gesellschafterversammlungen. Das Gesellschaftsbeschlussbuch gehört zur Base.',
      },
      pbc: {
        nombre: 'Geldwäscheprävention',
        texto: 'Die Akte jedes Kunden für Verpflichtete: Fragebögen, Risikomodell, Entscheidungen und Meldungen an die UIFAND.',
      },
      productos: { nombre: 'Produkte, Rezepturen und Lagerbestand', texto: 'Produkte, Rezepturen mit ihren Kosten und Lagerbestand.' },
      costes: {
        nombre: 'Kontrolle der Einkaufskosten',
        texto: 'Preisvergleich nach Lieferant und Artikel, Bestellkontrolle und Warnhinweise bei Preiserhöhungen. Mit Rezepturen: die Kosten jeder Rezeptur; mit dem Kassensystem: theoretischer Verbrauch und Marge pro Stück.',
      },
      tpv: {
        nombre: 'Kassensystem und Kasse',
        texto: 'Die Umsätze des Kassensystems HIOPOS und der Kasse CashDro, jeden Tag in der Buchhaltung. CashDro nur in einem Unternehmen pro Installation.',
      },
      electrica: {
        nombre: 'C. Eléctrica',
        texto:
          'Für Energieberater: Vorgänge, Kunden, Anschlüsse und CUPS, Rechnungen mit PDF, Verträge und Fristen, Vergleich mit Ihrem Tarifkatalog, Bericht und Angebot als PDF, Verfolgung der Einsparung und Kundenportal. Spanischer Strommarkt, Tarife mit bis zu 3 Perioden.',
      },
    },
    costes: {
      titulo: 'Kontrolle der Einkaufskosten',
      texto: 'Jede Rechnung und jeder Lieferschein, die im Einkauf eingehen, werden zu Informationen, mit denen Sie besser einkaufen. {precio} pro Monat, als Ergänzung zum Einkauf.',
      puntos: [
        'Preisvergleich: Jede Position wird auf einen Preis pro Kilo, Liter oder Einheit umgerechnet, und je Artikel sehen Sie, welcher Lieferant am günstigsten ist und wie viel Sie hätten sparen können. Jede Zahl öffnet die zugehörige Originalrechnung.',
        'Einkaufskorb: bereitet Bestellentwürfe an den günstigsten Lieferanten vor.',
        'Verlauf der gezahlten Preise, Preisangebote der Lieferanten und verdächtige Preise.',
        'Rabatte jedes Lieferanten und Bestellkontrolle: Bestelltes, Geliefertes und Berechnetes im Abgleich mit dem zugesagten Preis.',
        'Warnhinweise im Cockpit, wenn ein Lieferant einen Artikel um 8 % oder mehr verteuert, wenn Sie einem Lieferanten für dasselbe mehr zahlen als einem anderen oder wenn eine Rechnung den Bestellpreis übersteigt.',
      ],
      condicionesTitulo: 'Mit Rezepturen und Kassensystem',
      condiciones: [
        'Mit Rezepturen (Modul Produkte): die aktuellen Kosten jeder Rezeptur zu den zuletzt gezahlten Preisen.',
        'Mit Rezepturen und angeschlossenem Kassensystem (derzeit HIOPOS): der theoretische Verbrauch im Vergleich zum Eingekauften und die Marge pro Stück.',
      ],
      nota: 'Jede Artikelbezeichnung des Lieferanten wird einmalig dem passenden Artikel zugeordnet. Die Warnhinweise erscheinen im Cockpit; sie werden nicht per E-Mail verschickt.',
      enlace: 'Im Rechner hinzufügen',
    },
    gestorias: {
      titulo: 'Paket Kanzleien und Steuerbüros',
      estado: 'In Andorra verfügbar; in anderen Ländern nach Maß',
      texto: 'Für Kanzleien, die Buchhaltung, Steuern und Lohnabrechnung für die Unternehmen ihrer Mandanten erledigen, alles in einer einzigen Installation.',
      precio: '{precio} pro Monat',
      puntos: [
        'Enthält Buchhaltung, Einkauf mit Rechnungserkennung, Vertrieb, Steuern und Lohnabrechnung.',
        '{empresas} Mandantenunternehmen inklusive.',
        'Zusätzliches Mandantenunternehmen: {empresa} pro Monat, bis zu {max} Unternehmen.',
        'Lohnabrechnung: {nomina} pro Person und Monat.',
        'Jeder Nutzer der Kanzlei: {usuario} pro Monat.',
        'Bei mehr als {max} Unternehmen nach Angebot.',
      ],
      ejemplo: 'Beispiel: {empresasEj} Unternehmen, {personasEj} Personen und {usuariosEj} Nutzer, {totalEj} pro Monat.',
      condiciones: 'Nur für Kanzleien, die Unternehmen ihrer Mandanten betreuen. Für Andorra; in anderen Ländern individuell. Preise zzgl. Steuern, jährliche Zahlung.',
      boton: 'Angebot anfordern',
    },
    muv: {
      titulo: 'MUV',
      texto:
        'Das operative Gehirn des Unternehmens: Wissenslandkarten, Aufgaben mit Verantwortlichen, Terminen und Abhängigkeiten sowie eine private KI, die in Ihrem Büro läuft.',
      plazos:
        'MUV berechnet Verfahrens- und Verwaltungsfristen für Spanien und Andorra anhand der amtlichen Kalender und macht daraus Aufgaben in der Karte. Lässt eine Vorschrift zwei Lesarten zu, zeigt MUV beide und übernimmt das frühere Datum; ist der Kalender des Jahres noch nicht veröffentlicht, weist MUV darauf hin.',
      familyOffices:
        'Auch für Family Offices: die Karte jeder Familie an einem Ort, mit ihrem Vermögen, ihren Gesellschaften, ihren Dokumenten, ihren Entscheidungen und allem, was fällig wird. Mit fünf Vorlagen für den Einstieg: Vermögenskarte, Familien-Governance und Nachfolge, Investitionsvorhaben, Pflichten und Fristen sowie Aufnahme einer neuen Familie. MUV bewertet keine Portfolios und verbindet sich nicht mit Banken.',
      precio: 'Lizenz pro Nutzer und Monat bei jährlicher Zahlung, ab dem ersten Nutzer: 1. bis {hasta1}. Nutzer je {precio1}; {desde2}. bis {hasta2}. Nutzer je {precio2}; {desde3}. bis {hasta3}. Nutzer je {precio3}. Bei mehr als {max} Nutzern: individuell.',
      equipos: 'Empfohlene Rechner (Einmalzahlung, Richtpreis): Basis, ab {basico}: Die KI, die Texte verfasst, läuft darauf nicht. Komplett, ab {completo}: mit Grafikkarte, darauf läuft die gesamte KI. Der Endpreis steht im Angebot, zum Tagespreis des Lieferanten: Arbeitsspeicher und Grafikkarten werden teurer.',
      enDesarrollo: 'Noch ohne mobile App: in Entwicklung.',
    },
    consultoria: {
      titulo: 'KI- und Vertriebsberatung',
      texto:
        'Wir sind eine Beratung für KI und Vertrieb. Diagnose, Schulung, Assistenten, Automatisierungen und maßgeschneiderte KI-Projekte, passend zu Ihrem Budget.',
      categorias: {
        estrategia: 'Strategie und Diagnose',
        formacion: 'Schulung',
        asistentes: 'Assistenten und Kundenservice',
        automatizacion: 'Prozessautomatisierung',
        documentos: 'Dokumente und Wissen',
        datos: 'Daten, Analyse und Prognose',
        medida: 'Individualentwicklung',
        cumplimiento: 'Compliance und Governance',
        soporte: 'Support und Wartung',
      },
      desde: 'ab {precio}',
      cuota: 'und ab {cuota} pro Monat',
      nota: 'Preise für ein Kleinstunternehmen, zzgl. Steuern (Katalog vom {fecha}). Für größere Unternehmen gemäß Angebot.',
      medida: 'Maßgeschneiderte KI-Projekte: Wir erstellen Ihnen ein Angebot.',
    },
    energia: {
      titulo: 'Energie',
      texto: 'Wir helfen Ihnen, weniger für Strom zu zahlen und zu wissen, wo jede Kilowattstunde verbraucht wird.',
      particulares: {
        titulo: 'Rechnungsprüfung für Privatpersonen',
        texto: 'Wir prüfen Ihre Rechnung und die vertraglich vereinbarte Leistung für {precio}. Wir erstatten es Ihnen, wenn wir keine Einsparung von mindestens {precio} pro Jahr finden.',
      },
      empresas: {
        titulo: 'Unternehmen (Spanien)',
        texto:
          '{precio} pro Anschluss oder erfolgsabhängig: {porcentaje} der nachgewiesenen Einsparung der ersten 12 Monate. Ohne Einsparung berechnen wir nichts. Tarife mit 6 Perioden, Krankenhäuser und Bauträger: individuell.',
      },
      comisiones: 'Heute erhalten wir von keinem Energieversorger eine Provision: Wir empfehlen Ihnen, was für Sie passt.',
      monitorizacion: {
        titulo: 'Monitoring mit Home Assistant und Grafana',
        texto: 'Wir messen den Verbrauch jedes Stromverteilers, und Sie sehen ihn in einem Dashboard. Die Daten bleiben auf einem Rechner in Ihrem Gebäude.',
        vivienda: 'Wohnung oder kleiner Betrieb (1 Verteiler)',
        pyme: 'Mittelstand oder Geschäft (bis zu 6 Verteiler)',
        edificio: 'Gebäude, Hotel oder Bauträger',
        granConsumidor: 'Krankenhaus oder Großverbraucher',
        instalacionDesde: 'Installation ab {precio}',
        instalacionMedida: 'Installation individuell',
        cuota: '{precio} pro Monat',
        cuotaDesde: 'ab {precio} pro Monat',
        incluye: 'Die Installation umfasst die Messgeräte für diese Punkte. Die Monatsgebühr umfasst Wartung, Sicherungen, Updates und einen Monatsbericht.',
      },
      programa: 'Sind Sie Energieberater? Sehen Sie sich C. Eléctrica in der Suite an.',
    },
    migracion: {
      titulo: 'Migration und Parallelbetrieb',
      texto: 'Wir holen Ihre Daten aus dem bisherigen Programm. Wir versprechen Ihnen nur, was heute tatsächlich importiert wird.',
      arranque: {
        nombre: 'Start',
        texto: 'Lieferanten, Mitarbeitende, Produkte und Kontakte aus CSV oder Excel; Kontoauszüge jeder Bank (Norma 43, Excel, OFX, QIF, MT940, CAMT.053).',
        precio: '{precio}',
      },
      contabilidad: {
        nombre: 'Bisherige Buchhaltung (Andorra)',
        texto: 'Journal, Hauptbücher sowie Summen- und Saldenliste, geprüft und übernommen; Abschlüsse des Formulars 805-B; Register der ausgestellten Rechnungen; Lieferantenrechnungen als PDF.',
        precio: '{precio} für das erste Geschäftsjahr und {adicional} für jedes weitere',
      },
      personal: {
        nombre: 'Personal (Andorra)',
        texto: 'Lohnabrechnungshistorie, CASS-Beiträge, Urlaub und Arbeitsstunden.',
        precio: '{precio} bis {personas} Personen',
      },
      aMedida:
        'Alles Weitere (Kunden, offene Forderungen und Verbindlichkeiten, Anfangsbestand, Anlagevermögen, direkte Anbindung an andere Programme): individuell.',
      garantia:
        'Garantie: Ist die vereinbarte Migration nicht innerhalb von {dias} Tagen, nachdem Sie uns alle Daten gegeben haben, in Betrieb, ist der erste Monat kostenlos.',
      convivencia: {
        titulo: 'Parallelbetrieb mit Ihrem Programm',
        texto:
          'Wenn Sie Ihr Programm noch eine Zeit lang weiterverwenden möchten, laden wir jeden Monat, was es exportiert: {puesta} für die Einrichtung und {cuota} pro Monat, bis zu {cargas} Ladevorgänge pro Monat. Eine direkte Anbindung: individuell.',
      },
    },
    portal: {
      titulo: 'Mitarbeiterportal',
      texto: 'Lohnabrechnungen, Dokumente, Urlaub, Anträge, Zeiterfassung, Profil und Bescheinigungen, von jedem Browser aus.',
      dato:
        'In der Backstube, in der alles begann, stempelten im zweiten Monat fast 8 von 10 Personen, die den ganzen Monat gearbeitet hatten, bereits über das Portal. Ohne Papier und ohne eine einzige handschriftliche Zeiterfassung.',
      precio:
        'Einzeln, ohne den Rest des Programms: {cuota} pro Monat bis {personas} Personen, {adicional} für jede weitere Person und {implantacion} für die Einführung.',
      incluido: 'Mit Personalwesen bereits enthalten.',
    },
    webs: {
      titulo: 'Webseiten',
      texto: 'Schnelle, mehrsprachige Webseiten mit einem Formular, das wirklich sendet, und Statistiken ohne Cookies. Diese Webseite haben wir genau so gebaut.',
      esencial: { nombre: 'Web Essenziell', texto: 'Eine Vorstellungsseite in 1 oder 2 Sprachen.' },
      profesional: { nombre: 'Web Professionell', texto: 'Bis zu 6 Seiten, 3 Sprachen und grundlegende Suchmaschinenoptimierung.' },
      premium: {
        nombre: 'Web Premium',
        texto: 'Bis zu 12 Seiten, bis zu 7 Sprachen, Markendesign und ein individueller Rechner oder Konfigurator.',
      },
      desde: 'ab {precio}',
      tienda: 'Onlineshop: individuell, nach Angebot.',
      extras: 'Zusätzliche Seite, {pagina}; zusätzliche Sprache, {idioma} (muttersprachliche Prüfung gesondert).',
      mantenimiento: 'Wartung: {basico} pro Monat (1 Stunde Änderungen) oder {plus} pro Monat (3 Stunden und monatlicher Besucherbericht).',
    },
    ciberseguridad: {
      etiqueta: 'Bald verfügbar',
      titulo: 'Cybersicherheit: Synentor Escudo',
      texto: 'Die Sicherheit Ihres Unternehmens, in demselben Programm, mit dem Sie es führen. Welche Geräte und Konten Sie haben, wo es hakt und was zu tun ist, verständlich erklärt.',
      ventajasTitulo: 'Ihre Vorteile',
      ventajas: [
        { titulo: 'Nichts auf den Rechnern zu installieren', texto: 'Das Modul nutzt, was Synentor bereits weiß: Konten, Zwei-Faktor-Anmeldung, Zugriffe und Datensicherungen. Den Rest tragen Sie in ein einfaches Inventar ein.' },
        { titulo: 'Geleakte Passwörter', texto: 'Prüfen Sie, ob ein Passwort in bekannten Datenlecks aufgetaucht ist, ohne es zu versenden: Es verlässt Ihren Browser nicht.' },
        { titulo: 'Ungewöhnliche Anmeldungen', texto: 'Eine Meldung, wenn sich jemand aus einem neuen Netzwerk, mit einem neuen Gerät oder außerhalb der Arbeitszeit bei Synentor anmeldet.' },
        { titulo: 'Ein Team, das nicht darauf hereinfällt', texto: 'Übungen mit gefälschten E-Mails und ein Kurs für alle, die auf den Link klicken. Die Ergebnisse werden nur gesammelt gezeigt.' },
        { titulo: 'Vorfälle mit den Fristen im Blick', texto: 'Eine Schritt-für-Schritt-Anleitung und ein Countdown für die Meldungen an die Behörde: 24 Stunden, 72 Stunden und ein Monat, nach andorranischem Recht (Llei 22/2022) und der europäischen NIS2-Richtlinie.' },
        { titulo: 'Nachweise für alle, die danach fragen', texto: 'Ein PDF mit dem, was Sie erfüllen und was noch fehlt, für Ihre Versicherung oder Ihre Kunden. Was nicht bekannt ist, erscheint als „keine Daten“, nie als in Ordnung.' },
      ],
      nota: 'Es ersetzt keinen Virenschutz, und das PDF ist kein Zertifikat.',
      boton: 'Informieren Sie mich, sobald es verfügbar ist',
      poscuantica: {
        etiqueta: 'In Entwicklung',
        titulo: 'Post-Quanten-Kryptografie: auch morgen geschützt.',
        texto: 'Quantencomputer werden einen Teil der Verschlüsselung brechen können, die heute alle nutzen. Post-Quanten-Kryptografie verwendet Algorithmen, die ihnen standhalten sollen, und wir bereiten sie für das Modul Cybersicherheit vor.',
        puntos: [
          { titulo: 'Warum jetzt', texto: 'Heute gestohlene verschlüsselte Daten lassen sich aufbewahren und in einigen Jahren entschlüsseln. Wer wartet, bis das Problem da ist, kommt zu spät.' },
          { titulo: 'Mit öffentlichen Standards', texto: 'Wir gehen von den Algorithmen aus, die das NIST, das US-amerikanische Normungsinstitut, 2024 veröffentlicht hat (FIPS 203 und FIPS 204). Keine selbst erfundene Verschlüsselung.' },
          { titulo: 'Zuerst, was lange halten muss', texto: 'Vorrang haben Informationen, die viele Jahre lang geschützt bleiben müssen: Verträge, Lohnabrechnungen und Geschäftsbücher.' },
        ],
        nota: 'Synentor enthält sie noch nicht. Wir sagen es hier, sobald sie funktioniert.',
      },
    },
    centralita: {
      titulo: 'KI-Telefonzentrale für Arztpraxen',
      etiqueta: 'In Kürze',
      texto:
        'Eine Telefonzentrale, die Anrufe von Patientinnen und Patienten rund um die Uhr beantwortet: Terminbuchungen, Absagen und Terminänderungen, Warteliste und Erinnerungen. Sie sagt dem Patienten immer, dass er mit einer KI spricht. Für Arztpraxen und Zahnkliniken in Andorra und Spanien.',
      boton: 'Ich möchte mehr Informationen',
    },
    implantacion: {
      titulo: 'Einführung und Support',
      texto: 'Wir installieren, konfigurieren, laden die Daten und schulen Ihr Team: {jornada} pro Tag; die Suite ab {minimo} Tagen.',
      soporte: 'Support per E-Mail und Telefon, montags bis freitags von 9:00 bis 18:00 Uhr (Ortszeit Andorra), mit Antwort innerhalb eines Werktags. Mit der Suite sind {horas} Support-Stunden pro Monat inklusive (nicht übertragbar); jede weitere Stunde {hora} zzgl. Steuern.',
    },
  },
  facturacion: {
    titulo: 'Rechnungsprogramm für Andorra mit IGI · Synentor',
    descripcion:
      'Online-Rechnungsstellung für Selbstständige, KMU und Unternehmen in Andorra: Rechnungen mit IGI, Angebote, Zahlungseingänge, Einkäufe, Banken und Berichte.',
    antetitulo: 'Synentor Facturación',
    encabezado: 'Rechnungen in Andorra, ganz einfach.',
    entrada:
      'Ein Online-Rechnungsprogramm, gemacht für die IGI und die NRT: Rechnungen, Angebote, Zahlungseingänge, Einkäufe, Banken und Berichte, in jedem Browser.',
    solicitar: 'Informationen oder Demo anfordern',
    entrar: 'Anmelden',
    entrarNota: 'Schon Kunde? Melden Sie sich unter {url} an.',
    sinDemo: 'Die Vorführung machen wir mit Ihnen: Es gibt keine öffentlich zugängliche Demo.',
    paraQuien: {
      titulo: 'Für wen',
      perfiles: [
        { t: 'Selbstständige', p: 'Rechnungen und Zahlungen in Ordnung und die IGI des Quartals fertig für Ihr Steuerbüro, ohne Tabellen.' },
        { t: 'KMU', p: 'Jede Person mit eigenem Benutzer und eigenen Rechten, Einkäufe und Ausgaben, Banken und Lastschrift-Sammelaufträge.' },
        { t: 'Unternehmen', p: 'Unbegrenzt viele Benutzer, mehrere Nummernkreise und Vorlagen sowie Buchhaltung, Lager oder E-Rechnung, wenn Sie sie brauchen.' },
      ],
      nota: 'Heute für Unternehmen und Selbstständige in Andorra: IGI, NRT und die DTF. Für Spanien noch nicht.',
    },
    funciones: {
      titulo: 'Was es kann',
      grupos: [
        {
          t: 'Verkauf',
          p: [
            'Rechnungen, Angebote, Aufträge und Lieferscheine, und der Weg vom einen zum anderen.',
            'Wiederkehrende Rechnungen, die sich selbst erstellen.',
            'Korrekturrechnungen, Zahlungseingänge und Fälligkeiten.',
            'Mehrere Rechnungen auf einmal als bezahlt markieren, zum Fälligkeitsdatum oder zu einem Datum Ihrer Wahl.',
            'PDF mit Ihrem Logo, Ihren Farben und Ihrer Vorlage.',
            'Versand per E-Mail aus Ihrem eigenen Konto (Microsoft 365, Gmail oder ein anderer Mailserver).',
            'Ein privater Link, über den Ihr Kunde seine Rechnung ansehen und herunterladen kann.',
          ],
        },
        {
          t: 'Einkauf',
          p: ['Einkäufe und Ausgaben mit ihren Belegen.', 'Bestellungen bei Lieferanten.', 'Lohnabrechnung mit der CASS.'],
        },
        {
          t: 'IGI',
          p: [
            'Geschuldete und abziehbare IGI jedes Quartals, zur Vorbereitung des Formulars 900.',
            'IGI Zeile für Zeile oder auf die Summe berechnet.',
            'Die Abgabe bei der DTF machen Sie oder Ihr Steuerbüro.',
          ],
        },
        {
          t: 'Banken',
          p: [
            'Bank- und Kassenkonten.',
            'Sie importieren den Kontoauszug (CSV) und gleichen jede Buchung mit ihrer Zahlung ab.',
            'Lastschrift-Sammelaufträge als SEPA-Datei.',
          ],
        },
        {
          t: 'Verwaltung',
          p: [
            'Eine Startseite mit Ihren wichtigsten Zahlen in Karten: Jede Zahl öffnet ihr Detail, und ein „i“ erklärt, woher sie kommt.',
            'Diagramme in der Ansicht Analyse: Sie wählen Art und Zeitraum, vergleichen Jahre und exportieren sie als PNG, PDF oder Excel.',
            'Kontakte und Produkte, mit Schlagwörtern, eigenen Feldern und Preislisten pro Kunde.',
            'Nummernkreise, mit bearbeitbarer nächster Nummer.',
            'Über 30 Berichte (Umsatz nach Kunde, Produkt oder Gemeinde, Zahlungen, Einkäufe und Steuern), als CSV oder Excel.',
            'Eine Suche über das ganze Programm.',
          ],
        },
        {
          t: 'Team und Sicherheit',
          p: [
            'Benutzer mit Rechten und Einladungen per Link.',
            'Zwei-Faktor-Anmeldung und Anmeldung mit Google.',
            'Zugang mit Enddatum für befristetes Personal.',
            'Aktivitätsprotokoll.',
          ],
        },
      ],
      idiomas: 'Menüs auf Katalanisch, Spanisch, Englisch, Französisch und Portugiesisch.',
      importar: 'Wenn Sie von FacturaDirecta kommen, übernehmen wir Ihre bisherigen Daten.',
    },
    capturas: {
      titulo: 'So sieht es aus',
      nota: 'Bildschirmfotos der Vorführung, mit einem erfundenen Unternehmen und erfundenen Daten.',
      lista: [
        { alt: 'Startseite mit Karten zu Einnahmen, Ausgaben und Gewinn, wichtigen Zahlen und Diagrammen', pie: 'Start: Ihre wichtigsten Zahlen in Karten; jede öffnet ihr Detail.' },
        { alt: 'Rechnungsliste mit einer diktierten Rechnung in Vorbereitung', pie: 'Rechnungen, mit einer diktierten Rechnung (Modul Rechnung per Sprache).' },
        { alt: 'Vergleich der Einnahmen dreier Jahre, Monat für Monat, als Liniendiagramm', pie: 'Jahresvergleich (Modul Erweiterte Berichte).' },
        { alt: 'Liste gefährdeter oder verlorener Kunden mit wahrscheinlichem Grund und Nachverfolgung', pie: 'Gefährdete oder verlorene Kunden nach ihrem Kaufrhythmus (Modul Kunden zurückgewinnen).' },
        { alt: 'Kampagneneditor mit einem Angebot mit Code und Schaltflächen zum Verfassen mit KI und Übersetzen', pie: 'Eine Kampagne mit Angebot, mit KI verfasst und übersetzt (Modul Kampagnen).' },
        { alt: 'Übersicht der geschuldeten und abziehbaren IGI eines Quartals', pie: 'Die IGI des Quartals, zur Vorbereitung des Formulars 900.' },
        { alt: 'Lokaler KI-Assistent antwortet zu den besten Kunden', pie: 'Der private KI-Assistent beantwortet Fragen zu Ihren Zahlen (KI-Module).' },
        { alt: 'Lastschrift-Sammelauftrag bereit zum Erzeugen der SEPA-Datei', pie: 'Sammelaufträge: die Lastschriften als SEPA-Datei.' },
      ],
    },
    datos: {
      titulo: 'Ihre Daten, auf dem Server von Synentor',
      puntos: [
        'Das Programm läuft auf dem eigenen Server von Synentor in den Pyrenäen, innerhalb der Europäischen Union.',
        'Jedes Unternehmen sieht nur seine eigenen Daten, und wir greifen ohne Ihre Erlaubnis nicht darauf zu.',
        'Verschlüsselte Sicherungskopien, verschlüsselte Verbindung und Zwei-Faktor-Anmeldung.',
      ],
      mas: 'Mehr dazu in der {privacidad}.',
      privacidad: 'Datenschutzerklärung',
    },
    tarifa: {
      titulo: 'Preise',
      entrada: 'Preis pro Unternehmen und Monat, ohne IGI. Monatliche oder jährliche Zahlung.',
      planes: {
        autonomo: { nombre: 'Selbstständig', usuarios: '1 Benutzer' },
        pyme: { nombre: 'KMU', usuarios: '3 Benutzer' },
        empresa: { nombre: 'Unternehmen', usuarios: 'Unbegrenzt viele Benutzer' },
      },
      recomendado: 'Empfohlen',
      alMes: '{precio} pro Monat',
      alAnio: 'oder {precio} pro Jahr bei jährlicher Zahlung',
      usuarioAdicional: 'Zusätzlicher Benutzer in den Tarifen Selbstständig und KMU: {precio} pro Monat.',
      incluyeTitulo: 'Alle Tarife enthalten',
      incluye: [
        'Alle Rechnungsfunktionen dieser Seite.',
        'Den Betrieb auf dem Server von Synentor und die Sicherungskopien.',
        'Aktualisierungen und Support.',
      ],
      packs: {
        titulo: 'Modulpakete',
        gestion: { nombre: 'Paket Verwaltung', texto: 'Alle Verwaltungsmodule.' },
        ia: { nombre: 'Paket Private KI', texto: 'Alle Module der privaten KI.' },
        todo: { nombre: 'Alles inklusive', texto: 'Alle Module, auch Marketingkampagnen und Online-Verkauf.' },
        porSeparado: 'Einzeln: {precio} pro Monat.',
        nota: 'Pakete kommen zum Tarif hinzu. Module in Vorbereitung kommen ohne Aufpreis in ihr Paket, sobald sie fertig sind.',
      },
      modulos: {
        titulo: 'Module',
        grupos: { gestion: 'Verwaltung', ia: 'Private KI', todo: 'Marketing und Online-Verkauf' },
        modulo: 'Modul',
        precio: 'Preis',
        preparacion: 'In Vorbereitung',
        requiereVoz: 'Erfordert das Modul Sprache.',
        lista: {
          inventario: { nombre: 'Lager', texto: 'Bestand pro Lager, Zu- und Abgänge mit Einkäufen und Verkäufen, Umlagerungen und Bewertung.' },
          contabilidad: { nombre: 'Buchhaltung', texto: 'Automatische Buchungen von Rechnungen, Einkäufen, Zahlungen und Löhnen, bearbeitbarer Kontenplan und Bücher.' },
          corregir: { nombre: 'Rechnungen korrigieren', texto: 'Sie korrigieren eine bereits ausgestellte Rechnung und das Programm erstellt die Korrekturrechnung über die Differenz, mit Verlauf.' },
          recobro: { nombre: 'Automatisches Mahnwesen', texto: 'Erinnerungen per E-Mail an überfällige Rechnungen.' },
          anomalias: { nombre: 'Auffälligkeiten-Melder', texto: 'Meldet doppelte Einkäufe, ungewöhnliche Beträge, Lücken in der Nummerierung oder eine andere IGI als üblich.' },
          facturaElectronica: { nombre: 'E-Rechnung', texto: 'Signiertes PDF für das Rechnungsportal des Govern und UBL-Format für das Peppol-Netz. {incluidas} Rechnungen pro Monat inklusive; {precio} je weitere Rechnung.' },
          informesAvanzados: { nombre: 'Erweiterte Berichte', texto: 'Vergleich von bis zu 4 Jahren, ABC-Analyse, gefährdete Kunden, Kohorten, Saisonalität und Kennzahlen-Übersicht als PDF.' },
          recuperarClientes: { nombre: 'Kunden zurückgewinnen', texto: 'Erkennt gefährdete oder verlorene Kunden anhand ihres eigenen Kaufrhythmus, mit einem wahrscheinlichen Grund aus ihren Daten, Nachverfolgung, einer E-Mail, die Sie vor dem Versand prüfen, und den zurückgewonnenen Euro.' },
          archivoDocumentos: { nombre: 'Dokumentenarchiv', texto: 'Bewahren Sie Angebote, Verträge und andere Dokumente als PDF oder Bild ohne Platzbegrenzung in der Akte jedes Kunden auf. Ohne das Modul 100 MB pro Unternehmen.' },
          asistente: { nombre: 'Programm-Assistent', texto: 'Erklärt Ihnen, wie Sie im Programm alles erledigen.' },
          agenteDatos: { nombre: 'Daten-Agent', texto: 'Beantwortet Fragen zu Ihren Zahlen, nur lesend: Er ändert nie etwas.' },
          agenteNormativo: { nombre: 'Agent für andorranische Vorschriften', texto: 'Liest täglich das BOPA und meldet, was Ihre Rechnungsstellung betrifft; eine Änderung gilt nur, wenn Sie sie freigeben.' },
          coordinador: { nombre: 'Agenten-Koordinator', texto: 'Gibt jede Frage an den passenden Agenten weiter.' },
          voz: { nombre: 'Sprache', texto: 'Sie sprechen mit dem Programm und hören seine Antworten.' },
          facturarPorVoz: { nombre: 'Rechnung per Sprache', texto: 'Sie diktieren die Rechnung und das Programm bereitet einen Entwurf zur Prüfung vor.' },
          escaner: { nombre: 'Einkaufs-Scanner', texto: 'Liest Lieferantenrechnungen und Kassenbons und schlägt den Einkauf vor, mit Prüfungen.' },
          resumenDiario: { nombre: 'Tägliche Sprachübersicht', texto: 'Jeden Tag eine gesprochene Übersicht über Zahlungseingänge, Zahlungen und Hinweise.' },
          analisisClientes: { nombre: 'KI-Kundenanalyse', texto: 'Das Programm berechnet die Zahlen jedes Kunden (Entwicklung, was er kauft, wie er zahlt und sein Risiko), und die private KI deutet sie.' },
          campanas: { nombre: 'Marketingkampagnen', texto: 'E-Mails an Ihre Kunden aus Ihrem eigenen Konto, mit Abmeldung und Einwilligungen. Angebote mit Code und Reservierung, Jahreskalender von Andorra und Texte, mit KI verfasst und in 5 Sprachen übersetzt. Kein Limit von Synentor: Der Versand erfolgt in Etappen innerhalb der Grenzen Ihres E-Mail-Anbieters.' },
          ventasEnLinea: { nombre: 'Online-Verkauf', texto: 'Ihre Kunden zahlen per Karte über den Link jeder Rechnung, mit dem virtuellen POS-Terminal Ihrer Bank (Redsys), und der Zahlungseingang wird automatisch verbucht. Bezahlte Bestellungen aus Ihrem Shopify-Shop kommen als Verkaufsentwürfe an. Bankgebühren fallen gesondert an.' },
        },
        notaIa:
          'Die private KI läuft auf Rechnern von Synentor, nicht auf KI-Diensten in der Cloud. Ist sie einmal nicht verfügbar, arbeitet das Programm ohne sie weiter und weist Sie darauf hin.',
      },
      condiciones: {
        titulo: 'Bedingungen',
        puntos: [
          'Monatliche Zahlung: der Listenpreis, jeden Monat. Jährliche Zahlung: {meses} Monatsbeiträge im Voraus ({gratis} Monate gratis).',
          'Mindestlaufzeit: {permanenciaMensual} Monate bei monatlicher und {permanenciaAnual} Monate bei jährlicher Zahlung.',
          'Automatische Verlängerung. Kündigung {preavisoMensual} Tage vor Monatsende (monatliche Zahlung) oder {preavisoAnual} Tage vor Ablauf (jährliche Zahlung).',
          'Höherer Tarif oder zusätzliche Module jederzeit; niedrigerer Tarif oder weniger Module zur nächsten Verlängerung.',
          'Einmal im Jahr wird der Preis an den Verbraucherpreisindex Andorras angepasst, höchstens um {tope}, und wir informieren Sie {aviso} Tage vorher.',
          'Am Ende können Sie Ihre Daten herunterladen. Um Ihre Rechnungen aufzubewahren, Archivmodus nur zum Lesen: {archivo} pro Monat.',
          '30 Tage Test: Wir schalten ihn auf Anfrage für Sie frei.',
          'Nur für Unternehmen und Selbstständige.',
        ],
      },
      servicios: {
        titulo: 'Leistungen',
        puesta: 'Einrichtung (optional): {precio}, einmalig.',
        desarrollo: 'Individuelle Entwicklung: {precio} pro Stunde.',
      },
      nota: 'Preise ohne IGI ({igi}). Maßgeblich ist der Vertrag, den wir mit Ihnen schließen.',
    },
    cierre: {
      titulo: 'Sollen wir es uns gemeinsam ansehen?',
      texto: 'Erzählen Sie uns, wie Sie heute Rechnungen schreiben, und wir zeigen Ihnen das Programm mit Testdaten.',
    },
  },
  precios: {
    titulo: 'Preise für ERP-CRM und MUV in Andorra, Spanien und Europa',
    descripcion: 'Wählen Sie Land, Module und Personen und berechnen Sie sofort den Preis von Synentor Suite ERP-CRM und MUV. Ohne Steuern, in Andorra auch mit IGI.',
    encabezado: 'Berechnen Sie den Preis Ihrer ERP-Software.',
    entrada: 'Wählen Sie Land, Module und Personen. Die Summe erscheint sofort, zzgl. Steuern; in Andorra auch inklusive IGI.',
    configurador: {
      pais: 'Land',
      paises: { AD: 'Andorra', ES: 'Spanien', PT: 'Portugal', FR: 'Frankreich', IT: 'Italien', DE: 'Deutschland', BE: 'Belgien', LU: 'Luxemburg', CH: 'Schweiz', UE: 'Anderes EU-Land', OTRO: 'Außerhalb der EU und der Schweiz' },
      modalidad: 'Wo Sie es haben möchten',
      modalidadA: 'Bei Ihnen im Unternehmen installiert',
      modalidadB: 'Von Synentor in Andorra gehostet (+{precio} pro Monat)',
      pago: 'Zahlung',
      anual: 'Jährlich',
      mensual: 'Monatlich (+{porcentaje})',
      suite: 'Synentor Suite ERP-CRM',
      paquete: 'Paket Synentor Komplett',
      paqueteTexto: 'Base, Einkauf, Vertrieb und CRM, Steuern und MUV: {precio} pro Monat plus {usuario} pro Nutzer, mindestens {usuarios}.',
      paqueteTitulo: 'Paket',
      sinPaquete: 'Ohne Paket: Module nach Wahl',
      paqueteGestion: 'Paket Verwaltung',
      paqueteGestionTexto: 'Base, Einkauf, Vertrieb und CRM und Steuern, ohne MUV: {precio} pro Monat plus {usuario} pro Nutzer, mindestens {usuarios}.',
      paqueteMicro: 'Paket Mikro',
      paqueteMicroTexto: 'Base und Steuern, für Selbstständige und Kleinstunternehmen: {precio} pro Monat plus {usuario} pro Nutzer.',
      paqueteObrador: 'Paket Obrador',
      paqueteObradorTexto: 'Base, Einkauf, Produkte, Kassensystem und Personalwesen: {precio} pro Monat plus {usuario} pro Nutzer, mindestens {usuarios}; mit der Kontrolle der Einkaufskosten {conCostes}.',
      conObrador: 'Mit dem Paket Obrador',
      usuarios: 'Nutzer des Programms',
      usuariosMinimo: 'Mindestens {n} Nutzer mit diesem Paket.',
      empresa: 'Unternehmen {n}',
      principal: 'Hauptunternehmen',
      personas: 'Personen in der Belegschaft',
      tiendas: 'Filialen mit Kasse',
      anadirEmpresa: 'Unternehmen hinzufügen',
      quitarEmpresa: 'Dieses Unternehmen entfernen',
      menos: 'Weniger',
      mas: 'Mehr',
      verResumen: 'Angebot ansehen',
      alMes: 'pro Monat',
      muvUsuarios: 'MUV-Nutzer',
      anadidoPor: 'Ergänzt: wird von einem anderen Modul vorausgesetzt',
      incluidoPaquete: 'Im Paket enthalten',
      estados: { disponible: 'Verfügbar', inminente: 'Demnächst verfügbar', a_medida: 'Individuell' },
      lineas: {
        base: 'Synentor Base',
        paquete: 'Paket Synentor Komplett',
        'empresa-adicional': 'Zusätzliches Unternehmen',
        personas: 'Personen in der Belegschaft (Personalwesen)',
        'usuarios-adicionales': 'Nutzer',
        'paquete-usuarios': 'Nutzer des Pakets (ERP-CRM und MUV)',
        'paquete-gestion': 'Paket Verwaltung',
        'paquete-micro': 'Paket Mikro',
        'paquete-obrador': 'Paket Obrador',
        'paquete-obrador-costes': 'Paket Obrador mit Kontrolle der Einkaufskosten',
        'tpv-tiendas': 'Zusätzliche Kassenfilialen',
        'modalidad-b': 'Hosting durch Synentor',
        'muv-usuarios': 'MUV',
        'recargo-mensual': 'Monatliche Zahlung',
        'ajuste-pais': 'Länderanpassung',
      },
      resumen: 'Ihr Angebot',
      cuota: 'Gebühr pro Monat',
      sinImpuestos: 'zzgl. Steuern',
      igi: 'IGI ({porcentaje})',
      total: 'Summe pro Monat',
      implantacion: 'Einführung, ab {precio} (Einmalzahlung)',
      avisos: {
        'impuestos-no-incluidos': 'Steuern nicht enthalten (IVA, TVA oder MwSt., je nach Land).',
        'cashdro-una-empresa': 'CashDro funktioniert nur in einem Unternehmen pro Installation.',
        'volumen-empresas': 'Bei mehr als {max} Unternehmen gilt ein Mengentarif: Wir erstellen Ihnen ein Angebot.',
        'modalidad-b-inminente': 'Das Hosting durch Synentor ist demnächst verfügbar.',
        'muv-a-medida': 'Bei mehr als {max} MUV-Nutzern: individuell.',
        'requiere-adaptacion': 'Ein Modul ist heute in Ihrem Land nicht verfügbar: Entwicklung steht unmittelbar bevor oder individuell.',
        'pais-propuesta': 'Außerhalb der EU und der Schweiz erstellen wir Ihnen ein Angebot mit dem Vertrag und der Steuer Ihres Landes.',
      },
      botonDemo: 'Demo anfragen',
      botonPropuesta: 'Angebot anfordern',
      botonPedido: 'Meine Auswahl senden',
      pedidoNota: 'Keine Zahlung auf der Webseite: Wir antworten Ihnen mit dem Angebot und dem Vertrag in Schriftform.',
      reiniciar: 'Neu beginnen',
      pedidoAsunto: 'Bestellanfrage über den Rechner',
      sinJs: 'Der Rechner benötigt JavaScript. Sehen Sie sich die Tabellen unten an oder schreiben Sie uns.',
    },
    pago: {
      titulo: 'Mit Karte zahlen',
      boton: 'Mit Karte zahlen: {importe}',
      primeroAnual: 'Sie zahlen jetzt die Jahresgebühr: {importe}.',
      primeroMensual: 'Sie zahlen jetzt die Gebühr für den ersten Monat: {importe}.',
      conIgi: 'Andorranische IGI inbegriffen.',
      sinImpuesto: 'Ohne Steuer: nur Unternehmen mit USt-IdNr. (Umkehr der Steuerschuldnerschaft).',
      implantacion: 'Die Einführung wird hier nicht bezahlt: Sie gehört zum Angebot.',
      noPagable: 'Diese Auswahl braucht ein Angebot: Sie kann nicht auf der Webseite bezahlt werden.',
      datos: 'Angaben zum zahlenden Unternehmen',
      empresa: 'Firmenname',
      nrt: 'NRT des Unternehmens',
      nifIva: 'USt-IdNr. mit Länderkennzeichen (zum Beispiel DE)',
      correo: 'E-Mail für die Rechnung',
      cuotas: 'Die folgenden Zahlungen',
      cuotaTarjeta: 'Mit derselben Karte, bei jeder Fälligkeit',
      cuotaSepa: 'SEPA-Lastschrift (wir senden Ihnen das Mandat)',
      cuotaTransferencia: 'Banküberweisung',
      condiciones: 'Ich habe die Bedingungen auf dieser Seite und das Impressum gelesen.',
      seguro: 'Ihre Karte geben Sie auf der sicheren Seite der Bank ein (Redsys): Synentor sieht sie nie.',
      ir: 'Zur Seite der Bank',
      cancelar: 'Abbrechen',
      preparando: 'Die Zahlung wird vorbereitet…',
      eDatos: 'Prüfen Sie die Angaben: Firmenname, Steuernummer, E-Mail und Bedingungen.',
      ePropuesta: 'Diese Auswahl kann nicht auf der Webseite bezahlt werden: Fordern Sie das Angebot an.',
      eApagado: 'Die Kartenzahlung ist gerade nicht verfügbar. Schreiben Sie uns.',
      eLimite: 'Zu viele Versuche hintereinander. Versuchen Sie es in einer Minute erneut.',
      eRed: 'Die Verbindung ist fehlgeschlagen. Es wurde nichts abgebucht; versuchen Sie es erneut.',
      encargoTitulo: 'Einen Auftrag bezahlen',
      encargoTexto: 'Wenn wir Ihnen ein Angebot mit einer Referenz geschickt haben, können Sie es hier mit Karte bezahlen.',
      referencia: 'Referenz des Angebots',
      importe: 'Betrag in Euro, inklusive Steuern',
      nifEncargo: 'NRT oder USt-IdNr. des Unternehmens',
      ok: 'Die Bank hat die Zahlung angenommen. Wir schicken Ihnen die Rechnung per E-Mail.',
      ko: 'Die Zahlung ist nicht erfolgt und es wurde nichts abgebucht. Sie können es erneut versuchen oder uns schreiben.',
    },
    tablas: {
      titulo: 'Alle Tarife',
      suite: 'Synentor Suite ERP-CRM',
      concepto: 'Posten',
      precio: 'Preis',
      alMes: '{precio} pro Monat',
      porPersona: '+ pro Person in der Belegschaft: {p1} für die ersten {h1}, {p2} bis {h2} und {p3} darüber, wobei die Personen aller Unternehmen der Installation zusammengezählt werden',
      porTienda: '+ {precio} pro Filiale ab der zweiten',
      usuarioAdicional: 'Pro Nutzer, ab dem ersten',
      empresaAdicional: 'Zusätzliches Unternehmen',
      empresaAdicionalPrecio: '{precio} pro Monat + dessen Module zu {porcentaje}',
      paquete: 'Paket Synentor Komplett',
      paqueteUsuario: 'Zusätzlicher Nutzer des Pakets: {precio} pro Monat',
      paqueteGestion: 'Paket Verwaltung',
      paqueteMicro: 'Paket Mikro',
      sinIgi: 'Ohne IGI',
      conIgi: 'Mit andorranischer IGI ({porcentaje})',
      paqueteObrador: 'Paket Obrador',
      gestorias: 'Paket Kanzleien und Steuerbüros',
      gestoriasPrecio: '{precio} pro Monat mit {empresas} Unternehmen, plus {usuario} pro Nutzer; {empresa} je weiteres Unternehmen (bis {max}) und {nomina} pro Lohnabrechnung',
      muv: 'MUV',
      consultoria: 'KI- und Vertriebsberatung',
      servicios: 'Energie, Migrationen, Portal und Webseiten',
      verServicios: 'Alle Details unter Leistungen',
      implantacion: 'Einführung: {precio} pro Tag',
      equipoIa: 'Rechner für die private KI (Einmalzahlung)',
      equipoIaPrecio: 'Ab {precio}, Richtpreis: Der Endpreis steht im Angebot, zum Tagespreis des Lieferanten',
      desde: 'Ab {precio}',
      iaPrivada: 'Private KI: Wartung des Rechners und der Modelle',
      iaPrivadaPrecio: '{precio} pro Monat und Installation, mit einem KI-Rechner',
      vigilancia: 'Dauerhafte Überwachung der Installation (Entwicklung steht unmittelbar bevor)',
      vigilanciaPrecio: '{precio} pro Monat und Installation: schwere Störungen gemeldet innerhalb von {aviso} Arbeitsstunde, Antwort innerhalb von {respuesta} Arbeitsstunden und Monatsbericht, ohne Geschäftsdaten',
    },
    condiciones: {
      titulo: 'Bedingungen',
      puntos: [
        'Jährliche Zahlung: 12 Monate Laufzeit, die sich jedes Jahr automatisch verlängert; Kündigung 60 Tage vor der Verlängerung. Monatliche Zahlung (+{recargo}): ohne Mindestlaufzeit, Kündigung mit 30 Tagen Frist.',
        'Bei jeder jährlichen Verlängerung wird die Gebühr an den Verbraucherpreisindex Andorras der letzten 12 Monate angepasst, höchstens um {ipc}.',
        'Support und Updates inklusive.',
        'Zum Vertragsende übergeben wir Ihnen das Archiv mit den Daten Ihres Unternehmens.',
        'Preise in Euro, zzgl. Steuern. In Andorra IGI von {igi}.',
        'Monatliche Zahlung: {recargo} Aufschlag.',
      ],
    },
    comparacion: {
      titulo: 'So schneiden wir im Vergleich ab',
      texto:
        'Ein Cloud-Lohnabrechnungsprogramm kostet zwischen {nominaMin} und {nominaMax} pro Person und Monat, zuzüglich einer Grundgebühr. Ein internationales ERP kostet etwa {erp} pro Nutzer und Monat. Bei Synentor zahlen Sie eine Gebühr pro Unternehmen und {usuario} pro Nutzer.',
      fuente: 'Quellen: offizielle Preisseiten der Hersteller, abgerufen am {fecha}.',
      grafico: {
        titulo: 'Beispiel: Unternehmen mit {personas} Personen und {usuarios} Nutzern, pro Monat',
        synentor: 'Synentor: Base, Einkauf, Personalwesen, Steuern, Produkte und Kassensystem',
        separado: 'Cloud-Lohnabrechnungsprogramm + internationales ERP, getrennt',
        rango: 'von {min} bis {max}',
        nota: 'Zzgl. Steuern. Getrennt bietet keines von beiden die andorranische Lohnabrechnung oder CASS.',
      },
    },
    faq: {
      titulo: 'Häufige Fragen',
      preguntas: [
        {
          p: 'In welchen Sprachen gibt es das Programm?',
          r: 'Auf Spanisch und Katalanisch. Weitere Sprachen: Entwicklung steht unmittelbar bevor, mit individueller Anpassung an den Kunden.',
        },
        {
          p: 'Wo wird es installiert?',
          r: 'Bei Ihnen im Unternehmen, auf einem Server oder NAS: heute verfügbar. Von Synentor in Andorra gehostet: Entwicklung steht unmittelbar bevor.',
        },
        {
          p: 'Gelangen die Daten in die Cloud?',
          r: 'Lieferantenrechnungen und Dokumente der Mitarbeitenden werden von einer KI gelesen, die auf einem Rechner in Ihrem Unternehmen läuft. Falls eine Funktion einen externen Dienst nutzt, sagen wir es Ihnen im Angebot.',
        },
        { p: 'Funktioniert es in Spanien?', r: 'Ja. Einige Module sind heute verfügbar, bei anderen steht die Entwicklung unmittelbar bevor: Der Rechner sagt es Ihnen Modul für Modul.' },
        { p: 'Gibt es eine Vertragsbindung?', r: 'Jährliche Zahlung: 12 Monate Laufzeit, die sich jedes Jahr automatisch verlängert; Kündigung 60 Tage vor der Verlängerung. Monatliche Zahlung (+20 %): ohne Mindestlaufzeit, Kündigung mit 30 Tagen Frist.' },
        { p: 'Wer nutzt Synentor?', r: 'Es entstand, indem es jeden Tag eine Backstube mit Filialen in Andorra verwaltete. Und es ist das Programm, mit dem Synentor selbst arbeitet.' },
      ],
    },
  },
  legal: {
    actualizado: 'Zuletzt aktualisiert: {fecha}',
    enlaces: {
      privacidad: 'Datenschutzerklärung',
      cookies: 'Cookie-Richtlinie',
    },
    aviso: {
      titulo: 'Impressum · Synentor',
      encabezado: 'Impressum und rechtliche Hinweise',
      secciones: [
        {
          t: 'Wem diese Website gehört',
          p: [
            'Diese Website, {web}, gehört {razon}, einer andorranischen Gesellschaft mit Sitz unter der Anschrift {direccion}. NRT (andorranische Steuernummer): {nrt}.',
            'Bei Fragen schreiben Sie uns an {correo} oder rufen Sie uns unter {telefono} an.',
          ],
        },
        {
          t: 'Wozu diese Website dient',
          p: [
            'Sie informiert über unsere Beratung zu künstlicher Intelligenz und Vertrieb sowie über unsere Software. Der Besuch ist kostenlos, eine Registrierung ist nicht nötig.',
            'Die Angaben auf der Website, einschließlich der Preise und des Rechners, sind unverbindliche Informationen und kein bindendes Angebot. Die Preise verstehen sich ohne Steuern. Verbindlich ist nur das Angebot, das wir Ihnen senden, und der Vertrag, den wir schriftlich mit Ihnen schließen.',
            'Das Absenden des Formulars oder einer Auswahl aus dem Rechner begründet keinen Vertrag. Wir können die Leistungen, die Preise und die Inhalte der Website jederzeit ändern.',
          ],
        },
        {
          t: 'Synentor Facturación',
          p: [
            'Synentor Facturación ist ein Online-Rechnungsprogramm der {razon}, erreichbar unter {facturacion}. Es wird nur an Unternehmen und Selbstständige vergeben.',
            'Für seine Nutzung gelten die allgemeinen Geschäftsbedingungen und der Vertrag, die bei der Anmeldung angenommen werden; sie gehen diesem Impressum in allem vor, was sie regeln.',
            'Es läuft auf dem eigenen Server von Synentor in den Pyrenäen, in Spanien (Europäische Union). Wie wir die Kontodaten verarbeiten, auch bei der Anmeldung mit Google, erklärt die {privacidad}.',
            'Die Bildschirmfotos des Programms auf dieser Website stammen aus einer Vorführung mit erfundenen Daten.',
          ],
        },
        {
          t: 'Wie Sie sie nutzen dürfen',
          p: [
            'Wer die Website nutzt, ist dafür verantwortlich, wie er sie nutzt. Es ist nicht erlaubt,',
          ],
          lista: [
            'sie gesetzwidrig oder gegen die Rechte anderer Personen zu nutzen;',
            'zu versuchen, in ihre Server einzudringen, ihre Konfiguration zu ändern oder ihre Sicherheitsmaßnahmen zu umgehen;',
            'über das Formular rechtswidrige oder beleidigende Inhalte, unaufgeforderte Werbung oder Daten anderer Personen ohne deren Erlaubnis zu senden;',
            'sie innerhalb einer anderen Website anzuzeigen oder automatisiert zu kopieren.',
          ],
          despues: [
            'Wer diese Bedingungen nicht einhält, dem können wir den Zugang sperren und Ersatz für die verursachten Schäden verlangen.',
          ],
        },
        {
          t: 'Haftung',
          p: [
            'Die Informationen auf der Website sind allgemeiner Art: Sie sind keine fachliche Beratung und ersetzen nicht die Prüfung Ihres Einzelfalls. Wir achten darauf, dass sie richtig sind, sie können aber Fehler oder veraltete Angaben enthalten, die wir berichtigen, sobald wir sie bemerken.',
            'Wir garantieren nicht, dass die Website jederzeit verfügbar und frei von Fehlern, Viren oder anderen schädlichen Elementen ist, treffen aber angemessene Maßnahmen, um dies zu verhindern. Soweit gesetzlich zulässig, haften wir nicht für Schäden, die aus dem Zugriff auf die Website, ihrer Nutzung oder ihrer Nichtverfügbarkeit entstehen, noch für Entscheidungen, die auf Grundlage ihrer Inhalte getroffen werden.',
            'Nichts in diesem Impressum beschränkt eine Haftung, die gesetzlich nicht ausgeschlossen werden kann. Gegenüber einem Kunden gilt die Haftung, die sein Vertrag vorsieht.',
          ],
        },
        {
          t: 'Links zu anderen Websites',
          p: [
            'Die Website verlinkt auf Seiten anderer Unternehmen und Einrichtungen. Wir kontrollieren sie nicht und sind für ihren Inhalt nicht verantwortlich, und ein Link bedeutet nicht, dass wir mit ihnen in Verbindung stehen. Bitte beachten Sie deren eigene Bedingungen.',
          ],
        },
        {
          t: 'Geistiges und gewerbliches Eigentum',
          p: [
            'Die Marke und das Logo von Synentor sowie die Texte, das Design, die Bilder und der Code dieser Website gehören {razon} oder denjenigen, die uns ihre Nutzung erlaubt haben. Sie dürfen sie ansehen und eine Kopie für Ihren persönlichen Gebrauch speichern. Für jede andere Nutzung (sie zu kopieren, zu veröffentlichen, zu verändern oder zu kommerziellen Zwecken zu nutzen) benötigen Sie unsere schriftliche Erlaubnis.',
            'Die Nutzung der Website gewährt Ihnen keine Lizenz an der Website, an unserer Marke oder an unserer Software.',
          ],
        },
        {
          t: 'Personenbezogene Daten und Cookies',
          p: [
            'Wie wir die Daten verarbeiten, die Sie uns geben, erklärt die {privacidad}; welche Cookies wir verwenden, die {cookies}.',
          ],
        },
        {
          t: 'Sprachen',
          p: [
            'Die Website ist auf Katalanisch, Spanisch, Englisch, Französisch, Portugiesisch, Italienisch und Deutsch verfügbar. Wenn eine Übersetzung nicht dasselbe aussagt wie der katalanische Text, gilt der katalanische Text.',
          ],
        },
        {
          t: 'Anwendbares Recht und Gerichtsstand',
          p: [
            'Dieses Impressum, die Nutzung der Website und alle Streitigkeiten, die sich daraus ergeben könnten, unterliegen den Gesetzen des Fürstentums Andorra und werden vor den Gerichten des Fürstentums Andorra entschieden, unter Verzicht auf jeden anderen Gerichtsstand.',
            'Nutzen Sie die Website als Verbraucher und gibt Ihnen eine zwingende Vorschrift das Recht, die Gerichte an Ihrem Wohnsitz anzurufen, so bleibt dieses Recht unberührt.',
          ],
        },
        {
          t: 'Unwirksame Bestimmungen',
          p: [
            'Erklärt ein Gericht einen Teil dieses Impressums für nichtig oder nicht durchsetzbar, bleibt der Rest wirksam. Wenn wir ein Recht zu einem bestimmten Zeitpunkt nicht ausüben, bedeutet das keinen Verzicht darauf.',
          ],
        },
        {
          t: 'Änderungen',
          p: [
            'Wir können dieses Impressum jederzeit ändern. Es gilt die Fassung, die bei Ihrer Nutzung der Website veröffentlicht ist; das Datum oben zeigt die letzte Änderung.',
          ],
        },
      ],
    },
    privacidad: {
      titulo: 'Datenschutzerklärung · Synentor',
      encabezado: 'Datenschutzerklärung',
      secciones: [
        {
          t: 'Wer Ihre Daten verarbeitet',
          p: [
            'Verantwortlich ist {razon}, eine andorranische Gesellschaft mit Sitz unter der Anschrift {direccion}. NRT (andorranische Steuernummer): {nrt}. E-Mail: {correo}. Telefon: {telefono}.',
            'Wir haben keinen Datenschutzbeauftragten benannt: Bei Fragen zu Ihren Daten schreiben Sie uns an {correo}.',
          ],
        },
        {
          t: 'Welche Daten wir verarbeiten, wozu und wie lange',
          p: [
            'Nur die, die für den jeweiligen Zweck nötig sind:',
          ],
          lista: [
            'Kontaktformular. Daten: Name, E-Mail-Adresse, Betreff und Nachricht sowie Unternehmen und Telefonnummer, wenn Sie sie angeben. Zweck: Ihnen zu antworten und, wenn Sie es wünschen, ein Angebot für Sie zu erstellen. Rechtsgrundlage: Ihre Einwilligung, die Sie durch Anklicken des Kästchens erteilen, und, wenn Sie ein Angebot anfordern, vorvertragliche Maßnahmen. Speicherdauer: Die Nachricht erreicht uns per E-Mail und die Website speichert sie nicht; wir bewahren sie {plazoContacto} ab dem letzten Kontakt auf, wenn Sie nicht Kunde werden, und, wenn Sie es werden, für die Dauer der Geschäftsbeziehung und die gesetzlich vorgeschriebenen Fristen.',
            'Bot-Prüfung der Formulare (Cloudflare Turnstile). Daten: die IP-Adresse und technische Daten des Browsers. Zweck: zu prüfen, dass sie von einem Menschen gesendet werden. Rechtsgrundlage: unser berechtigtes Interesse, die Website vor Missbrauch zu schützen. Wir selbst speichern sie nicht.',
            'Nachweis Ihrer Cookie-Entscheidung. Daten: eine zufällige Kennung, die Sie nicht identifiziert, die Version der Richtlinie, Ihre Entscheidung und das Datum; niemals die IP-Adresse. Zweck: Ihre Einwilligung nachweisen zu können. Rechtsgrundlage: die Pflicht, sie nachweisen zu können. Speicherdauer: 12 Monate.',
            'Technische Protokolle des Hostings (Cloudflare). Daten: die IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite und Fehler. Zweck: die Sicherheit und der reibungslose Betrieb der Website. Rechtsgrundlage: unser berechtigtes Interesse. Speicherdauer: höchstens {plazoRegistros}.',
            'Besucherstatistik (Cloudflare Web Analytics) und eine eigene Zählung von Aktionen: wie oft eine Demonstration angefragt, der Rechner benutzt, eine Auswahl oder das Formular gesendet, eine Website geprüft oder ihr Bericht angefordert wird und über welche Kampagne Sie kommen. Ohne Cookies und ohne Daten, die Sie identifizieren: nur Gesamtzahlen, etwa aufgerufene Seiten, Land oder Browsertyp. Die eigene Zählung speichert weder die IP-Adresse noch den Browser.',
            'Cookies anderer Unternehmen, nur wenn Sie sie akzeptieren: Das erklärt die {cookies}.',
            // Solo con la agenda encendida (src/datos/agenda.ts): la política dice lo que la web hace.
            ...(AGENDA.activa ? ['Buchung einer Demonstration. Daten: Name, E-Mail, das Unternehmen, falls Sie es angeben, und die gewählte Uhrzeit. Zweck: den Termin in unseren Microsoft-365-Kalender einzutragen, Ihnen die Einladung mit dem Link zum Teams-Videoanruf zu senden und uns per E-Mail zu benachrichtigen. Rechtsgrundlage: Ihre Einwilligung, die Sie durch Ankreuzen des Kästchens geben. Speicherdauer: dieselbe wie beim Formular. Die Seite zeigt nur freie Zeiten, niemals die Termine anderer Personen, und nutzt dieselbe Bot-Prüfung.'] : []),
            'Prüfung einer Website. Daten: die Domain, die Sie eingeben. Zweck: anzusehen, was von außen zu sehen ist, und Ihnen die Note zu zeigen; die Website speichert weder die Domain noch das Ergebnis. Wenn Sie den Bericht anfordern, Ihre E-Mail-Adresse, um ihn Ihnen zu senden; der Dienst, der die E-Mails versendet, bewahrt 30 Tage lang eine Kopie auf. Wenn Sie ankreuzen, dass wir Ihnen schreiben sollen, erhalten wir Ihre E-Mail-Adresse, die Domain und die Note, um Ihnen bei der Behebung zu helfen, mit derselben Speicherdauer wie beim Formular. Rechtsgrundlage: Ihre Einwilligung, die Sie mit der Anforderung der Prüfung und durch Ankreuzen jedes Kästchens geben. Sie nutzt dieselbe Bot-Prüfung.',
            'Wenn Sie uns eine E-Mail schreiben oder uns anrufen: Ihre Kontaktdaten und was Sie uns mitteilen, um Ihnen zu antworten, mit derselben Rechtsgrundlage und derselben Speicherdauer wie beim Formular.',
          ],
        },
        {
          t: 'Synentor Facturación (das Programm)',
          p: [
            'Wenn Sie Synentor Facturación ({facturacion}) nutzen, verarbeiten wir auch die Daten Ihres Kontos: Name, E-Mail, Unternehmen und Rechte; das Passwort, immer verschlüsselt; die Einstellungen der Zwei-Faktor-Anmeldung sowie das Protokoll der Anmeldungen und Aktivitäten. Zweck: Ihnen Zugang zu geben, das Konto zu schützen und den vereinbarten Dienst zu erbringen. Rechtsgrundlage: der Vertrag. Dauer: solange der Vertrag läuft und danach die gesetzlich vorgeschriebenen Fristen.',
            'Anmeldung mit Google. Wenn Sie sie wählen, bestätigt uns Google Ihre E-Mail-Adresse und sonst nichts: Wir erhalten weder Ihr Google-Passwort noch Ihre Kontakte oder Dateien. Google ist ein Unternehmen aus den Vereinigten Staaten und verarbeitet diese Anmeldung nach seiner eigenen Datenschutzerklärung.',
            'Die Daten, die Ihr Unternehmen in das Programm eingibt (Kunden, Lieferanten, Rechnungen, Löhne…), gehören Ihrem Unternehmen. Wir verarbeiten sie nur in seinem Auftrag und nach dem Vertrag, als Auftragsverarbeiter: Wir nutzen sie für nichts anderes, geben sie nicht weiter und greifen nur mit seiner Erlaubnis darauf zu.',
            'Wo sie liegen. Auf dem eigenen Server von Synentor in den Pyrenäen, in Spanien (Europäische Union), mit verschlüsselten Sicherungskopien; nach dem LQPD bietet die Europäische Union ein angemessenes Schutzniveau. Die Verbindung kommt verschlüsselt über Cloudflare, das den Verkehr schützt und zu unserem Server leitet. Die E-Mails des Programms (Hinweise, Einladungen und Passwörter) gehen von unserem Microsoft-365-Postfach aus; die Rechnungen, die Ihr Unternehmen versendet, gehen von dem E-Mail-Konto aus, das es einrichtet.',
            'Die KI des Programms läuft, wenn Sie ihre Module buchen, auf Rechnern von Synentor: Zum Lesen von Dokumenten nutzen wir keinen KI-Dienst in der Cloud.',
            'Das Programm verwendet ein technisches Cookie für die Sitzung (und ein weiteres, vorübergehendes, während Sie sich mit Google anmelden oder Ihr E-Mail-Konto verbinden) und speichert in Ihrem Browser die Sprache, das Design und ob das Menü eingeklappt ist. Es verwendet keine Werbe- oder Statistik-Cookies.',
          ],
        },
        {
          t: 'Wer Ihre Daten noch sieht',
          p: [
            'Wir verkaufen Ihre Daten nicht und geben sie nicht weiter. Verarbeitet werden sie nur von den Dienstleistern, die in unserem Auftrag die Website und die E-Mail betreiben, sowie von Behörden, wenn das Gesetz es verlangt:',
          ],
          tabla: 'proveedores',
        },
        {
          t: 'Daten außerhalb Andorras',
          p: [
            'Einige dieser Dienstleister haben ihren Sitz in den Vereinigten Staaten oder verarbeiten dort Daten. Wir wählen Dienstleister, die dem EU-US-Datenschutzrahmen beigetreten sind oder sich vertraglich durch Standardvertragsklauseln verpflichten. Dennoch bieten die Vereinigten Staaten nicht dasselbe Schutzniveau wie Andorra oder die Europäische Union, und ihre Behörden könnten Zugriff auf diese Daten verlangen.',
          ],
        },
        {
          t: 'Ihre Rechte',
          p: [
            'Sie können von uns Auskunft über Ihre Daten verlangen sowie deren Berichtigung, Löschung, die Einschränkung ihrer Verarbeitung oder ihre Herausgabe, um sie mitzunehmen (Datenübertragbarkeit), und Sie können der Verarbeitung widersprechen. Außerdem können Sie Ihre Einwilligung jederzeit widerrufen, ohne dass dies das bis dahin Geschehene berührt.',
            'Schreiben Sie uns an {correo}. Wenn wir nicht feststellen können, dass Sie es sind, bitten wir Sie um ein Dokument, das Sie identifiziert, das wir nur dafür verwenden und anschließend löschen. Wir antworten Ihnen innerhalb der gesetzlichen Frist.',
            'Wenn Sie der Meinung sind, dass wir Ihre Rechte nicht richtig beachtet haben, können Sie sich bei der Agència Andorrana de Protecció de Dades (Andorranische Datenschutzagentur, APDA) beschweren: {apda}.',
          ],
        },
        {
          t: 'Sicherheit',
          p: [
            'Wir setzen dem Risiko angemessene technische und organisatorische Maßnahmen ein: verschlüsselte Verbindung, Zugriff nur für die Personen, die ihn brauchen, und Dienstleister mit Sicherheitsgarantien. Kein System ist unfehlbar: Sollte eine Verletzung Ihre Daten betreffen, handeln wir so, wie es das Gesetz verlangt.',
          ],
        },
        {
          t: 'Minderjährige',
          p: [
            'Die Website richtet sich an Unternehmen und Fachleute. Wenn Sie unter 16 Jahre alt sind, senden Sie uns keine Daten ohne die Erlaubnis Ihres Vaters, Ihrer Mutter oder Ihres Vormunds.',
          ],
        },
        {
          t: 'Gesetze, die wir anwenden',
          p: [
            'Die Llei 29/2021, del 28 d’octubre, qualificada de protecció de dades personals (andorranisches qualifiziertes Gesetz 29/2021 vom 28. Oktober zum Schutz personenbezogener Daten, LQPD) und ihre Durchführungsverordnung. Andorra gehört nicht zur Europäischen Union, aber die Europäische Kommission erkennt an, dass sein Datenschutz angemessen ist (Beschluss 2010/625/EU).',
            'Wenn wir Daten von Personen in der Europäischen Union verarbeiten, weil wir ihnen unsere Leistungen anbieten, wenden wir auch die Datenschutz-Grundverordnung (DSGVO) an.',
          ],
        },
        {
          t: 'Änderungen',
          p: [
            'Wir können diese Datenschutzerklärung ändern; es gilt die veröffentlichte Fassung mit ihrem Datum. Betrifft die Änderung etwas, in das Sie eingewilligt haben, fragen wir Sie erneut.',
          ],
        },
      ],
    },
    cookies: {
      titulo: 'Cookie-Richtlinie · Synentor',
      encabezado: 'Cookie-Richtlinie',
      ninguna: 'Derzeit verwenden wir keine. Sollten wir eines Tages welche verwenden, fragen wir Sie vorher, und sie erscheinen hier.',
      secciones: [
        {
          t: 'Was Cookies sind',
          p: [
            'Cookies sind kleine Dateien, die eine Website in Ihrem Browser speichert, um sich an etwas von Ihrem Besuch zu erinnern. Hier bezeichnen wir auch andere Arten, Daten im Browser zu speichern, als Cookies, etwa den lokalen Speicher.',
          ],
        },
        {
          t: 'Die wir immer verwenden',
          p: [
            'Das sind die unverzichtbaren, damit die Website funktioniert oder um sich Ihre Auswahl zu merken. Dafür ist Ihre Einwilligung nicht erforderlich.',
          ],
          tabla: 'necesarias',
        },
        {
          t: 'Statistik ohne Cookies',
          p: [
            'Wir zählen die Besuche mit Cloudflare Web Analytics und die Aktionen mit einer eigenen Zählung. Keines von beiden verwendet Cookies oder speichert Daten, die Sie identifizieren.',
          ],
        },
        {
          t: 'Die wir nur verwenden, wenn Sie sie akzeptieren',
          p: [
            'Es gibt zwei Arten: Statistik, um zu erfahren, wie die Website genutzt wird, und sie zu verbessern, und Werbung, um unsere Anzeigen zu messen und Ihnen Anzeigen von Synentor auf anderen Websites zu zeigen. Solange Sie sie nicht akzeptieren, lädt die Website diese Tools nicht.',
          ],
          tabla: 'opcionales',
        },
        {
          t: 'Ihre Entscheidung',
          p: [
            'Beim ersten Mal fragen wir Sie mit einem Hinweis: Sie können alle akzeptieren, alle ablehnen oder auswählen. Die drei Möglichkeiten sind gleich leicht erreichbar und keine ist vorausgewählt.',
            'Sie können Ihre Meinung jederzeit über die Schaltfläche „{boton}“ in der Fußzeile ändern. Wenn Sie Ihre Einwilligung widerrufen, löschen wir die Cookies dieser Tools, die auf unserer Domain liegen, und die Website lädt sie nicht mehr; die Cookies, die diese Unternehmen auf ihrer eigenen Domain setzen, können Sie in Ihrem Browser löschen.',
            'Ihre Entscheidung gilt 12 Monate; danach fragen wir Sie erneut. Wir speichern einen Nachweis davon ohne Ihre IP-Adresse, wie in der {privacidad} erklärt.',
          ],
        },
        {
          t: 'Im Browser',
          p: [
            'Sie können Cookies auch in Ihrem Browser blockieren oder löschen:',
          ],
          lista: [
            '{chrome}',
            '{firefox}',
            '{safari}',
            '{edge}',
          ],
        },
        {
          t: 'Überprüfung',
          p: [
            'Wir aktualisieren diese Richtlinie, wenn sich die Tools der Website ändern. Es gilt die veröffentlichte Fassung mit ihrem Datum.',
          ],
        },
      ],
    },
    tablas: {
      cookie: 'Cookie',
      titular: 'Gesetzt von',
      finalidad: 'Zweck',
      duracion: 'Dauer',
      tipo: 'Art',
      propia: 'Eigenes',
      terceros: 'Von einem anderen Unternehmen',
      sesion: 'Bis Sie den Browser schließen',
      persistente: 'Bis Sie es löschen',
      fijaProveedor: 'Vom Anbieter festgelegt',
      proveedor: 'Dienstleister',
      para: 'Zweck',
      donde: 'Wo die Daten verarbeitet werden',
      garantia: 'Garantie',
    },
    finalidades: {
      lang: 'Die von Ihnen gewählte Sprache speichern.',
      consentimiento: 'Ihre Cookie-Entscheidung speichern.',
      franja: 'Den Sprachhinweis nicht erneut anzeigen, wenn Sie ihn geschlossen haben (lokaler Speicher).',
      cfBm: 'Sicherheit: Menschen von Bots unterscheiden, nur wenn Cloudflare es benötigt.',
      cfClearance: 'Sicherheit: speichern, dass Sie eine Bot-Prüfung bestanden haben, nur wenn Cloudflare sie verlangt hat.',
      gaUsuario: 'Besucher für die Statistik unterscheiden.',
      gaSesion: 'Den Stand des Besuchs für die Statistik festhalten.',
      clarityUsuario: 'Die Clarity-Kennung und ihre Einstellungen speichern, nur für diese Website.',
      claritySesion: 'Die Seiten eines Besuchs zu einer einzigen Aufzeichnung zusammenfassen.',
      clarityPrimeraVez: 'Erfahren, wann Clarity diesen Browser zum ersten Mal auf einer beliebigen Website gesehen hat, die es verwendet.',
      msAnonchk: 'Interne Nutzung durch Microsoft in Bezug auf die MUID-Kennung; Clarity nutzt sie nicht für Werbung.',
      msMr: 'Erkennen, ob die MUID-Kennung erneuert werden muss.',
      msMuid: 'Den Browser auf Websites von Microsoft identifizieren.',
      msSm: 'Die MUID-Kennung zwischen den Domains von Microsoft synchronisieren.',
      metaFbp: 'Den Browser identifizieren, um Anzeigen von Meta zu messen und anzuzeigen.',
      metaFbc: 'Die Anzeige von Meta speichern, über die Sie gekommen sind.',
      metaFr: 'Anzeigen von Meta anzeigen und messen.',
      liFatId: 'Die Ergebnisse von LinkedIn-Anzeigen messen.',
      liSugr: 'Den Besuch für Werbezwecke mit LinkedIn-Mitgliedern verknüpfen.',
      liBcookie: 'Den Browser identifizieren, um Missbrauch zu erkennen.',
      liLidc: 'Das Rechenzentrum von LinkedIn auswählen.',
      liUserMatch: 'Kennungen für Werbezwecke synchronisieren.',
      liAnalyticsSync: 'Erfassen, wann die Synchronisierung mit dem Analyse-Cookie von LinkedIn erfolgt ist.',
      liLmsAds: 'LinkedIn-Mitglieder außerhalb von LinkedIn für Werbezwecke wiedererkennen.',
      liLmsAnalytics: 'LinkedIn-Mitglieder außerhalb von LinkedIn für Analysezwecke wiedererkennen.',
    },
    proveedores: {
      cloudflare: {
        para: 'Hosting der Website, Bot-Prüfung der Formulare, Nachweis der Einwilligungen, technische Protokolle, Besucherstatistik ohne Cookies und Zählung der Aktionen. Außerdem die verschlüsselte Verbindung zu Synentor Facturación.',
        donde: 'Das weltweite Netz des Unternehmens, mit Sitz in den Vereinigten Staaten. Die Einwilligungsnachweise werden in der Europäischen Union gespeichert.',
        garantia: 'EU-US-Datenschutzrahmen und Standardvertragsklauseln.',
      },
      resend: {
        para: 'Die Nachricht aus dem Formular an unser Postfach senden und, auf Anforderung, den Bericht über die geprüfte Website an die angegebene Adresse. Bewahrt die gesendeten E-Mails 30 Tage auf.',
        donde: 'Vereinigte Staaten.',
        garantia: 'Standardvertragsklauseln und EU-US-Datenschutzrahmen.',
      },
      microsoft365: {
        para: `Die E-Mail des Unternehmens, in der wir die Nachrichten empfangen und aufbewahren. Außerdem die E-Mails, die Synentor Facturación versendet (Hinweise, Einladungen und Passwörter).${AGENDA.activa ? ' Außerdem der Kalender und die Videoanrufe der auf der Website gebuchten Demonstrationen.' : ''}`,
        donde: 'Europäische Union (europäische Region von Microsoft). Das Unternehmen hat seinen Sitz in den Vereinigten Staaten.',
        garantia: 'EU-US-Datenschutzrahmen und Standardvertragsklauseln.',
      },
      google: {
        para: 'Besucherstatistik (Google Analytics), wenn Sie sie akzeptieren.',
        donde: 'Vereinigte Staaten und andere Länder.',
        garantia: 'EU-US-Datenschutzrahmen und Standardvertragsklauseln.',
      },
      clarity: {
        para: 'Sehen, wie die Website genutzt wird (Microsoft Clarity), wenn Sie es akzeptieren.',
        donde: 'Vereinigte Staaten.',
        garantia: 'EU-US-Datenschutzrahmen.',
      },
      meta: {
        para: 'Anzeigen messen und anzeigen (Meta-Pixel), wenn Sie es akzeptieren.',
        donde: 'Irland und Vereinigte Staaten.',
        garantia: 'EU-US-Datenschutzrahmen und Standardvertragsklauseln.',
      },
      linkedin: {
        para: 'Anzeigen messen und anzeigen (LinkedIn Insight Tag), wenn Sie es akzeptieren.',
        donde: 'Vereinigte Staaten.',
        garantia: 'EU-US-Datenschutzrahmen und Standardvertragsklauseln.',
      },
    },
  },
};
