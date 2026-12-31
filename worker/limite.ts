// Límite de peticiones por IP en /api/* (AS13, auditoría W2/W6): el enlace de Cloudflare «Rate Limiting» (wrangler.jsonc,
// «ratelimits»). La IP solo se usa como clave del contador de Cloudflare: no se guarda ni se escribe en los registros.
// Sin el enlace (pruebas, vistas previas), no se limita. Si el contador falla, se deja pasar: el formulario sigue
// protegido por Turnstile y el origen, y un fallo de Cloudflare no puede dejar la web sin formulario.
import type { Env } from './index';

export type Cubo = 'contacto' | 'consentimiento' | 'evento' | 'csp' | 'pago' | 'agenda' | 'reserva' | 'kyc' | 'kyc-abre' | 'examen';

/** El formulario, el pago (que firma una operación), la reserva de una demostración, abrir un KYC (un código) y el examen de una web
 *  (que visita otra web por cuenta nuestra) tienen el contador estricto; lo demás comparte uno más holgado. */
const ESTRICTOS: readonly Cubo[] = ['contacto', 'pago', 'reserva', 'kyc-abre', 'examen'];
const enlaceDe = (env: Env, cubo: Cubo): RateLimit | undefined => (ESTRICTOS.includes(cubo) ? env.LIMITE_FORMULARIO : env.LIMITE_API);

/** true = la petición puede seguir; false = esta IP ya ha gastado su cupo en este minuto (se contesta 429). */
export async function dentroDelLimite(request: Request, env: Env, cubo: Cubo): Promise<boolean> {
  const enlace = enlaceDe(env, cubo);
  if (!enlace) return true;
  const ip = request.headers.get('CF-Connecting-IP') ?? 'sin-ip';
  try {
    const { success } = await enlace.limit({ key: `${cubo}:${ip}` });
    return success;
  } catch {
    console.error('limite: el contador de Cloudflare no ha contestado');
    return true;
  }
}

export const demasiadas = () =>
  new Response(null, { status: 429, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' } });
