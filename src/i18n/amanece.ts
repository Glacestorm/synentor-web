// La portada que amanece (gerencia, 28/12/2026): un mensaje para cada tramo del día en Andorra, y los textos de su reloj.
// Cada mensaje repite algo que la web ya dice de lo que el programa hace hoy (§6 del diseño): nada nuevo que prometer.
// El orden es el de TRAMOS (src/lib/amanece.ts): desde las 5, las 9, las 13, las 18 y las 22 h.
import type { Idioma } from './idiomas';

export interface Mensaje {
  /** El titular, en dos líneas. */
  t: [string, string];
  d: string;
}
export interface TextosAmanece {
  mensajes: [Mensaje, Mensaje, Mensaje, Mensaje, Mensaje];
  hora: string;
  ahora: string;
  enAndorra: string;
  verDia: string;
  parar: string;
  volver: string;
  conectaTitulo: string;
}

export const AMANECE: Record<Idioma, TextosAmanece> = {
  ca: {
    mensajes: [
      { t: ['Un sol llum encès:', 'el d’un obrador.'], d: 'Allà va néixer Synentor. No a Silicon Valley.' },
      { t: ['La factura arriba.', 'I es llegeix sola.'], d: 'Entra per correu o en una carpeta. Tu només la revises.' },
      { t: ['La nòmina d’aquí,', 'amb les normes d’aquí.'], d: 'CASS i IRPF andorrà ja calculats, i tot connectat amb la comptabilitat.' },
      { t: ['El preu, a la vista.', 'Abans de la reunió.'], d: 'Tria els mòduls i veuràs la quota al mes, sense donar el teu correu.' },
      { t: ['Tanca la botiga.', 'I també la paperassa.'], d: 'T’ensenyem com en mitja hora.' },
    ],
    hora: 'Hora del dia a Andorra',
    ahora: 'ara a Andorra',
    enAndorra: 'a Andorra',
    verDia: 'Veure el dia sencer',
    parar: 'Atura',
    volver: 'Torna a ara',
    conectaTitulo: 'Tot connectat, en un sol lloc',
  },
  es: {
    mensajes: [
      { t: ['Una sola luz encendida:', 'la de un obrador.'], d: 'Ahí nació Synentor. No en Silicon Valley.' },
      { t: ['La factura llega.', 'Y se lee sola.'], d: 'Entra por correo o en una carpeta. Tú solo la revisas.' },
      { t: ['La nómina de aquí,', 'con las normas de aquí.'], d: 'CASS e IRPF andorrano ya calculados, y todo conectado con la contabilidad.' },
      { t: ['El precio, a la vista.', 'Antes de la reunión.'], d: 'Elige los módulos y ve tu cuota al mes, sin dar tu correo.' },
      { t: ['Cierra la tienda.', 'También el papeleo.'], d: 'Te enseñamos cómo en media hora.' },
    ],
    hora: 'Hora del día en Andorra',
    ahora: 'ahora en Andorra',
    enAndorra: 'en Andorra',
    verDia: 'Ver el día entero',
    parar: 'Parar',
    volver: 'Volver a ahora',
    conectaTitulo: 'Todo conectado, en un solo lugar',
  },
  en: {
    mensajes: [
      { t: ['A single light on:', 'the bakery’s.'], d: 'That is where Synentor was born. Not in Silicon Valley.' },
      { t: ['The invoice arrives.', 'And reads itself.'], d: 'It comes in by email or in a folder. You just check it.' },
      { t: ['Andorran payroll,', 'by Andorran rules.'], d: 'CASS and Andorran income tax already worked out, all connected to your accounts.' },
      { t: ['The price, in plain sight.', 'Before the meeting.'], d: 'Choose your modules and see your monthly fee, without giving your email.' },
      { t: ['Close the shop.', 'And the paperwork.'], d: 'We’ll show you how in half an hour.' },
    ],
    hora: 'Time of day in Andorra',
    ahora: 'now in Andorra',
    enAndorra: 'in Andorra',
    verDia: 'Watch the whole day',
    parar: 'Stop',
    volver: 'Back to now',
    conectaTitulo: 'Everything connected, in one place',
  },
  fr: {
    mensajes: [
      { t: ['Une seule lumière allumée :', 'celle d’un fournil.'], d: 'C’est là que Synentor est né. Pas dans la Silicon Valley.' },
      { t: ['La facture arrive.', 'Et se lit toute seule.'], d: 'Elle entre par courriel ou dans un dossier. Vous n’avez qu’à la vérifier.' },
      { t: ['La paie d’Andorre,', 'avec les règles d’Andorre.'], d: 'CASS et impôt sur le revenu andorran déjà calculés, et tout relié à la comptabilité.' },
      { t: ['Le prix, affiché.', 'Avant la réunion.'], d: 'Choisissez les modules et voyez votre tarif mensuel, sans donner votre courriel.' },
      { t: ['Fermez la boutique.', 'Et la paperasse aussi.'], d: 'Nous vous montrons comment en une demi-heure.' },
    ],
    hora: 'Heure de la journée en Andorre',
    ahora: 'maintenant en Andorre',
    enAndorra: 'en Andorre',
    verDia: 'Voir toute la journée',
    parar: 'Arrêter',
    volver: 'Revenir à maintenant',
    conectaTitulo: 'Tout est relié, au même endroit',
  },
  pt: {
    mensajes: [
      { t: ['Uma só luz acesa:', 'a de uma padaria.'], d: 'Foi aí que nasceu a Synentor. Não em Silicon Valley.' },
      { t: ['A fatura chega.', 'E lê-se sozinha.'], d: 'Entra por correio eletrónico ou numa pasta. Só tem de a rever.' },
      { t: ['Os salários de Andorra,', 'com as regras de Andorra.'], d: 'CASS e IRPF andorrano já calculados, e tudo ligado à contabilidade.' },
      { t: ['O preço, à vista.', 'Antes da reunião.'], d: 'Escolha os módulos e veja a sua mensalidade, sem dar o seu e-mail.' },
      { t: ['Feche a loja.', 'E a papelada também.'], d: 'Mostramos-lhe como em meia hora.' },
    ],
    hora: 'Hora do dia em Andorra',
    ahora: 'agora em Andorra',
    enAndorra: 'em Andorra',
    verDia: 'Ver o dia inteiro',
    parar: 'Parar',
    volver: 'Voltar a agora',
    conectaTitulo: 'Tudo ligado, num só lugar',
  },
  it: {
    mensajes: [
      { t: ['Una sola luce accesa:', 'quella di un forno.'], d: 'È lì che è nata Synentor. Non nella Silicon Valley.' },
      { t: ['La fattura arriva.', 'E si legge da sola.'], d: 'Entra per e-mail o in una cartella. Lei deve solo controllarla.' },
      { t: ['Le buste paga di Andorra,', 'con le regole di Andorra.'], d: 'CASS e IRPF andorrano già calcolati, e tutto collegato alla contabilità.' },
      { t: ['Il prezzo, in vista.', 'Prima della riunione.'], d: 'Scelga i moduli e veda il canone mensile, senza dare la Sua e-mail.' },
      { t: ['Chiuda il negozio.', 'E anche le scartoffie.'], d: 'Le mostriamo come in mezz’ora.' },
    ],
    hora: 'Ora del giorno ad Andorra',
    ahora: 'adesso ad Andorra',
    enAndorra: 'ad Andorra',
    verDia: 'Guarda tutta la giornata',
    parar: 'Ferma',
    volver: 'Torna ad adesso',
    conectaTitulo: 'Tutto collegato, in un unico posto',
  },
  de: {
    mensajes: [
      { t: ['Ein einziges Licht brennt:', 'das einer Backstube.'], d: 'Dort ist Synentor entstanden. Nicht im Silicon Valley.' },
      { t: ['Die Rechnung kommt.', 'Und liest sich selbst.'], d: 'Per E-Mail oder in einem Ordner. Sie prüfen sie nur noch.' },
      { t: ['Löhne in Andorra,', 'nach Andorras Regeln.'], d: 'CASS und andorranische Einkommensteuer schon berechnet, alles mit der Buchhaltung verbunden.' },
      { t: ['Der Preis, offen gezeigt.', 'Vor dem Gespräch.'], d: 'Module wählen und die Monatsgebühr sehen, ohne E-Mail-Adresse.' },
      { t: ['Schließen Sie den Laden.', 'Und den Papierkram.'], d: 'Wir zeigen Ihnen in einer halben Stunde, wie das geht.' },
    ],
    hora: 'Tageszeit in Andorra',
    ahora: 'jetzt in Andorra',
    enAndorra: 'in Andorra',
    verDia: 'Den ganzen Tag ansehen',
    parar: 'Anhalten',
    volver: 'Zurück zu jetzt',
    conectaTitulo: 'Alles verbunden, an einem Ort',
  },
};
