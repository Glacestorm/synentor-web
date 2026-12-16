// POST /api/csp: los avisos de la política de contenido en modo informe (AS12). Se escribe UNA línea por aviso en los
// registros del Worker (observability), con la directiva, el ORIGEN de lo bloqueado y la RUTA de la página: nunca la
// dirección completa (puede llevar parámetros con datos), la IP ni el navegador. Nada se guarda en ninguna base.
// Acepta los dos formatos: el antiguo de report-uri ({"csp-report": {...}}) y el de la API de informes ([{type, body}]).

const MAX_CUERPO = 8 * 1024;
const responde = (status: number) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

export interface AvisoCsp {
  directiva: string;
  bloqueado: string;
  pagina: string;
}

/** Solo el origen (https://host) o la palabra clave del navegador (inline, eval, data…); lo demás, «otro». */
export function soloOrigen(v: unknown): string {
  if (typeof v !== 'string' || v === '') return 'ninguno';
  if (/^[a-z-]{1,20}$/.test(v)) return v; // inline, eval, self, wasm-eval, trusted-types-sink…
  try {
    const u = new URL(v);
    if (u.protocol === 'data:' || u.protocol === 'blob:') return u.protocol.slice(0, -1);
    return u.origin === 'null' ? 'otro' : u.origin;
  } catch {
    return 'otro';
  }
}

function soloRuta(v: unknown): string {
  if (typeof v !== 'string') return 'ninguna';
  try {
    return new URL(v).pathname.slice(0, 120);
  } catch {
    return 'ninguna';
  }
}

const directiva = (v: unknown) => (typeof v === 'string' && /^[a-z-]{1,40}$/.test(v) ? v : 'otra');

/** Los avisos del cuerpo, ya saneados (como mucho 20 por petición). */
export function leeAvisos(d: unknown): AvisoCsp[] {
  const crudos: Record<string, unknown>[] = [];
  if (Array.isArray(d)) {
    for (const r of d) {
      if (r && typeof r === 'object' && (r as { type?: unknown }).type === 'csp-violation') {
        const b = (r as { body?: unknown }).body;
        if (b && typeof b === 'object') {
          const c = b as Record<string, unknown>;
          crudos.push({ directiva: c.effectiveDirective, bloqueado: c.blockedURL, pagina: c.documentURL });
        }
      }
    }
  } else if (d && typeof d === 'object') {
    const c = (d as Record<string, unknown>)['csp-report'];
    if (c && typeof c === 'object') {
      const r = c as Record<string, unknown>;
      crudos.push({ directiva: r['effective-directive'] ?? r['violated-directive'], bloqueado: r['blocked-uri'], pagina: r['document-uri'] });
    }
  }
  return crudos.slice(0, 20).map((c) => ({ directiva: directiva(c.directiva), bloqueado: soloOrigen(c.bloqueado), pagina: soloRuta(c.pagina) }));
}

export async function atiendeInformeCsp(request: Request): Promise<Response> {
  if (request.method !== 'POST') return responde(405);
  const declarado = Number(request.headers.get('Content-Length') ?? '0');
  if (declarado > MAX_CUERPO) return responde(413);
  const bruto = await request.text();
  if (new TextEncoder().encode(bruto).length > MAX_CUERPO) return responde(413);
  let d: unknown;
  try {
    d = JSON.parse(bruto);
  } catch {
    return responde(400);
  }
  const avisos = leeAvisos(d);
  if (avisos.length === 0) return responde(400);
  for (const a of avisos) console.log(`csp: ${a.directiva} ${a.bloqueado} ${a.pagina}`);
  return responde(204);
}
