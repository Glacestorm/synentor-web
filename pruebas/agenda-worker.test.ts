// La agenda en el Worker (worker/agenda.ts). Sensible: datos de personas y el calendario de la empresa. Lo que no puede pasar:
// enseñar algo de una cita, dar dos veces la misma hora, decir «reservada» sin que Outlook lo confirme o registrar datos.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { atiendeAgenda, borraTurnos } from '../worker/agenda';
import worker, { type Env } from '../worker/index';
import { baseD1 } from './d1Falsa';

const AHORA = new Date('2027-01-11T08:00:00Z');
const BUENO = {
  fecha: '2027-01-12', hora: '15:45', nombre: 'Persona Sintetica Zq', correo: 'persona.zq@ejemplo.test', empresa: 'Empresa Zq',
  idioma: 'es', web: '', consentimiento: true, turnstile: 'token',
};
type Cita = { inicio: string; fin: string; showAs?: string; isCancelled?: boolean };

let env: Env;
let d1: ReturnType<typeof baseD1>;
let citas: Cita[];
let peticiones: { url: string; o: RequestInit }[];
let falla: string; // el trozo de dirección que falla
let registro: string[];
let conTeams: boolean;

beforeEach(() => {
  d1 = baseD1('migraciones/0003_agenda.sql');
  env = {
    ASSETS: { fetch: vi.fn() } as unknown as Fetcher, PUBLIC_TURNSTILE_SITEKEY: '', TURNSTILE_SECRET: 's', RESEND_API_KEY: 'r', CONSENTIMIENTOS: d1.base,
    AGENDA_INQUILINO: 'inquilino', AGENDA_CLIENTE: 'cliente', AGENDA_SECRETO: 'secreto-zq', AGENDA_BUZON: 'buzon@ejemplo.test',
  } as Env;
  citas = [];
  peticiones = [];
  falla = '';
  registro = [];
  conTeams = true;
  vi.spyOn(console, 'error').mockImplementation((...a) => void registro.push(a.join(' ')));
  vi.stubGlobal('fetch', vi.fn(async (u: string | URL | Request, o: RequestInit = {}) => {
    const url = String(u instanceof Request ? u.url : u);
    peticiones.push({ url, o });
    if (falla && url.includes(falla)) return new Response('Detalle zq del fallo', { status: 500 });
    if (url.includes('siteverify')) return Response.json({ success: true, hostname: 'synentor.com' });
    if (url.includes('/oauth2/')) return Response.json({ access_token: 'testigo-zq' });
    if (url.includes('/calendarView')) {
      return Response.json({ value: citas.map((c) => ({
        subject: 'Asunto secreto zq', showAs: c.showAs ?? 'busy', isCancelled: c.isCancelled ?? false,
        start: { dateTime: `${c.inicio}:00.0000000`, timeZone: 'UTC' }, end: { dateTime: `${c.fin}:00.0000000`, timeZone: 'UTC' },
      })) });
    }
    if (url.endsWith('/events')) {
      const e = JSON.parse(String(o.body)) as { start: { dateTime: string }; end: { dateTime: string } };
      citas.push({ inicio: e.start.dateTime.slice(0, 16), fin: e.end.dateTime.slice(0, 16) });
      return Response.json({ id: 'cita-1', onlineMeeting: conTeams ? { joinUrl: 'https://teams.microsoft.com/meet/1' } : null }, { status: 201 });
    }
    return Response.json({ id: 'correo-1' });
  }));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const pide = async (ruta: string, o: RequestInit = {}, ahora = AHORA) => {
  const url = `https://synentor.com/api/agenda/${ruta}`;
  const r = await atiendeAgenda(new Request(url, o), env, new URL(url), ahora);
  return { status: r.status, d: (await r.json().catch(() => null)) as { ok: boolean; error?: string; dias?: { fecha: string; horas: string[] }[] } };
};
const reserva = (mas: object = {}, cabeceras: Record<string, string> = { Origin: 'https://synentor.com' }, ahora = AHORA) =>
  pide('reserva', { method: 'POST', headers: cabeceras, body: JSON.stringify({ ...BUENO, ...mas }) }, ahora);
const a = (trozo: string) => peticiones.filter((p) => p.url.includes(trozo));
const creadas = () => peticiones.filter((p) => p.url.endsWith('/events'));

describe('la puerta', () => {
  it('sin cualquiera de sus piezas está apagada y no llama a nadie', async () => {
    for (const falta of ['AGENDA_INQUILINO', 'AGENDA_CLIENTE', 'AGENDA_SECRETO', 'AGENDA_BUZON', 'TURNSTILE_SECRET', 'CONSENTIMIENTOS'] as const) {
      const antes = env;
      env = { ...env, [falta]: undefined };
      expect(await pide('huecos')).toEqual({ status: 503, d: { ok: false, error: 'apagada' } });
      expect((await reserva()).status).toBe(503);
      env = antes;
    }
    expect(peticiones).toEqual([]);
  });

  it('método y dirección', async () => {
    expect((await pide('huecos', { method: 'POST' })).status).toBe(405);
    expect((await pide('reserva')).status).toBe(405);
    expect((await pide('otra')).status).toBe(404);
  });

  it('el Worker lleva la dirección hasta aquí, con el límite estricto solo al reservar', async () => {
    const limite = (success: boolean) => ({ limit: vi.fn(async () => ({ success })) });
    const e = { ...env, AGENDA_BUZON: undefined, LIMITE_FORMULARIO: limite(false), LIMITE_API: limite(true) } as unknown as Env;
    const manda = async (metodo: string, ruta: string) =>
      (await worker.fetch!(new Request(`https://synentor.com/api/agenda/${ruta}`, { method: metodo, headers: { 'CF-Connecting-IP': '203.0.113.7' } }) as never, e, {} as never)).status;
    expect(await manda('GET', 'huecos')).toBe(503);
    expect(await manda('POST', 'reserva')).toBe(429);
  });
});

describe('los huecos', () => {
  it('solo pide principio, fin y si está libre, al buzón de la empresa, y no enseña nada de las citas', async () => {
    citas = [{ inicio: '2027-01-12T14:00', fin: '2027-01-12T14:30' }];
    const { status, d } = await pide('huecos');
    expect(status).toBe(200);
    expect(d.dias![0]).toEqual({ fecha: '2027-01-12', horas: ['15:45', '16:30'] });
    expect(JSON.stringify(d)).not.toContain('zq');
    const url = new URL(a('/calendarView')[0]!.url);
    expect(url.pathname).toBe('/v1.0/users/buzon%40ejemplo.test/calendar/calendarView');
    expect(url.searchParams.get('$select')).toBe('start,end,showAs,isCancelled');
  });

  it('lo «Libre» y lo cancelado no ocupan; lo provisional y lo de fuera de la oficina, sí', async () => {
    const con = async (c: Partial<Cita>) => {
      citas = [{ inicio: '2027-01-12T14:00', fin: '2027-01-12T14:30', ...c }];
      return (await pide('huecos')).d.dias![0]!.horas.includes('15:00');
    };
    expect(await con({ showAs: 'free' })).toBe(true);
    expect(await con({ isCancelled: true })).toBe(true);
    for (const showAs of ['tentative', 'oof', 'workingElsewhere', 'unknown']) expect(await con({ showAs })).toBe(false);
  });

  it('lee todas las páginas del calendario y nunca manda el testigo fuera de Graph', async () => {
    const original = globalThis.fetch;
    let siguiente = 'https://graph.microsoft.com/v1.0/pagina2/calendarView';
    vi.stubGlobal('fetch', vi.fn(async (u: string, o: RequestInit) => {
      if (u.includes('/calendar/calendarView')) return Response.json({ value: [], '@odata.nextLink': siguiente });
      return original(u, o);
    }));
    citas = [{ inicio: '2027-01-12T14:00', fin: '2027-01-12T16:00' }];
    expect((await pide('huecos')).d.dias![0]!.fecha).toBe('2027-01-13');
    siguiente = 'https://otro.test/calendarView';
    expect((await pide('huecos')).status).toBe(502);
    expect(a('otro.test')).toEqual([]);
  });

  it('si Microsoft falla o contesta algo raro, no ofrece ninguna hora ni cuenta el detalle', async () => {
    for (falla of ['/oauth2/', '/calendarView']) expect(await pide('huecos')).toEqual({ status: 502, d: { ok: false, error: 'servicio' } });
    falla = '';
    citas = [{ inicio: 'sin fecha', fin: '' }];
    expect((await pide('huecos')).status).toBe(502);
    expect(registro.join()).not.toContain('zq');
  });
});

describe('la reserva', () => {
  it('crea la cita con Teams y la invitación, y avisa por correo', async () => {
    expect(await reserva()).toEqual({ status: 200, d: { ok: true } });
    const e = JSON.parse(String(creadas()[0]!.o.body));
    expect(e).toMatchObject({
      start: { dateTime: '2027-01-12T14:45:00', timeZone: 'UTC' }, end: { dateTime: '2027-01-12T15:15:00', timeZone: 'UTC' },
      isOnlineMeeting: true, showAs: 'busy', attendees: [{ emailAddress: { address: BUENO.correo, name: BUENO.nombre } }],
    });
    // Lo que escribe la persona no viaja en el texto de la invitación.
    expect(e.subject + e.body.content).not.toMatch(/Zq/);
    expect(a('resend')).toHaveLength(1);
    expect(String(a('resend')[0]!.o.body)).not.toContain('SIN enlace');
    expect(registro).toEqual([]);
  });

  it('si Outlook no pone el enlace de Teams, la reserva vale y el aviso a la empresa lo dice', async () => {
    conTeams = false;
    expect(await reserva()).toEqual({ status: 200, d: { ok: true } });
    expect(String(a('resend')[0]!.o.body)).toContain('SIN enlace de Teams');
    expect(registro).toEqual(['agenda: la cita ha salido sin enlace de Teams']);
  });

  it('en la base no queda nada de la persona, y los turnos viejos se borran', async () => {
    await reserva();
    expect(d1.filas('SELECT * FROM agenda_bloqueos')).toEqual([{ inicio: '2027-01-12T14:45:00.000Z', creado: AHORA.toISOString() }]);
    await borraTurnos(env, new Date(AHORA.getTime() + 60_000));
    expect(d1.filas('SELECT * FROM agenda_bloqueos')).toHaveLength(1);
    await borraTurnos(env, new Date(AHORA.getTime() + 180_000));
    expect(d1.filas('SELECT * FROM agenda_bloqueos')).toEqual([]);
  });

  it('dos personas a la vez: solo una se la queda', async () => {
    const r = await Promise.all([reserva(), reserva({ correo: 'otra.zq@ejemplo.test' })]);
    expect(r.map((x) => x.status).sort()).toEqual([200, 409]);
    expect(creadas()).toHaveLength(1);
  });

  it('una hora ya ocupada en Outlook, aunque haya caducado su turno → 409', async () => {
    await reserva();
    expect((await reserva({}, undefined, new Date(AHORA.getTime() + 600_000))).d).toEqual({ ok: false, error: 'ocupado' });
    expect(creadas()).toHaveLength(1);
  });

  it('fuera de lo que se ofrece → 409 sin mirar el calendario', async () => {
    for (const x of [{ hora: '09:00' }, { hora: '15:10' }, { fecha: '2027-01-17' }, { fecha: '2027-01-11' }, { fecha: '2027-03-01' }, { fecha: '2027-13-45' }]) {
      expect((await reserva(x)).status).toBe(409);
    }
    expect(a('microsoft')).toEqual([]);
  });

  it('datos que no valen → 400 sin llamar a nadie', async () => {
    const malos = [
      { nombre: '' }, { nombre: 'x'.repeat(121) }, { nombre: 'Gana ya en www.malo.test' }, { nombre: 'https://malo.test' }, { correo: 'nada' },
      { correo: 'a@b.test, c@d.test' }, { empresa: 'x'.repeat(161) }, { consentimiento: 'on' }, { fecha: '12/01/2027' }, { hora: 15 }, { web: 'soy un robot' },
    ];
    for (const x of malos) expect((await reserva(x)).d).toEqual({ ok: false, error: 'datos' });
    for (const body of ['no es json', '[]', 'null', JSON.stringify({ ...BUENO, relleno: 'x'.repeat(9000) })]) {
      expect((await pide('reserva', { method: 'POST', headers: { Origin: 'https://synentor.com' }, body })).status).toBe(400);
    }
    expect(peticiones).toEqual([]);
  });

  it('desde otra web, o sin pasar el antirrobot → 403', async () => {
    expect((await reserva({}, { Origin: 'https://otra.test' })).d.error).toBe('origen');
    falla = 'siteverify';
    expect((await reserva()).d.error).toBe('robot');
    expect(a('microsoft')).toEqual([]);
  });

  it('si Outlook no confirma, nunca dice que está hecha, y no registra datos', async () => {
    falla = '/events';
    expect(await reserva()).toEqual({ status: 502, d: { ok: false, error: 'servicio' } });
    expect(a('resend')).toEqual([]);
    expect(registro.join()).not.toMatch(/zq/i);
  });

  it('si solo falla el aviso por correo, la reserva vale', async () => {
    falla = 'resend';
    expect((await reserva()).status).toBe(200);
    expect(registro).toEqual(['agenda: la cita está hecha, pero el aviso por correo no ha salido']);
  });
});
