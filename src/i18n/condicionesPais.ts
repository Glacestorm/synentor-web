// Las condiciones que enseña la calculadora según el país (estudio de jurisdicciones, 16/12/2026; MUESTRA sin publicar).
// Los datos (días, índice, impuesto) salen de src/lib/precios/condicionesPais.ts; aquí solo el texto, en los 7 idiomas.
// Mismas claves en todos los idiomas (lo vigila pruebas/condiciones-pais.test.ts).
import type { Idioma } from './idiomas';
import type { Impuesto, Indice } from '../lib/precios/condicionesPais';

export interface TextosCondicionesPais {
  titulo: string;
  tituloFuera: string;
  revisionMensual: string;
  anualTacita: string;
  anualFirma: string;
  mensual: string;
  revisionAndorra: string;
  revision: string;
  indices: Record<Indice, string>;
  impuestos: Record<Impuesto, string>;
  cambioProveedor: string;
  adelantado: string;
  nota: string;
}

export const CONDICIONES_PAIS: Record<Idioma, TextosCondicionesPais> = {
  es: {
    titulo: 'Condiciones en {pais}',
    tituloFuera: 'Condiciones fuera de la UE y de Suiza',
    revisionMensual: 'Una vez al año podemos revisar el precio, como mucho {indice} y nunca más del {tope}. Te lo decimos {dias} días antes y te puedes dar de baja cuando quieras.',
    anualTacita: 'Pago anual: compromiso de {meses} meses, que se renueva solo cada año; para no renovar, avisa {dias} días antes.',
    anualFirma:
      'Pago anual: compromiso de {meses} meses. La renovación automática se firma aparte con firma electrónica (artículo 1341 del Código Civil italiano); sin esa firma, el contrato acaba a los {meses} meses.',
    mensual: 'Pago mensual (+{recargo}): sin permanencia; baja con {dias} días de aviso.',
    revisionAndorra: 'En cada renovación, la cuota se actualiza con {indice} de los 12 meses anteriores, con un máximo del {tope}; te lo decimos {dias} días antes.',
    revision:
      'En cada renovación podemos revisar el precio, como mucho {indice} y nunca más del {tope}. Te lo decimos {dias} días antes: si no te encaja, no renuevas y no pagas nada más.',
    indices: {
      'ipc-ad': 'el IPC de Andorra',
      ipca: 'la variación del IPCA de tu país (Eurostat)',
      syntec: 'la variación del índice Syntec',
      'ipc-de': 'la variación del IPC alemán (Destatis)',
      'ipc-ch': 'la variación del IPC suizo (OFS)',
    },
    impuestos: {
      igi: 'Precios sin IGI: en la factura se añade el {igi}.',
      'inversion-ue': 'Sin IVA: inversión del sujeto pasivo (Directiva 2006/112/CE, artículo 196); tu empresa declara el IVA. Hace falta un número de IVA válido en VIES.',
      'adquisicion-ch': 'Sin IVA suizo: tu empresa lo declara como impuesto sobre las adquisiciones. Hace falta tu número IDE inscrito en el IVA.',
      propuesta: 'El impuesto y el contrato van en la propuesta.',
    },
    cambioProveedor: 'Alojado por Synentor: puedes cambiar de proveedor con {meses} meses de aviso (Reglamento de Datos de la UE); lo ya pagado del año no se devuelve.',
    adelantado: 'Se paga por adelantado: el año entero con pago anual, cada mes con pago mensual.',
    nota: 'Solo para empresas y profesionales. Contrato con ley andorrana; el contrato que firmas es el que manda.',
  },
  ca: {
    titulo: 'Condicions a {pais}',
    tituloFuera: 'Condicions fora de la UE i de Suïssa',
    revisionMensual: 'Un cop l’any podem revisar el preu, com a molt {indice} i mai més del {tope}. T’ho diem {dias} dies abans i et pots donar de baixa quan vulguis.',
    anualTacita: 'Pagament anual: compromís de {meses} mesos, que es renova sol cada any; per no renovar, avisa {dias} dies abans.',
    anualFirma:
      'Pagament anual: compromís de {meses} mesos. La renovació automàtica se signa a part amb signatura electrònica (article 1341 del Codi civil italià); sense aquesta signatura, el contracte acaba als {meses} mesos.',
    mensual: 'Pagament mensual (+{recargo}): sense permanència; baixa amb {dias} dies d’avís.',
    revisionAndorra: 'A cada renovació, la quota s’actualitza amb {indice} dels 12 mesos anteriors, amb un màxim del {tope}; t’ho diem {dias} dies abans.',
    revision:
      'A cada renovació podem revisar el preu, com a molt {indice} i mai més del {tope}. T’ho diem {dias} dies abans: si no et va bé, no renoves i no pagues res més.',
    indices: {
      'ipc-ad': 'l’IPC d’Andorra',
      ipca: 'la variació de l’IPCH del teu país (Eurostat)',
      syntec: 'la variació de l’índex Syntec',
      'ipc-de': 'la variació de l’IPC alemany (Destatis)',
      'ipc-ch': 'la variació de l’IPC suís (OFS)',
    },
    impuestos: {
      igi: 'Preus sense IGI: a la factura s’hi afegeix el {igi}.',
      'inversion-ue': 'Sense IVA: inversió del subjecte passiu (Directiva 2006/112/CE, article 196); la teva empresa declara l’IVA. Cal un número d’IVA vàlid a VIES.',
      'adquisicion-ch': 'Sense IVA suís: la teva empresa el declara com a impost sobre les adquisicions. Cal el teu número IDE inscrit a l’IVA.',
      propuesta: 'L’impost i el contracte van a la proposta.',
    },
    cambioProveedor: 'Allotjat per Synentor: pots canviar de proveïdor amb {meses} mesos d’avís (Reglament de Dades de la UE); el que ja s’ha pagat de l’any no es retorna.',
    adelantado: 'Es paga per avançat: l’any sencer amb pagament anual, cada mes amb pagament mensual.',
    nota: 'Només per a empreses i professionals. Contracte amb llei andorrana; el contracte que signes és el que mana.',
  },
  en: {
    titulo: 'Terms in {pais}',
    tituloFuera: 'Terms outside the EU and Switzerland',
    revisionMensual: 'Once a year we may review the price, at most by {indice} and never more than {tope}. We tell you {dias} days in advance and you can cancel whenever you like.',
    anualTacita: 'Annual payment: a {meses}-month commitment that renews automatically each year; to stop renewal, give {dias} days’ notice.',
    anualFirma:
      'Annual payment: a {meses}-month commitment. Automatic renewal is signed separately with an electronic signature (article 1341 of the Italian Civil Code); without that signature, the contract ends after {meses} months.',
    mensual: 'Monthly payment (+{recargo}): no minimum term; cancel with {dias} days’ notice.',
    revisionAndorra: 'At each renewal, the fee is updated by {indice} for the previous 12 months, capped at {tope}; we tell you {dias} days in advance.',
    revision:
      'At each renewal we may review the price, at most by {indice} and never more than {tope}. We tell you {dias} days in advance: if it does not suit you, you do not renew and pay nothing more.',
    indices: {
      'ipc-ad': 'Andorra’s CPI',
      ipca: 'the change in your country’s HICP (Eurostat)',
      syntec: 'the change in the Syntec index',
      'ipc-de': 'the change in German CPI (Destatis)',
      'ipc-ch': 'the change in Swiss CPI (FSO)',
    },
    impuestos: {
      igi: 'Prices exclude IGI: {igi} is added on the invoice.',
      'inversion-ue': 'No VAT: reverse charge (Directive 2006/112/EC, article 196); your company accounts for the VAT. A VAT number valid in VIES is required.',
      'adquisicion-ch': 'No Swiss VAT: your company declares it as acquisition tax. Your VAT-registered UID number is required.',
      propuesta: 'Tax and contract are set out in the proposal.',
    },
    cambioProveedor: 'Hosted by Synentor: you can switch provider with {meses} months’ notice (EU Data Act); what has already been paid for the year is not refunded.',
    adelantado: 'Paid in advance: the whole year with annual payment, each month with monthly payment.',
    nota: 'For businesses and professionals only. Contract under Andorran law; the contract you sign prevails.',
  },
  fr: {
    titulo: 'Conditions en {pais}',
    tituloFuera: 'Conditions hors de l’UE et de la Suisse',
    revisionMensual: 'Une fois par an, nous pouvons réviser le prix, au plus selon {indice} et jamais plus de {tope}. Nous vous prévenons {dias} jours avant et vous pouvez résilier quand vous voulez.',
    anualTacita: 'Paiement annuel : engagement de {meses} mois, renouvelé automatiquement chaque année ; pour ne pas renouveler, prévenez {dias} jours avant.',
    anualFirma:
      'Paiement annuel : engagement de {meses} mois. Le renouvellement automatique se signe à part avec une signature électronique (article 1341 du Code civil italien) ; sans cette signature, le contrat prend fin au bout de {meses} mois.',
    mensual: 'Paiement mensuel (+{recargo}) : sans engagement ; résiliation avec {dias} jours de préavis.',
    revisionAndorra: 'À chaque renouvellement, l’abonnement est actualisé selon {indice} des 12 mois précédents, dans la limite de {tope} ; nous vous prévenons {dias} jours avant.',
    revision:
      'À chaque renouvellement, nous pouvons réviser le prix, au plus selon {indice} et jamais plus de {tope}. Nous vous prévenons {dias} jours avant : si cela ne vous convient pas, vous ne renouvelez pas et ne payez rien de plus.',
    indices: {
      'ipc-ad': 'l’IPC d’Andorre',
      ipca: 'la variation de l’IPCH de votre pays (Eurostat)',
      syntec: 'la variation de l’indice Syntec',
      'ipc-de': 'la variation de l’IPC allemand (Destatis)',
      'ipc-ch': 'la variation de l’IPC suisse (OFS)',
    },
    impuestos: {
      igi: 'Prix hors IGI : {igi} est ajouté sur la facture.',
      'inversion-ue': 'Sans TVA : autoliquidation (directive 2006/112/CE, article 196) ; votre entreprise déclare la TVA. Un numéro de TVA valide dans VIES est nécessaire.',
      'adquisicion-ch': 'Sans TVA suisse : votre entreprise la déclare au titre de l’impôt sur les acquisitions. Votre numéro IDE inscrit à la TVA est nécessaire.',
      propuesta: 'La taxe et le contrat figurent dans la proposition.',
    },
    cambioProveedor: 'Hébergé par Synentor : vous pouvez changer de prestataire avec {meses} mois de préavis (règlement européen sur les données) ; ce qui a déjà été payé pour l’année n’est pas remboursé.',
    adelantado: 'Paiement d’avance : l’année entière en paiement annuel, chaque mois en paiement mensuel.',
    nota: 'Réservé aux entreprises et aux professionnels. Contrat soumis au droit andorran ; le contrat signé fait foi.',
  },
  pt: {
    titulo: 'Condições em {pais}',
    tituloFuera: 'Condições fora da UE e da Suíça',
    revisionMensual: 'Uma vez por ano podemos rever o preço, no máximo {indice} e nunca mais de {tope}. Avisamos {dias} dias antes e pode cancelar quando quiser.',
    anualTacita: 'Pagamento anual: compromisso de {meses} meses, renovado automaticamente todos os anos; para não renovar, avise {dias} dias antes.',
    anualFirma:
      'Pagamento anual: compromisso de {meses} meses. A renovação automática assina-se à parte com assinatura eletrónica (artigo 1341 do Código Civil italiano); sem essa assinatura, o contrato termina aos {meses} meses.',
    mensual: 'Pagamento mensal (+{recargo}): sem fidelização; cancelamento com {dias} dias de aviso.',
    revisionAndorra: 'Em cada renovação, a mensalidade é atualizada com {indice} dos 12 meses anteriores, até um máximo de {tope}; avisamos {dias} dias antes.',
    revision:
      'Em cada renovação podemos rever o preço, no máximo {indice} e nunca mais de {tope}. Avisamos {dias} dias antes: se não lhe convier, não renova e não paga mais nada.',
    indices: {
      'ipc-ad': 'o IPC de Andorra',
      ipca: 'a variação do IHPC do seu país (Eurostat)',
      syntec: 'a variação do índice Syntec',
      'ipc-de': 'a variação do IPC alemão (Destatis)',
      'ipc-ch': 'a variação do IPC suíço (OFS)',
    },
    impuestos: {
      igi: 'Preços sem IGI: na fatura acresce {igi}.',
      'inversion-ue': 'Sem IVA: autoliquidação (Diretiva 2006/112/CE, artigo 196); a sua empresa declara o IVA. É necessário um número de IVA válido no VIES.',
      'adquisicion-ch': 'Sem IVA suíço: a sua empresa declara-o como imposto sobre as aquisições. É necessário o seu número IDE inscrito no IVA.',
      propuesta: 'O imposto e o contrato vão na proposta.',
    },
    cambioProveedor: 'Alojado pela Synentor: pode mudar de fornecedor com {meses} meses de aviso (Regulamento dos Dados da UE); o que já foi pago do ano não é devolvido.',
    adelantado: 'Paga-se antecipadamente: o ano inteiro com pagamento anual, cada mês com pagamento mensal.',
    nota: 'Apenas para empresas e profissionais. Contrato com lei andorrana; prevalece o contrato que assina.',
  },
  it: {
    titulo: 'Condizioni in {pais}',
    tituloFuera: 'Condizioni fuori dall’UE e dalla Svizzera',
    revisionMensual: 'Una volta all’anno possiamo rivedere il prezzo, al massimo secondo {indice} e mai oltre il {tope}. Glielo diciamo {dias} giorni prima e può disdire quando vuole.',
    anualTacita: 'Pagamento annuale: impegno di {meses} mesi, rinnovato automaticamente ogni anno; per non rinnovare, avvisi {dias} giorni prima.',
    anualFirma:
      'Pagamento annuale: impegno di {meses} mesi. Il rinnovo automatico si firma a parte con firma elettronica (articolo 1341 del Codice civile); senza questa firma, il contratto termina dopo {meses} mesi.',
    mensual: 'Pagamento mensile (+{recargo}): senza vincolo; disdetta con {dias} giorni di preavviso.',
    revisionAndorra: 'A ogni rinnovo, il canone si aggiorna con {indice} dei 12 mesi precedenti, fino a un massimo del {tope}; Glielo diciamo {dias} giorni prima.',
    revision:
      'A ogni rinnovo possiamo rivedere il prezzo, al massimo secondo {indice} e mai oltre il {tope}. Glielo diciamo {dias} giorni prima: se non Le va bene, non rinnova e non paga altro.',
    indices: {
      'ipc-ad': 'l’indice dei prezzi al consumo di Andorra',
      ipca: 'la variazione dell’IPCA del Suo Paese (Eurostat)',
      syntec: 'la variazione dell’indice Syntec',
      'ipc-de': 'la variazione dell’indice dei prezzi tedesco (Destatis)',
      'ipc-ch': 'la variazione dell’indice dei prezzi svizzero (UST)',
    },
    impuestos: {
      igi: 'Prezzi senza IGI: in fattura si aggiunge il {igi}.',
      'inversion-ue': 'Senza IVA: inversione contabile (direttiva 2006/112/CE, articolo 196); la Sua azienda dichiara l’IVA. Serve una partita IVA valida in VIES.',
      'adquisicion-ch': 'Senza IVA svizzera: la Sua azienda la dichiara come imposta sull’acquisto. Serve il Suo numero IDI iscritto all’IVA.',
      propuesta: 'Imposta e contratto sono nella proposta.',
    },
    cambioProveedor: 'Ospitato da Synentor: può cambiare fornitore con {meses} mesi di preavviso (regolamento UE sui dati); quanto già pagato per l’anno non viene rimborsato.',
    adelantado: 'Si paga in anticipo: l’anno intero con pagamento annuale, ogni mese con pagamento mensile.',
    nota: 'Solo per imprese e professionisti. Contratto regolato dalla legge andorrana; fa fede il contratto firmato.',
  },
  de: {
    titulo: 'Bedingungen in {pais}',
    tituloFuera: 'Bedingungen außerhalb der EU und der Schweiz',
    revisionMensual: 'Einmal im Jahr können wir den Preis überprüfen, höchstens um {indice} und nie mehr als {tope}. Wir sagen es Ihnen {dias} Tage vorher, und Sie können jederzeit kündigen.',
    anualTacita: 'Jährliche Zahlung: {meses} Monate Laufzeit, die sich jedes Jahr automatisch verlängert; wer nicht verlängern will, kündigt {dias} Tage vorher.',
    anualFirma:
      'Jährliche Zahlung: {meses} Monate Laufzeit. Die automatische Verlängerung wird gesondert elektronisch unterschrieben (Artikel 1341 des italienischen Zivilgesetzbuchs); ohne diese Unterschrift endet der Vertrag nach {meses} Monaten.',
    mensual: 'Monatliche Zahlung (+{recargo}): ohne Mindestlaufzeit; Kündigung mit {dias} Tagen Frist.',
    revisionAndorra: 'Bei jeder Verlängerung wird die Gebühr an {indice} der letzten 12 Monate angepasst, höchstens um {tope}; wir sagen es Ihnen {dias} Tage vorher.',
    revision:
      'Bei jeder Verlängerung können wir den Preis überprüfen, höchstens um {indice} und nie mehr als {tope}. Wir sagen es Ihnen {dias} Tage vorher: Passt es Ihnen nicht, verlängern Sie nicht und zahlen nichts weiter.',
    indices: {
      'ipc-ad': 'den Verbraucherpreisindex Andorras',
      ipca: 'die Veränderung des HVPI Ihres Landes (Eurostat)',
      syntec: 'die Veränderung des Syntec-Index',
      'ipc-de': 'die Veränderung des deutschen Verbraucherpreisindex (Destatis)',
      'ipc-ch': 'die Veränderung des Schweizer Landesindex der Konsumentenpreise (BFS)',
    },
    impuestos: {
      igi: 'Preise ohne IGI: Auf der Rechnung kommen {igi} hinzu.',
      'inversion-ue': 'Ohne Mehrwertsteuer: Steuerschuldnerschaft des Leistungsempfängers (Richtlinie 2006/112/EG, Artikel 196); Ihr Unternehmen meldet die Steuer. Eine in VIES gültige USt-IdNr. ist nötig.',
      'adquisicion-ch': 'Ohne Schweizer Mehrwertsteuer: Ihr Unternehmen rechnet sie als Bezugsteuer ab. Ihre im MWST-Register eingetragene UID ist nötig.',
      propuesta: 'Steuer und Vertrag stehen im Angebot.',
    },
    cambioProveedor: 'Von Synentor gehostet: Sie können den Anbieter mit {meses} Monaten Frist wechseln (EU-Datenverordnung); bereits für das Jahr Bezahltes wird nicht erstattet.',
    adelantado: 'Zahlung im Voraus: das ganze Jahr bei jährlicher Zahlung, jeden Monat bei monatlicher Zahlung.',
    nota: 'Nur für Unternehmen und Selbstständige. Vertrag nach andorranischem Recht; maßgeblich ist der unterschriebene Vertrag.',
  },
};
