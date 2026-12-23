// sobre.ts — el sobre cifrado del KYC a distancia (formato «sobre/1»). Lo cierra el navegador del cliente en synentor.com y
// solo lo abre Synentor, con la llave privada de ese enlace.
//
// ESTE FICHERO ES IGUAL EN DOS REPOSITORIOS: supabase/functions/_shared/sobre.ts (el ERP) y src/lib/buzon/sobre.ts (la web).
// Un cambio va en los dos; si cambia el formato, cambia la versión. Lo vigilan sus pruebas con el mismo sobre de ejemplo.
//
// Cómo se cierra:
//   · un par de llaves P-256 nuevo por enlace (la pública viaja al buzón; la privada no sale de la base de la instalación);
//   · el navegador crea otro par de un solo uso y de los dos sale un secreto común (ECDH), que HKDF-SHA256 convierte en la
//     clave AES-256-GCM. El enlace y las dos llaves públicas entran en la derivación: un sobre no vale para otro enlace;
//   · el contenido se parte en trozos y cada uno se cifra con su número y el total: no se pueden quitar, repetir ni reordenar.
// Dentro va primero la carta (JSON: respuestas y lista de ficheros) y detrás los ficheros, seguidos.
// Sin red ni dependencias: solo WebCrypto, que está en el navegador (con HTTPS), en las funciones de borde y en Node.

export const FORMATO = 'sobre/1';
/** Lo que cabe en claro en cada trozo (el buzón guarda filas de menos de 2 MB). */
export const TROZO = 1_000_000;
/** Todo lo que puede llevar un sobre, en claro. */
export const MAXIMO = 20 * 1024 * 1024;
export const MAX_FICHEROS = 10;
export const MAX_TROZOS = Math.ceil((MAXIMO + 1024 * 1024) / TROZO);

export interface Fichero { nombre: string; tipo: string; datos: Uint8Array }
export interface Contenido { respuestas: Record<string, unknown>; ficheros: Fichero[] }
export interface Sobre { efimera: string; trozos: Uint8Array[] }

const enc = new TextEncoder();
const CURVA = { name: 'ECDH', namedCurve: 'P-256' } as const;
// WebCrypto pide BufferSource y las versiones de TypeScript no se ponen de acuerdo en el tipo de Uint8Array.
const b = (u: Uint8Array) => u as unknown as ArrayBuffer;

export function aTexto(u: Uint8Array): string {
  let s = '';
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function deTexto(t: string): Uint8Array {
  if (!/^[A-Za-z0-9_-]*$/.test(t)) throw new Error('sobre: texto no válido');
  return Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
}
export async function huella(datos: Uint8Array | string): Promise<string> {
  const h = await crypto.subtle.digest('SHA-256', b(typeof datos === 'string' ? enc.encode(datos) : datos));
  return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

/** El par de llaves de un enlace: la pública (punto sin comprimir, 87 caracteres) y la privada (PKCS#8), en base64url. */
export async function creaLlaves(): Promise<{ publica: string; privada: string }> {
  const par = await crypto.subtle.generateKey(CURVA, true, ['deriveBits']) as CryptoKeyPair;
  return {
    publica: aTexto(new Uint8Array(await crypto.subtle.exportKey('raw', par.publicKey))),
    privada: aTexto(new Uint8Array(await crypto.subtle.exportKey('pkcs8', par.privateKey))),
  };
}

/** La marca de la llave pública que va en el enlace, para que el navegador compruebe que el buzón no la ha cambiado. */
export const marcaDeLlave = async (publica: string) => (await huella(publica)).slice(0, 32);

async function claveAes(privada: CryptoKey, otra: string, enlace: string, efimera: string, publica: string, uso: 'encrypt' | 'decrypt') {
  const suya = await crypto.subtle.importKey('raw', b(deTexto(otra)), CURVA, false, []);
  const secreto = await crypto.subtle.deriveBits({ name: 'ECDH', public: suya }, privada, 256);
  const material = await crypto.subtle.importKey('raw', secreto, 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'HKDF', hash: 'SHA-256', salt: b(enc.encode(`${efimera}.${publica}`)), info: b(enc.encode(`synentor ${FORMATO} ${enlace}`)) },
    material, { name: 'AES-GCM', length: 256 }, false, [uso],
  );
}
// La clave es de un solo uso (sale del par efímero): el número de trozo basta como vector.
function parametros(i: number, total: number) {
  const iv = new Uint8Array(12);
  new DataView(iv.buffer).setUint32(8, i);
  return { name: 'AES-GCM', iv: b(iv), additionalData: b(enc.encode(`${FORMATO} ${i}/${total}`)) };
}

function empaqueta(c: Contenido): Uint8Array {
  const carta = enc.encode(JSON.stringify({
    formato: FORMATO, respuestas: c.respuestas,
    ficheros: c.ficheros.map((f) => ({ nombre: f.nombre, tipo: f.tipo, bytes: f.datos.length })),
  }));
  const total = 4 + carta.length + c.ficheros.reduce((n, f) => n + f.datos.length, 0);
  if (total > MAXIMO || c.ficheros.length > MAX_FICHEROS) throw new Error('sobre: demasiado grande');
  const todo = new Uint8Array(total);
  new DataView(todo.buffer).setUint32(0, carta.length);
  todo.set(carta, 4);
  let p = 4 + carta.length;
  for (const f of c.ficheros) { todo.set(f.datos, p); p += f.datos.length; }
  return todo;
}

function desempaqueta(todo: Uint8Array): Contenido {
  const mal = () => new Error('sobre: contenido no válido');
  if (todo.length < 4) throw mal();
  const largo = new DataView(todo.buffer, todo.byteOffset, 4).getUint32(0);
  if (4 + largo > todo.length) throw mal();
  let carta: { formato?: unknown; respuestas?: unknown; ficheros?: unknown };
  try { carta = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(todo.subarray(4, 4 + largo))); } catch { throw mal(); }
  if (!carta || typeof carta !== 'object' || carta.formato !== FORMATO || !Array.isArray(carta.ficheros) || carta.ficheros.length > MAX_FICHEROS
      || !carta.respuestas || typeof carta.respuestas !== 'object' || Array.isArray(carta.respuestas)) throw mal();
  let p = 4 + largo;
  const ficheros = (carta.ficheros as { nombre?: unknown; tipo?: unknown; bytes?: unknown }[]).map((f) => {
    if (!f || typeof f.nombre !== 'string' || typeof f.tipo !== 'string' || !Number.isInteger(f.bytes) || (f.bytes as number) < 0
        || p + (f.bytes as number) > todo.length) throw mal();
    const datos = todo.slice(p, p + (f.bytes as number));
    p += f.bytes as number;
    return { nombre: f.nombre, tipo: f.tipo, datos };
  });
  if (p !== todo.length) throw mal();
  return { respuestas: carta.respuestas as Record<string, unknown>, ficheros };
}

/** Cierra un sobre para el enlace (su huella sha256) con la llave pública de la empresa. */
export async function cierra(publica: string, enlace: string, contenido: Contenido): Promise<Sobre> {
  const claro = empaqueta(contenido);
  const par = await crypto.subtle.generateKey(CURVA, true, ['deriveBits']) as CryptoKeyPair;
  const efimera = aTexto(new Uint8Array(await crypto.subtle.exportKey('raw', par.publicKey)));
  const clave = await claveAes(par.privateKey, publica, enlace, efimera, publica, 'encrypt');
  const total = Math.ceil(claro.length / TROZO);
  const trozos: Uint8Array[] = [];
  for (let i = 0; i < total; i++) {
    trozos.push(new Uint8Array(await crypto.subtle.encrypt(parametros(i, total), clave, b(claro.subarray(i * TROZO, (i + 1) * TROZO)))));
  }
  return { efimera, trozos };
}

/** Abre un sobre. Lanza un error si algo no cuadra: otra llave, otro enlace, un trozo cambiado, de más o de menos. */
export async function abre(llaves: { privada: string; publica: string }, enlace: string, sobre: Sobre): Promise<Contenido> {
  const total = sobre.trozos.length;
  if (total < 1 || total > MAX_TROZOS) throw new Error('sobre: número de trozos no válido');
  const privada = await crypto.subtle.importKey('pkcs8', b(deTexto(llaves.privada)), CURVA, false, ['deriveBits']);
  const clave = await claveAes(privada, sobre.efimera, enlace, sobre.efimera, llaves.publica, 'decrypt');
  const partes: Uint8Array[] = [];
  for (let i = 0; i < total; i++) {
    partes.push(new Uint8Array(await crypto.subtle.decrypt(parametros(i, total), clave, b(sobre.trozos[i]))));
  }
  const todo = new Uint8Array(partes.reduce((n, x) => n + x.length, 0));
  let p = 0;
  for (const x of partes) { todo.set(x, p); p += x.length; }
  return desempaqueta(todo);
}
