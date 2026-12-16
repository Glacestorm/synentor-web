// «Qué incluye» según el país (Carlos, 16/12/2026): los puntos de incluye.ts son los de Andorra; aquí, los que cambian en
// España y en el resto de países. Solo lo que existe: lo de España que está entregado pero no desplegado va «en desarrollo
// inminente» (como en disponibilidad.ts) y en los demás países, «a medida». Nada del §6 del diseño (SII, Intrastat…).
// Cada cambio es la posición del punto de Andorra que sustituye (la prueba pruebas/incluye.test.ts lo vigila).
import type { Idioma } from './idiomas';
import type { ClaveIncluye } from './incluye';
import { INCLUYE } from './incluye';
import type { Pais } from '../lib/precios/disponibilidad';

import { aplicaCambiosPais, type CambiosIncluye as Cambios, type Zona } from '../lib/precios/incluyePorPais';

/** Fiscal cambia entero: las cinco posiciones. */
const fiscal = (p: [string, string, string, string, string]) => ({ 0: p[0], 1: p[1], 2: p[2], 3: p[3], 4: p[4] });

export const CAMBIOS_PAIS: Record<Idioma, Record<Zona, Cambios>> = {
  es: {
    ES: {
      base: { 1: 'Contabilidad con el Plan General de Contabilidad de pymes español (en desarrollo inminente) y comprobación contra tu programa anterior.' },
      compras: { 1: 'El proveedor se da de alta solo si no existe, sin duplicados por NIF o IBAN.' },
      ventas_crm: { 2: 'Facturas con IVA, VeriFactu y factura electrónica: en desarrollo inminente.' },
      rrhh: {
        0: 'Ficha y contratos; el alta en la Seguridad Social, en desarrollo inminente.',
        1: 'Nómina española con los convenios del BOE y la retención del IRPF: en desarrollo inminente.',
      },
      fiscal: fiscal([
        'Borradores del IVA (303 y 390) cuadrados con las facturas: en desarrollo inminente.',
        'Retenciones (111 y 115) e impuesto de sociedades (200): en desarrollo inminente.',
        'Declaraciones informativas 347 y 349: en desarrollo inminente.',
        'Calendario fiscal de la AEAT con aviso antes de cada plazo: en desarrollo inminente.',
        'Lista de comprobación antes de presentar cada impuesto.',
      ]),
      juridico: { 0: 'Vigilancia del BOE: a medida.', 5: 'Asesor sobre la ley española con IA en tu instalación: a medida.' },
      pbc: { 4: 'Comunicaciones al SEPBLAC: a medida.' },
    },
    OTROS: {
      base: { 1: 'Contabilidad con el plan contable de tu país: adaptación a medida.' },
      compras: { 1: 'El proveedor se da de alta solo si no existe, sin duplicados por número fiscal o IBAN.' },
      ventas_crm: { 2: 'Facturas con el impuesto y el formato de tu país: adaptación a medida.' },
      rrhh: {
        0: 'Ficha y contratos; el alta en la seguridad social de tu país, a medida.',
        1: 'Nómina según la ley de tu país: a medida.',
      },
      fiscal: fiscal([
        'Los impuestos de tu país (IVA, sociedades y declaraciones): adaptación a medida.',
        'Los impresos de tu administración: a medida.',
        'Calendario fiscal con los plazos de tu país: a medida.',
        'Lista de comprobación antes de presentar cada impuesto.',
        'Hoy está hecho para Andorra; en la propuesta te decimos qué hace falta para tu país.',
      ]),
      juridico: { 0: 'Vigilancia del boletín oficial de tu país: a medida.', 5: 'Asesor sobre la ley de tu país con IA en tu instalación: a medida.' },
      pbc: { 4: 'Comunicaciones a la unidad de inteligencia financiera de tu país: a medida.' },
    },
  },
  ca: {
    ES: {
      base: { 1: 'Comptabilitat amb el Pla General de Comptabilitat de pimes espanyol (en desenvolupament imminent) i comprovació contra el teu programa anterior.' },
      compras: { 1: 'El proveïdor es dona d’alta sol si no existeix, sense duplicats per NIF o IBAN.' },
      ventas_crm: { 2: 'Factures amb IVA, VeriFactu i factura electrònica: en desenvolupament imminent.' },
      rrhh: {
        0: 'Fitxa i contractes; l’alta a la Seguretat Social, en desenvolupament imminent.',
        1: 'Nòmina espanyola amb els convenis del BOE i la retenció de l’IRPF: en desenvolupament imminent.',
      },
      fiscal: fiscal([
        'Esborranys de l’IVA (303 i 390) quadrats amb les factures: en desenvolupament imminent.',
        'Retencions (111 i 115) i impost de societats (200): en desenvolupament imminent.',
        'Declaracions informatives 347 i 349: en desenvolupament imminent.',
        'Calendari fiscal de l’AEAT amb avís abans de cada termini: en desenvolupament imminent.',
        'Llista de comprovació abans de presentar cada impost.',
      ]),
      juridico: { 0: 'Vigilància del BOE: a mida.', 5: 'Assessor sobre la llei espanyola amb IA a la teva instal·lació: a mida.' },
      pbc: { 4: 'Comunicacions al SEPBLAC: a mida.' },
    },
    OTROS: {
      base: { 1: 'Comptabilitat amb el pla comptable del teu país: adaptació a mida.' },
      compras: { 1: 'El proveïdor es dona d’alta sol si no existeix, sense duplicats per número fiscal o IBAN.' },
      ventas_crm: { 2: 'Factures amb l’impost i el format del teu país: adaptació a mida.' },
      rrhh: {
        0: 'Fitxa i contractes; l’alta a la seguretat social del teu país, a mida.',
        1: 'Nòmina segons la llei del teu país: a mida.',
      },
      fiscal: fiscal([
        'Els impostos del teu país (IVA, societats i declaracions): adaptació a mida.',
        'Els impresos de la teva administració: a mida.',
        'Calendari fiscal amb els terminis del teu país: a mida.',
        'Llista de comprovació abans de presentar cada impost.',
        'Avui està fet per a Andorra; a la proposta et diem què cal per al teu país.',
      ]),
      juridico: { 0: 'Vigilància del butlletí oficial del teu país: a mida.', 5: 'Assessor sobre la llei del teu país amb IA a la teva instal·lació: a mida.' },
      pbc: { 4: 'Comunicacions a la unitat d’intel·ligència financera del teu país: a mida.' },
    },
  },
  en: {
    ES: {
      base: { 1: 'Accounting with the Spanish SME chart of accounts (PGC; coming very soon) and checks against your previous program.' },
      compras: { 1: 'The supplier is created automatically if new, with no duplicates by NIF or IBAN.' },
      ventas_crm: { 2: 'Invoices with VAT, VeriFactu and e-invoicing: coming very soon.' },
      rrhh: {
        0: 'Employee file and contracts; Social Security registration coming very soon.',
        1: 'Spanish payroll with BOE collective agreements and IRPF withholding: coming very soon.',
      },
      fiscal: fiscal([
        'VAT drafts (303 and 390) reconciled with invoices: coming very soon.',
        'Withholdings (111 and 115) and corporate tax (200): coming very soon.',
        'Information returns 347 and 349: coming very soon.',
        'AEAT tax calendar with a reminder before each deadline: coming very soon.',
        'Checklist before filing each tax.',
      ]),
      juridico: { 0: 'Monitoring of the BOE: bespoke.', 5: 'Advisor on Spanish law with AI on your installation: bespoke.' },
      pbc: { 4: 'Reports to SEPBLAC: bespoke.' },
    },
    OTROS: {
      base: { 1: 'Accounting with your country’s chart of accounts: bespoke adaptation.' },
      compras: { 1: 'The supplier is created automatically if new, with no duplicates by tax ID or IBAN.' },
      ventas_crm: { 2: 'Invoices with your country’s tax and format: bespoke adaptation.' },
      rrhh: {
        0: 'Employee file and contracts; social security registration in your country, bespoke.',
        1: 'Payroll under your country’s law: bespoke.',
      },
      fiscal: fiscal([
        'Your country’s taxes (VAT, corporate tax and returns): bespoke adaptation.',
        'Your tax authority’s forms: bespoke.',
        'Tax calendar with your country’s deadlines: bespoke.',
        'Checklist before filing each tax.',
        'Today it is built for Andorra; the proposal tells you what your country needs.',
      ]),
      juridico: { 0: 'Monitoring of your country’s official gazette: bespoke.', 5: 'Advisor on your country’s law with AI on your installation: bespoke.' },
      pbc: { 4: 'Reports to your country’s financial intelligence unit: bespoke.' },
    },
  },
  fr: {
    ES: {
      base: { 1: 'Comptabilité avec le plan comptable espagnol des PME (PGC ; en développement imminent) et contrôle par rapport à votre ancien logiciel.' },
      compras: { 1: 'Le fournisseur est créé tout seul s’il n’existe pas, sans doublons par NIF ou IBAN.' },
      ventas_crm: { 2: 'Factures avec TVA, VeriFactu et facture électronique : en développement imminent.' },
      rrhh: {
        0: 'Fiche et contrats ; l’affiliation à la Sécurité sociale espagnole, en développement imminent.',
        1: 'Paie espagnole avec les conventions du BOE et la retenue de l’IRPF : en développement imminent.',
      },
      fiscal: fiscal([
        'Brouillons de TVA (303 et 390) rapprochés des factures : en développement imminent.',
        'Retenues (111 et 115) et impôt sur les sociétés (200) : en développement imminent.',
        'Déclarations informatives 347 et 349 : en développement imminent.',
        'Calendrier fiscal de l’AEAT avec rappel avant chaque échéance : en développement imminent.',
        'Liste de contrôle avant de déposer chaque impôt.',
      ]),
      juridico: { 0: 'Veille du BOE : sur mesure.', 5: 'Conseiller sur le droit espagnol avec une IA dans votre installation : sur mesure.' },
      pbc: { 4: 'Déclarations au SEPBLAC : sur mesure.' },
    },
    OTROS: {
      base: { 1: 'Comptabilité avec le plan comptable de votre pays : adaptation sur mesure.' },
      compras: { 1: 'Le fournisseur est créé tout seul s’il n’existe pas, sans doublons par numéro fiscal ou IBAN.' },
      ventas_crm: { 2: 'Factures avec la taxe et le format de votre pays : adaptation sur mesure.' },
      rrhh: {
        0: 'Fiche et contrats ; l’affiliation à la sécurité sociale de votre pays, sur mesure.',
        1: 'Paie selon la loi de votre pays : sur mesure.',
      },
      fiscal: fiscal([
        'Les impôts de votre pays (TVA, sociétés et déclarations) : adaptation sur mesure.',
        'Les formulaires de votre administration : sur mesure.',
        'Calendrier fiscal avec les échéances de votre pays : sur mesure.',
        'Liste de contrôle avant de déposer chaque impôt.',
        'Aujourd’hui, c’est conçu pour Andorre ; la proposition vous dit ce qu’il faut pour votre pays.',
      ]),
      juridico: { 0: 'Veille du journal officiel de votre pays : sur mesure.', 5: 'Conseiller sur le droit de votre pays avec une IA dans votre installation : sur mesure.' },
      pbc: { 4: 'Déclarations à la cellule de renseignement financier de votre pays : sur mesure.' },
    },
  },
  pt: {
    ES: {
      base: { 1: 'Contabilidade com o plano de contas espanhol para PME (PGC; em desenvolvimento iminente) e verificação com o seu programa anterior.' },
      compras: { 1: 'O fornecedor é criado sozinho se não existir, sem duplicados por NIF ou IBAN.' },
      ventas_crm: { 2: 'Faturas com IVA, VeriFactu e fatura eletrónica: em desenvolvimento iminente.' },
      rrhh: {
        0: 'Ficha e contratos; a inscrição na Segurança Social espanhola, em desenvolvimento iminente.',
        1: 'Processamento salarial espanhol com as convenções do BOE e a retenção do IRPF: em desenvolvimento iminente.',
      },
      fiscal: fiscal([
        'Rascunhos do IVA (303 e 390) conferidos com as faturas: em desenvolvimento iminente.',
        'Retenções (111 e 115) e imposto sobre sociedades (200): em desenvolvimento iminente.',
        'Declarações informativas 347 e 349: em desenvolvimento iminente.',
        'Calendário fiscal da AEAT com aviso antes de cada prazo: em desenvolvimento iminente.',
        'Lista de verificação antes de apresentar cada imposto.',
      ]),
      juridico: { 0: 'Vigilância do BOE: por medida.', 5: 'Assessor sobre a lei espanhola com IA na sua instalação: por medida.' },
      pbc: { 4: 'Comunicações ao SEPBLAC: por medida.' },
    },
    OTROS: {
      base: { 1: 'Contabilidade com o plano de contas do seu país: adaptação por medida.' },
      compras: { 1: 'O fornecedor é criado sozinho se não existir, sem duplicados por número fiscal ou IBAN.' },
      ventas_crm: { 2: 'Faturas com o imposto e o formato do seu país: adaptação por medida.' },
      rrhh: {
        0: 'Ficha e contratos; a inscrição na segurança social do seu país, por medida.',
        1: 'Processamento salarial segundo a lei do seu país: por medida.',
      },
      fiscal: fiscal([
        'Os impostos do seu país (IVA, sociedades e declarações): adaptação por medida.',
        'Os formulários da sua administração: por medida.',
        'Calendário fiscal com os prazos do seu país: por medida.',
        'Lista de verificação antes de apresentar cada imposto.',
        'Hoje está feito para Andorra; na proposta dizemos-lhe o que falta para o seu país.',
      ]),
      juridico: { 0: 'Vigilância do jornal oficial do seu país: por medida.', 5: 'Assessor sobre a lei do seu país com IA na sua instalação: por medida.' },
      pbc: { 4: 'Comunicações à unidade de informação financeira do seu país: por medida.' },
    },
  },
  it: {
    ES: {
      base: { 1: 'Contabilità con il piano dei conti spagnolo per le PMI (PGC; in sviluppo imminente) e verifica rispetto al Suo programma precedente.' },
      compras: { 1: 'Il fornitore viene creato da solo se non esiste, senza duplicati per NIF o IBAN.' },
      ventas_crm: { 2: 'Fatture con IVA, VeriFactu e fattura elettronica: in sviluppo imminente.' },
      rrhh: {
        0: 'Scheda e contratti; l’iscrizione alla Seguridad Social, in sviluppo imminente.',
        1: 'Buste paga spagnole con i contratti collettivi del BOE e la ritenuta IRPF: in sviluppo imminente.',
      },
      fiscal: fiscal([
        'Bozze IVA (303 e 390) quadrate con le fatture: in sviluppo imminente.',
        'Ritenute (111 e 115) e imposta sulle società (200): in sviluppo imminente.',
        'Dichiarazioni informative 347 e 349: in sviluppo imminente.',
        'Calendario fiscale dell’AEAT con avviso prima di ogni scadenza: in sviluppo imminente.',
        'Lista di controllo prima di presentare ogni imposta.',
      ]),
      juridico: { 0: 'Monitoraggio del BOE: su misura.', 5: 'Consulente sulla legge spagnola con IA nella Sua installazione: su misura.' },
      pbc: { 4: 'Comunicazioni al SEPBLAC: su misura.' },
    },
    OTROS: {
      base: { 1: 'Contabilità con il piano dei conti del Suo Paese: adattamento su misura.' },
      compras: { 1: 'Il fornitore viene creato da solo se non esiste, senza duplicati per codice fiscale o IBAN.' },
      ventas_crm: { 2: 'Fatture con l’imposta e il formato del Suo Paese: adattamento su misura.' },
      rrhh: {
        0: 'Scheda e contratti; l’iscrizione alla previdenza del Suo Paese, su misura.',
        1: 'Buste paga secondo la legge del Suo Paese: su misura.',
      },
      fiscal: fiscal([
        'Le imposte del Suo Paese (IVA, società e dichiarazioni): adattamento su misura.',
        'I modelli della Sua amministrazione: su misura.',
        'Calendario fiscale con le scadenze del Suo Paese: su misura.',
        'Lista di controllo prima di presentare ogni imposta.',
        'Oggi è fatto per Andorra; nella proposta Le diciamo cosa serve per il Suo Paese.',
      ]),
      juridico: { 0: 'Monitoraggio della gazzetta ufficiale del Suo Paese: su misura.', 5: 'Consulente sulla legge del Suo Paese con IA nella Sua installazione: su misura.' },
      pbc: { 4: 'Comunicazioni all’unità di informazione finanziaria del Suo Paese: su misura.' },
    },
  },
  de: {
    ES: {
      base: { 1: 'Buchhaltung mit dem spanischen KMU-Kontenrahmen (PGC; Entwicklung steht unmittelbar bevor) und Abgleich mit Ihrem bisherigen Programm.' },
      compras: { 1: 'Neue Lieferanten werden automatisch angelegt, ohne Dubletten nach NIF oder IBAN.' },
      ventas_crm: { 2: 'Rechnungen mit Mehrwertsteuer, VeriFactu und E-Rechnung: Entwicklung steht unmittelbar bevor.' },
      rrhh: {
        0: 'Personalakte und Verträge; Anmeldung bei der spanischen Sozialversicherung: Entwicklung steht unmittelbar bevor.',
        1: 'Spanische Lohnabrechnung mit Tarifverträgen aus dem BOE und IRPF-Einbehalt: Entwicklung steht unmittelbar bevor.',
      },
      fiscal: fiscal([
        'Entwürfe der Umsatzsteuer (303 und 390), abgeglichen mit den Rechnungen: Entwicklung steht unmittelbar bevor.',
        'Einbehalte (111 und 115) und Körperschaftsteuer (200): Entwicklung steht unmittelbar bevor.',
        'Meldungen 347 und 349: Entwicklung steht unmittelbar bevor.',
        'Steuerkalender der AEAT mit Erinnerung vor jeder Frist: Entwicklung steht unmittelbar bevor.',
        'Checkliste vor jeder Steuererklärung.',
      ]),
      juridico: { 0: 'Beobachtung des BOE: individuell.', 5: 'Berater zum spanischen Recht mit KI in Ihrer Installation: individuell.' },
      pbc: { 4: 'Meldungen an den SEPBLAC: individuell.' },
    },
    OTROS: {
      base: { 1: 'Buchhaltung mit dem Kontenrahmen Ihres Landes: individuelle Anpassung.' },
      compras: { 1: 'Neue Lieferanten werden automatisch angelegt, ohne Dubletten nach Steuernummer oder IBAN.' },
      ventas_crm: { 2: 'Rechnungen mit der Steuer und dem Format Ihres Landes: individuelle Anpassung.' },
      rrhh: {
        0: 'Personalakte und Verträge; Anmeldung bei der Sozialversicherung Ihres Landes: individuell.',
        1: 'Lohnabrechnung nach dem Recht Ihres Landes: individuell.',
      },
      fiscal: fiscal([
        'Die Steuern Ihres Landes (Umsatzsteuer, Körperschaftsteuer und Meldungen): individuelle Anpassung.',
        'Die Formulare Ihrer Steuerverwaltung: individuell.',
        'Steuerkalender mit den Fristen Ihres Landes: individuell.',
        'Checkliste vor jeder Steuererklärung.',
        'Heute ist es für Andorra gebaut; im Angebot sagen wir Ihnen, was Ihr Land braucht.',
      ]),
      juridico: { 0: 'Beobachtung des Amtsblatts Ihres Landes: individuell.', 5: 'Berater zum Recht Ihres Landes mit KI in Ihrer Installation: individuell.' },
      pbc: { 4: 'Meldungen an die zentrale Meldestelle Ihres Landes: individuell.' },
    },
  },
};

/** Los puntos de una opción para un país: los de Andorra con los cambios del país. */
export function puntosIncluye(idioma: Idioma, pais: Pais, clave: ClaveIncluye): readonly string[] {
  return aplicaCambiosPais(INCLUYE[idioma].puntos[clave], CAMBIOS_PAIS[idioma], pais, clave);
}
