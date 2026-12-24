// La agenda de demostraciones (docs/AGENDA-DEMOSTRACIONES.md): GET /api/agenda/huecos y POST /api/agenda/reserva. Las citas
// viven en el calendario de Outlook de la empresa, por Microsoft Graph, con un permiso limitado a ese buzón. Del calendario
// solo se piden el principio, el fin y si está libre: nunca el asunto, el lugar ni los asistentes. Apagada mientras falte
// alguno de sus secretos. «Reservada» SOLO si Outlook confirma la cita. Ni las respuestas ni los registros llevan los datos.
import { AGENDA } from '../src/datos/agenda';
import { huecos, tramoDe, ventana, type Tramo } from '../src/lib/agenda';
import { origenPermitido } from '../src/lib/eventos';
import { IDIOMAS_AGENDA, TEXTOS_AGENDA, type IdiomaAgenda } from '../src/i18n/agenda';
import { rellena } from '../src/i18n/rellena';
import { enviaCorreo, verificaTurnstile } from './correo';
import { cuentaEvento } from './evento';
import type { Env } from './index';

const GRAPH = 'https://graph.microsoft.com/v1.0';
const ESPERA_MS = 8000;
const MAX_CUERPO = 8 * 1024;
const MAX_PAGINAS = 10;
/** Lo que dura el turno de quien está reservando una hora: de sobra para lo que tarda Outlook en contestar. */
const BLOQUEO_MS = 2 * 60_000;
const CORREO = /^[^\s@<>"]{1,64}@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
/** Un nombre no lleva direcciones: sale en la invitación que recibe la persona. */
const DIRECCION = /:\/\/|www\.|[<>@/\\]/i;
const CONTROL = /[\u0000-\u001F\u007F-\u009F\u2028\u2029\u200B\u2060\uFEFF\u202A-\u202E\u2066-\u2069]+/g;

type Fallo = 'metodo' | 'origen' | 'datos' | 'robot' | 'ocupado' | 'apagada' | 'servicio';
const ESTADO: Record<Fallo, number> = { metodo: 405, origen: 403, datos: 400, robot: 403, ocupado: 409, apagada: 503, servicio: 502 };
const json = (cuerpo: unknown, status = 200) => Response.json(cuerpo, { status, headers: { 'Cache-Control': 'no-store' } });
const falla = (error: Fallo) => json({ ok: false, error }, ESTADO[error]);

interface Acceso {
  base: string;
  testigo: string;
}

/** Con todo lo que hace falta puesto; si falta algo, la agenda está apagada y lo dice. */
function configurada(env: Env): boolean {
  return Boolean(env.AGENDA_INQUILINO && env.AGENDA_CLIENTE && env.AGENDA_SECRETO && env.AGENDA_BUZON && env.TURNSTILE_SECRET && env.CONSENTIMIENTOS);
}

async function pide(url: string, o: RequestInit): Promise<Record<string, unknown>> {
  const r = await fetch(url, { ...o, signal: AbortSignal.timeout(ESPERA_MS) });
  if (!r.ok) throw new Error(`Microsoft ha contestado ${r.status}`);
  return (await r.json()) as Record<string, unknown>;
}

async function accede(env: Env): Promise<Acceso> {
  const d = await pide(`https://login.microsoftonline.com/${encodeURIComponent(env.AGENDA_INQUILINO!)}/oauth2/v2.0/token`, {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: env.AGENDA_CLIENTE!,
      client_secret: env.AGENDA_SECRETO!,
      scope: 'https://graph.microsoft.com/.default',
    }),
  });
  if (typeof d.access_token !== 'string') throw new Error('Microsoft no ha dado el testigo');
  return { base: `${GRAPH}/users/${encodeURIComponent(env.AGENDA_BUZON!)}/calendar`, testigo: d.access_token };
}

interface CitaGraph {
  start?: { dateTime?: string };
  end?: { dateTime?: string };
  showAs?: string;
  isCancelled?: boolean;
}

/** Graph da la hora en UTC sin la «Z» y con siete decimales. */
const deGraph = (v: string | undefined) => new Date(`${(v ?? '').slice(0, 19)}Z`);

/** Los ratos ocupados entre dos momentos. Solo lo marcado «Libre» deja reservar: ante cualquier otra cosa, ocupado. */
async function ocupado(a: Acceso, { inicio, fin }: Tramo): Promise<Tramo[]> {
  const q = new URLSearchParams({
    startDateTime: inicio.toISOString(),
    endDateTime: fin.toISOString(),
    $select: 'start,end,showAs,isCancelled',
    $top: '200',
  });
  const tramos: Tramo[] = [];
  let url: string | undefined = `${a.base}/calendarView?${q}`;
  for (let i = 0; url; i++) {
    // Un calendario a medias ofrecería horas ocupadas: mejor no ofrecer ninguna. Y el testigo solo va a Graph.
    if (i === MAX_PAGINAS || !url.startsWith(`${GRAPH}/`)) throw new Error('el calendario no se ha podido leer entero');
    const d = await pide(url, { headers: { Authorization: `Bearer ${a.testigo}`, Prefer: 'outlook.timezone="UTC"' } });
    if (!Array.isArray(d.value)) throw new Error('el calendario ha contestado algo raro');
    for (const c of d.value as CitaGraph[]) {
      if (c.isCancelled || c.showAs === 'free') continue;
      const t = { inicio: deGraph(c.start?.dateTime), fin: deGraph(c.end?.dateTime) };
      if (Number.isNaN(t.inicio.getTime()) || Number.isNaN(t.fin.getTime())) throw new Error('una cita sin fecha legible');
      tramos.push(t);
    }
    url = typeof d['@odata.nextLink'] === 'string' ? d['@odata.nextLink'] : undefined;
  }
  return tramos;
}

/** Coge el turno de una hora. false = otra persona la está reservando en este momento. */
async function cogeTurno(env: Env, clave: string, ahora: Date): Promise<boolean> {
  const r = await env.CONSENTIMIENTOS!.prepare(
    'INSERT INTO agenda_bloqueos (inicio, creado) VALUES (?1, ?2) ON CONFLICT (inicio) DO UPDATE SET creado = excluded.creado WHERE agenda_bloqueos.creado < ?3',
  )
    .bind(clave, ahora.toISOString(), new Date(ahora.getTime() - BLOQUEO_MS).toISOString())
    .run();
  return r.meta.changes === 1;
}

/** Borra los turnos viejos (tarea diaria del Worker). Sin la tabla, no hace nada. */
export async function borraTurnos(env: Env, ahora: Date): Promise<void> {
  if (!configurada(env)) return;
  await env.CONSENTIMIENTOS!.prepare('DELETE FROM agenda_bloqueos WHERE creado < ?1').bind(new Date(ahora.getTime() - BLOQUEO_MS).toISOString()).run();
}

interface Reserva {
  fecha: string;
  hora: string;
  nombre: string;
  correo: string;
  empresa: string;
  idioma: IdiomaAgenda;
}

const linea = (v: unknown) => (typeof v === 'string' ? v.replace(CONTROL, ' ').trim() : '');

function leeReserva(d: Record<string, unknown>): Reserva | null {
  const r: Reserva = {
    fecha: linea(d.fecha),
    hora: linea(d.hora),
    nombre: linea(d.nombre),
    correo: linea(d.correo),
    empresa: linea(d.empresa),
    idioma: IDIOMAS_AGENDA.find((i) => i === d.idioma) ?? 'ca',
  };
  const vale =
    d.consentimiento === true &&
    /^\d{4}-\d{2}-\d{2}$/.test(r.fecha) &&
    /^\d{2}:\d{2}$/.test(r.hora) &&
    r.nombre.length > 0 &&
    r.nombre.length <= 120 &&
    !DIRECCION.test(r.nombre) &&
    r.correo.length <= 200 &&
    CORREO.test(r.correo) &&
    r.empresa.length <= 160;
  return vale ? r : null;
}

/**
 * Crea la cita con reunión de Teams; Outlook manda la invitación a la persona. En la invitación no va NADA de lo que ha
 * escrito salvo su nombre como asistente: si no, cualquiera podría mandar sus textos a otro en nuestro nombre.
 * Devuelve si la cita lleva el enlace de Teams: sin licencia de Teams, Outlook la crea sin él y no da ningún error.
 */
async function creaCita(a: Acceso, r: Reserva, t: Tramo): Promise<boolean> {
  const tx = TEXTOS_AGENDA[r.idioma];
  const enUtc = (d: Date) => ({ dateTime: d.toISOString().slice(0, 19), timeZone: 'UTC' });
  const d = await pide(`${a.base}/events`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${a.testigo}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      subject: tx.cita.asunto,
      body: { contentType: 'text', content: tx.cita.texto },
      start: enUtc(t.inicio),
      end: enUtc(t.fin),
      showAs: 'busy',
      attendees: [{ type: 'required', emailAddress: { address: r.correo, name: r.nombre } }],
      isOnlineMeeting: true,
      onlineMeetingProvider: 'teamsForBusiness',
      transactionId: crypto.randomUUID(),
    }),
  });
  if (typeof d.id !== 'string') throw new Error('Outlook no ha confirmado la cita');
  return Boolean((d.onlineMeeting as { joinUrl?: string } | null | undefined)?.joinUrl);
}

async function reserva(request: Request, env: Env, ahora: Date): Promise<Response> {
  if (!origenPermitido(request.headers.get('Origin'), request.headers.get('Referer'))) return falla('origen');
  const bruto = await request.text();
  if (new TextEncoder().encode(bruto).length > MAX_CUERPO) return falla('datos');
  let d: unknown;
  try {
    d = JSON.parse(bruto);
  } catch {
    return falla('datos');
  }
  if (!d || typeof d !== 'object' || Array.isArray(d)) return falla('datos');
  const datos = d as Record<string, unknown>;
  const r = leeReserva(datos);
  // Campo trampa: una persona no lo ve ni lo rellena.
  if (!r || linea(datos.web)) return falla('datos');
  if (!(await verificaTurnstile(env.TURNSTILE_SECRET!, linea(datos.turnstile), request.headers.get('CF-Connecting-IP')))) return falla('robot');

  // La hora tiene que ser una de las que se ofrecen (horario, festivos, antelación), esté libre o no.
  const deEsteDia = (dias: ReturnType<typeof huecos>) => dias.some((x) => x.fecha === r.fecha && x.horas.includes(r.hora));
  if (!deEsteDia(huecos(ahora, []))) return falla('ocupado');
  const t = tramoDe(r.fecha, r.hora);
  const acceso = await accede(env);
  if (!(await cogeTurno(env, t.inicio.toISOString(), ahora))) return falla('ocupado');
  // Con el turno cogido se vuelve a mirar el calendario: es él quien manda.
  if (!deEsteDia(huecos(ahora, await ocupado(acceso, t)))) return falla('ocupado');
  const conEnlace = await creaCita(acceso, r, t);
  if (!conEnlace) console.error('agenda: la cita ha salido sin enlace de Teams');

  cuentaEvento(env, 'contacto-enviado');

  // El aviso a la empresa, con el mismo formato que el formulario de Contacto (lo lee el ERP). La cita ya está en Outlook: si
  // el aviso falla, la reserva vale igual.
  try {
    await enviaCorreo(env, {
      nombre: r.nombre,
      correo: r.correo,
      empresa: r.empresa || undefined,
      asunto: 'demostracion',
      mensaje:
        rellena('Demostración reservada desde la agenda de la web: {fecha} a las {hora} (hora de Andorra). La cita ya está en Outlook.', { fecha: r.fecha, hora: r.hora }) +
        (conEnlace ? '' : ' ATENCIÓN: ha salido SIN enlace de Teams. Hay que mandárselo a la persona antes de la cita.'),
      idioma: r.idioma,
    });
  } catch {
    console.error('agenda: la cita está hecha, pero el aviso por correo no ha salido');
  }
  return json({ ok: true });
}

export async function atiendeAgenda(request: Request, env: Env, url: URL, ahora = new Date()): Promise<Response> {
  const metodo = url.pathname === '/api/agenda/huecos' ? 'GET' : url.pathname === '/api/agenda/reserva' ? 'POST' : null;
  if (!metodo) return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  if (request.method !== metodo) return falla('metodo');
  if (!configurada(env)) return falla('apagada');
  try {
    if (metodo === 'POST') return await reserva(request, env, ahora);
    return json({ ok: true, zona: AGENDA.zona, dias: huecos(ahora, await ocupado(await accede(env), ventana(ahora))) });
  } catch (e) {
    // Solo mensajes nuestros o del entorno: ninguno lleva lo que ha escrito la persona.
    console.error(`agenda: ${e instanceof Error ? e.message : 'fallo'}`);
    return falla('servicio');
  }
}
