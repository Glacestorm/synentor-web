// El dominio que escribe la persona y las direcciones a las que se puede ir. El examen solo visita webs públicas: ni una dirección
// IP escrita a mano, ni un nombre de una red interna, ni un nombre público que lleve a una red privada.

/** Terminaciones que no son de internet (RFC 6761, 6762, 7686, 8375 y 9476, y las de costumbre en redes de casa u oficina). */
const INTERNAS = /\.(local|localhost|localdomain|internal|intranet|lan|home|corp|private|test|example|invalid|onion|arpa|alt)$/;
const DOMINIO = /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/;

/** «https://Www.Empresa.ad/tienda», «info@empresa.ad» o «empresa.ad» → «empresa.ad». null si no es un dominio público. */
export function limpiaDominio(escrito: string): string | null {
  const t = escrito.trim();
  if (!t || t.length > 300 || /\s/.test(t)) return null;
  const sinEsquema = t.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').replace(/^mailto:/i, '');
  const nombre = sinEsquema.split(/[/?#\\]/)[0]!.split('@').at(-1)!;
  let host: string;
  try {
    // El navegador y Workers pasan las tildes y la eñe a la forma que entiende el DNS (xn--…) y una IP rara a la normal.
    host = new URL(`http://${nombre}`).hostname.toLowerCase().replace(/\.$/, '').replace(/^www\.(?=.+\.)/, '');
  } catch {
    return null;
  }
  return esNombrePublico(host) ? host : null;
}

export const esNombrePublico = (host: string) => DOMINIO.test(host) && !INTERNAS.test(host);

/** Rangos de IPv4 que no son de internet (IANA, registro de direcciones de uso especial): [primera, bits]. */
const PRIVADAS: readonly [string, number][] = [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24],
  ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 3],
];
/** Las direcciones de Cloudflare (https://www.cloudflare.com/ips/, consultadas el 28/12/2026; sin cambios desde 2023). */
const CLOUDFLARE: readonly [string, number][] = [
  ['103.21.244.0', 22], ['103.22.200.0', 22], ['103.31.4.0', 22], ['104.16.0.0', 13], ['104.24.0.0', 14], ['108.162.192.0', 18], ['131.0.72.0', 22],
  ['141.101.64.0', 18], ['162.158.0.0', 15], ['172.64.0.0', 13], ['173.245.48.0', 20], ['188.114.96.0', 20], ['190.93.240.0', 20], ['197.234.240.0', 22],
  ['198.41.128.0', 17],
];
const CLOUDFLARE_6 = /^(2400:cb00|2606:4700|2803:f800|2405:b500|2405:8100|2a06:98c[0-7]|2c0f:f248):/i;

const ES_V4 = /^\d{1,3}(\.\d{1,3}){3}$/;
const numero = (ip: string) => ip.split('.').reduce((n, x) => n * 256 + Number(x), 0);
const enRango = (ip: string, rangos: readonly [string, number][]) =>
  rangos.some(([desde, bits]) => Math.floor(numero(ip) / 2 ** (32 - bits)) === Math.floor(numero(desde) / 2 ** (32 - bits)));

/** ¿Pasa la web por Cloudflare? Entonces el certificado que ve quien la visita es el de Cloudflare. */
export const esDeCloudflare = (ip: string) => (ES_V4.test(ip) ? enRango(ip, CLOUDFLARE) : CLOUDFLARE_6.test(ip));

/** Cierto solo si es una dirección de internet de verdad. Ante la duda, no. */
export function esPublica(ip: string): boolean {
  if (ES_V4.test(ip)) return !ip.split('.').some((x) => Number(x) > 255) && !enRango(ip, PRIVADAS);
  // IPv6: solo 2000::/3, y sin lo que lleva dentro una IPv4 (6to4, Teredo) ni lo reservado para documentación.
  const m = ip.toLowerCase().match(/^([0-9a-f]{1,4}):([0-9a-f]{0,4}):[0-9a-f:]*$/);
  if (!m) return false;
  const primero = parseInt(m[1]!, 16);
  const segundo = m[2] ? parseInt(m[2], 16) : 0;
  if (primero < 0x2000 || primero > 0x3fff || primero === 0x2002) return false;
  if (primero === 0x2001 && (segundo < 0x200 || segundo === 0xdb8)) return false;
  return !(primero === 0x3fff && segundo < 0x1000);
}
