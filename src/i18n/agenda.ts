// Textos de la agenda de demostraciones, en catalán y castellano (gerencia, 23/12/2026). Lo común con el formulario de
// Contacto (nombre, correo, consentimiento…) sale de sus textos.
import { ruta, type Idioma } from './idiomas';
import { AGENDA } from '../datos/agenda';

export const IDIOMAS_AGENDA = ['ca', 'es'] as const satisfies readonly Idioma[];
export type IdiomaAgenda = (typeof IDIOMAS_AGENDA)[number];
export const tieneAgenda = (i: Idioma): i is IdiomaAgenda => (IDIOMAS_AGENDA as readonly string[]).includes(i);
export const TRAMO_AGENDA: Record<IdiomaAgenda, string> = { ca: 'reserva-demostracio', es: 'reserva-demostracion' };
export const rutaAgenda = (i: IdiomaAgenda) => `/${i}/${TRAMO_AGENDA[i]}/`;

/** Adónde lleva «Pide una demostración»: a la agenda cuando esté encendida y exista en ese idioma; si no, a Contacto. */
export const enlaceDemostracion = (i: Idioma, activa: boolean = AGENDA.activa) =>
  activa && tieneAgenda(i) ? rutaAgenda(i) : `${ruta('contacto', i)}?asunto=demostracion`;

const es = {
  titulo: 'Reserva tu demostración · Synentor',
  descripcion: 'Elige el día y la hora de tu demostración de Synentor: media hora por videollamada, con el programa delante y tus preguntas.',
  encabezado: 'Reserva tu demostración',
  entrada: 'Elige el día y la hora. Media hora por videollamada, con el programa delante y tus preguntas.',
  nombre: 'Demostración de Synentor',
  datos: ['{minutos} minutos', 'Videollamada por Teams', 'Hora de Andorra'],
  eleccion: 'Tu elección',
  de: '{inicio} a {fin}',
  cargando: 'Buscando las horas libres…',
  anterior: 'Mes anterior',
  siguiente: 'Mes siguiente',
  elige: 'Elige un día',
  confirmar: 'Confirmar la reserva',
  consentimiento: 'He leído la {politica} y acepto que uséis estos datos para esta cita.',
  confirmando: 'Reservando…',
  hecho: 'Reservada',
  hechoTexto: '{dia}, de {inicio} a {fin} (hora de Andorra). Te llegará una invitación con el enlace de la videollamada a {correo}. Si no la ves, mira en el correo no deseado.',
  otra: '¿No te va bien ninguna hora? {enlace} y buscamos otra.',
  otraEnlace: 'Escríbenos',
  errores: {
    datos: 'Revisa los campos: falta algún dato obligatorio o el correo no está bien escrito.',
    robot: 'No hemos podido comprobar que eres una persona. Recarga la página e inténtalo otra vez.',
    ocupado: 'Esa hora ya no está libre. Elige otra, por favor.',
    servicio: 'No hemos podido confirmar la reserva. Antes de repetirla, mira si te ha llegado la invitación o escríbenos.',
    apagada: 'Ahora no se puede reservar desde aquí. {enlace} y te damos hora.',
    vacia: 'No quedan horas libres en los próximos días. {enlace} y buscamos una.',
  },
  cita: {
    asunto: 'Demostración de Synentor',
    texto: 'Gracias por reservar una demostración de Synentor. Es media hora por videollamada: entra con el enlace de esta invitación. Si no te va bien, recházala o contesta a este correo y buscamos otra hora.',
  },
};
export type TextosAgenda = typeof es;

const ca: TextosAgenda = {
  titulo: 'Reserva la teva demostració · Synentor',
  descripcion: 'Tria el dia i l’hora de la teva demostració de Synentor: mitja hora per videotrucada, amb el programa al davant i les teves preguntes.',
  encabezado: 'Reserva la teva demostració',
  entrada: 'Tria el dia i l’hora. Mitja hora per videotrucada, amb el programa al davant i les teves preguntes.',
  nombre: 'Demostració de Synentor',
  datos: ['{minutos} minuts', 'Videotrucada per Teams', 'Hora d’Andorra'],
  eleccion: 'La teva elecció',
  de: '{inicio} a {fin}',
  cargando: 'Buscant les hores lliures…',
  anterior: 'Mes anterior',
  siguiente: 'Mes següent',
  elige: 'Tria un dia',
  confirmar: 'Confirma la reserva',
  consentimiento: 'He llegit la {politica} i accepto que feu servir aquestes dades per a aquesta cita.',
  confirmando: 'Reservant…',
  hecho: 'Reservada',
  hechoTexto: '{dia}, de {inicio} a {fin} (hora d’Andorra). T’arribarà una invitació amb l’enllaç de la videotrucada a {correo}. Si no la veus, mira al correu brossa.',
  otra: 'No et va bé cap hora? {enlace} i en busquem una altra.',
  otraEnlace: 'Escriu-nos',
  errores: {
    datos: 'Revisa els camps: falta alguna dada obligatòria o el correu no està ben escrit.',
    robot: 'No hem pogut comprovar que ets una persona. Recarrega la pàgina i torna-ho a provar.',
    ocupado: 'Aquesta hora ja no està lliure. Tria’n una altra, si us plau.',
    servicio: 'No hem pogut confirmar la reserva. Abans de repetir-la, mira si t’ha arribat la invitació o escriu-nos.',
    apagada: 'Ara no es pot reservar des d’aquí. {enlace} i et donem hora.',
    vacia: 'No queden hores lliures els propers dies. {enlace} i en busquem una.',
  },
  cita: {
    asunto: 'Demostració de Synentor',
    texto: 'Gràcies per reservar una demostració de Synentor. És mitja hora per videotrucada: entra amb l’enllaç d’aquesta invitació. Si no et va bé, rebutja-la o contesta aquest correu i busquem una altra hora.',
  },
};
export const TEXTOS_AGENDA: Record<IdiomaAgenda, TextosAgenda> = { ca, es };
