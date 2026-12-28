// Worker de la web: atiende solo «/» (idioma de entrada) y «/api/*»; lo demás lo sirve el almacén de ficheros estáticos
// (wrangler.jsonc, run_worker_first). /api/contacto: el formulario (worker/contacto.ts); /api/consentimiento: la prueba
// del consentimiento de cookies (worker/consentimiento.ts); /api/evento: el contador de acciones (worker/evento.ts);
// /api/csp: los avisos de la política de contenido (worker/informeCsp.ts); /api/pago/*: el pago con tarjeta del TPV
// virtual de Creand (Redsys, worker/pago.ts), apagado sin sus secretos; /api/facturacion/precios: los precios de Synentor
// Facturación que salen del Panel del programa (worker/tarifaFacturacion.ts); /api/kyc/*: el buzón cifrado del KYC a distancia
// (worker/buzon.ts), apagado sin su base y su secreto; /api/agenda/*: la agenda de demostraciones (worker/agenda.ts), apagada
// sin sus secretos; /api/examen y /api/examen/informe: el examen público de una web (worker/examen.ts). Todo /api/* con límite por IP (worker/limite.ts).
import { elegirIdioma, paisConfigurador } from './idioma';
import { atiendeContacto } from './contacto';
import { atiendeEvento } from './evento';
import { atiendeConsentimiento, borraAntiguos } from './consentimiento';
import { ruta } from '../src/i18n/idiomas';
import { conCabeceras } from './cabeceras';
import { atiendeInformeCsp } from './informeCsp';
import { demasiadas, dentroDelLimite, type Cubo } from './limite';
import { atiendeBuzon, borraCaducados } from './buzon';
import { atiendeAgenda, borraTurnos } from './agenda';
import { atiendeExamen } from './examen';
import { atiendePago } from './pago';
import { atiendePreciosFacturacion } from './tarifaFacturacion';

export interface Env {
  ASSETS: Fetcher;
  PUBLIC_TURNSTILE_SITEKEY: string;
  /** Secretos de Cloudflare (wrangler secret put): nunca en el repositorio. */
  TURNSTILE_SECRET?: string;
  RESEND_API_KEY?: string;
  /** Prueba de los consentimientos de cookies (Cloudflare D1; guía de puesta en marcha, §9.5). */
  CONSENTIMIENTOS?: D1Database;
  /** Contador de acciones (Cloudflare Analytics Engine, conjunto synentor_eventos). Sin él (vistas previas), no se cuenta. */
  EVENTOS?: AnalyticsEngineDataset;
  /** Límite de peticiones por IP (Cloudflare Rate Limiting, AS13): el formulario y el resto de /api/*. Sin ellos, no se limita. */
  LIMITE_FORMULARIO?: RateLimit;
  LIMITE_API?: RateLimit;
  /** TPV virtual de Creand (Redsys): número de comercio, terminal y clave SHA-256 del comercio, secretos de Cloudflare.
   *  Sin los tres, el pago está apagado. REDSYS_ENTORNO = «produccion»; cualquier otro valor, el entorno de pruebas. */
  REDSYS_COMERCIO?: string;
  REDSYS_TERMINAL?: string;
  REDSYS_CLAVE?: string;
  REDSYS_ENTORNO?: string;
  /** Buzón cifrado del KYC a distancia (docs/BUZON-KYC.md): su base D1, aparte de la otra, y el secreto con las huellas de las
   *  claves de cada instalación. Sin los dos, está apagado. */
  BUZON?: D1Database;
  BUZON_INSTALACIONES?: string;
  /** Agenda de demostraciones (docs/AGENDA-DEMOSTRACIONES.md): el registro de la aplicación en Microsoft (inquilino, cliente y
   *  secreto) y el buzón del calendario. Secretos de Cloudflare; sin los cuatro, está apagada. */
  AGENDA_INQUILINO?: string;
  AGENDA_CLIENTE?: string;
  AGENDA_SECRETO?: string;
  AGENDA_BUZON?: string;
}

const CUBOS: Readonly<Record<string, Cubo>> = {
  '/api/contacto': 'contacto',
  '/api/consentimiento': 'consentimiento',
  '/api/evento': 'evento',
  '/api/csp': 'csp',
};

/** El país de la conexión que da Cloudflare (no se guarda). */
function paisDe(request: Request): string | null {
  const cf = (request as Request & { cf?: { country?: unknown } }).cf;
  return typeof cf?.country === 'string' ? cf.country : null;
}

export default {
  async fetch(request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    // Lo estático ya lleva las cabeceras de public/_headers; lo que responde el Worker, las de worker/cabeceras.ts.
    if (!(url.pathname === '/' || url.pathname.startsWith('/api/'))) return env.ASSETS.fetch(request);
    return conCabeceras(await atiende(request, env, url, ctx));
  },

  /** Cada día: borra las pruebas de consentimiento de más de 12 meses y lo caducado del buzón del KYC. */
  async scheduled(_evento: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(borraAntiguos(env, new Date()));
    ctx.waitUntil(borraCaducados(env, new Date()));
    ctx.waitUntil(borraTurnos(env, new Date()));
  },
} satisfies ExportedHandler<Env>;

async function atiende(request: Request, env: Env, url: URL, ctx?: ExecutionContext): Promise<Response> {
  if (url.pathname === '/') {
    const idioma = elegirIdioma({
      cookie: request.headers.get('Cookie'),
      acceptLanguage: request.headers.get('Accept-Language'),
      pais: paisDe(request),
    });
    // Los parámetros de la dirección se conservan tal cual (un enlace con campaña a la portada no pierde sus utm_*).
    const destino = new URL(ruta('inicio', idioma), url);
    destino.search = url.search;
    return new Response(null, {
      status: 302,
      headers: {
        Location: destino.toString(),
        Vary: 'Accept-Language, Cookie',
        'Cache-Control': 'no-store',
      },
    });
  }

  if (url.pathname === '/api/pais') {
    return Response.json(
      { pais: paisConfigurador(paisDe(request)) },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  }

  if (url.pathname === '/api/facturacion/precios') return atiendePreciosFacturacion(request, env, ctx);

  if (url.pathname.startsWith('/api/kyc/')) return atiendeBuzon(request, env, url);

  if (url.pathname.startsWith('/api/agenda/')) {
    if (!(await dentroDelLimite(request, env, request.method === 'POST' ? 'reserva' : 'agenda'))) return demasiadas();
    return atiendeAgenda(request, env, url);
  }

  if (url.pathname === '/api/examen' || url.pathname.startsWith('/api/examen/')) {
    if (!(await dentroDelLimite(request, env, 'examen'))) return demasiadas();
    return atiendeExamen(request, env, url);
  }

  const cubo = CUBOS[url.pathname];
  if (cubo && request.method === 'POST' && !(await dentroDelLimite(request, env, cubo))) return demasiadas();

  if (url.pathname === '/api/contacto') return atiendeContacto(request, env);

  if (url.pathname === '/api/consentimiento') return atiendeConsentimiento(request, env);

  if (url.pathname === '/api/evento') return atiendeEvento(request, env);

  if (url.pathname === '/api/csp') return atiendeInformeCsp(request);

  if (url.pathname.startsWith('/api/pago/')) {
    // El aviso lo manda el servidor de Redsys (sin origen de la web y con su propia firma): sin límite por IP.
    const conLimite = request.method === 'POST' && url.pathname !== '/api/pago/aviso';
    if (conLimite && !(await dentroDelLimite(request, env, 'pago'))) return demasiadas();
    return atiendePago(request, env, url);
  }

  return env.ASSETS.fetch(request);
}
