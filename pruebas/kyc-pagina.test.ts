// @vitest-environment jsdom
// La página del KYC a distancia en el navegador (src/scripts/kyc.ts): el código, el cuestionario, lo obligatorio, el cifrado de
// verdad y que «Enviado» solo salga si el buzón lo confirma. Datos inventados.
/// <reference types="node" />
import { webcrypto } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { TEXTOS_KYC } from '../src/i18n/kyc';
import { abre, creaLlaves, marcaDeLlave } from '../src/lib/buzon/sobre';
import { cumple, ficheroVale, PAISES } from '../src/lib/buzon/cuestionario';
import { montaKyc } from '../src/scripts/kyc';
import { POLITICA_KYC } from '../worker/csp';

const tx = TEXTOS_KYC.es;
const TESTIGO = 'ab'.repeat(32);
const ENLACE = 'cd'.repeat(32);
const t = (x: string) => ({ ca: `${x} (ca)`, es: x });
const c = (id: string, tipo: string, etiqueta: string, mas = {}) => ({ id, tipo, etiqueta: t(etiqueta), obligatorio: false, ...mas });
const op = (...x: string[]) => ({ opciones: x.map((codigo) => ({ codigo, etiqueta: t(`Opción ${codigo}`) })) });
const FORMULARIO = { secciones: [
  { id: 'f1', titulo: t('Datos'), ayuda: t('Ayuda de datos'), campos: [
    c('aviso', 'fijo', 'Texto fijo <b>sin marcas</b>'), c('nombre', 'texto', 'Nombre', { obligatorio: true }), c('pep', 'si_no', 'Cargo público', { obligatorio: true }),
    c('cargo', 'texto_largo', 'Qué cargo', { obligatorio: { campo: 'f1.pep', es: true } }), c('nace', 'fecha', 'Nacimiento'), c('pct', 'porcentaje', 'Parte'),
    c('ingresos', 'numero', 'Ingresos'), c('pais', 'pais', 'País'), c('nacs', 'paises', 'Nacionalidades'), c('civil', 'opcion', 'Estado civil', op('a', 'b')),
    c('origen', 'opciones', 'Origen', op('x', 'y')), c('dni', 'documento', 'Identidad')] },
  { id: 'f2', titulo: t('Residencias'), repetible: { min: 1, max: 2 }, campos: [c('pais', 'pais', 'País de residencia'), c('nota', 'texto', 'Nota', { obligatorio: { campo: 'f2.pais', es: 'ES' } })] },
] };

let llaves: Awaited<ReturnType<typeof creaLlaves>>;
let raiz: HTMLElement;
let peticiones: { ruta: string; cuerpo: Uint8Array }[];
let responde: (ruta: string) => { status: number; cuerpo?: unknown } | null; // null = sin conexión
const abierto = () => ({ status: 200, cuerpo: { ok: true, enlace: ENLACE, empresa: 'Empresa <i>X</i>', idioma: 'es', llave_publica: llaves.publica, caduca_el: '2027-01-15T12:00:00Z', formulario: FORMULARIO } });

const bytes = (b: Blob) => new Promise<Uint8Array>((si) => { const l = new FileReader(); l.onload = () => si(new Uint8Array(l.result as ArrayBuffer)); l.readAsArrayBuffer(b); });
const enBytes = async (x: unknown) => (typeof x === 'string' ? new TextEncoder().encode(x) : bytes(x as Blob));

beforeAll(async () => {
  Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
  File.prototype.arrayBuffer = async function (this: File) { return (await bytes(this)).slice().buffer; };
  llaves = await creaLlaves();
});
beforeEach(() => {
  document.body.innerHTML = '<div id="kyc"></div>';
  raiz = document.getElementById('kyc')!;
  peticiones = [];
  responde = (r) => (r === 'abre' ? abierto() : { status: 200, cuerpo: { ok: true } });
  vi.stubGlobal('fetch', vi.fn(async (u: string, o: RequestInit) => {
    const ruta = u.replace('/api/kyc/', '');
    const r = responde(ruta);
    peticiones.push({ ruta, cuerpo: await enBytes(o.body) });
    if (!r) throw new TypeError('sin conexión');
    return new Response(JSON.stringify(r.cuerpo ?? {}), { status: r.status });
  }));
});

const esperas: number[] = [];
const monta = async (marca?: string) => montaKyc(raiz, `#${TESTIGO}.${marca ?? (await marcaDeLlave(llaves.publica))}`, 'es', tx, async (ms) => { esperas.push(ms); });
const texto = () => raiz.textContent ?? '';
const manda = () => raiz.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
const entra = async (codigo = 'abcd-2345') => {
  raiz.querySelector<HTMLInputElement>('#kyc-codigo')!.value = codigo;
  manda();
};
const dentro = async () => { await monta(); await entra(); await vi.waitFor(() => expect(raiz.querySelector('.kyc-formulario')).not.toBeNull()); };
const caja = (etiqueta: string, i = 0) => [...raiz.querySelectorAll<HTMLElement>('.kyc-campo')].filter((x) => x.querySelector('label, legend')!.textContent!.startsWith(etiqueta))[i]!;
const ctl = (etiqueta: string, i = 0) => caja(etiqueta, i).querySelector<HTMLInputElement & HTMLSelectElement>('input, select, textarea')!;
const pon = (etiqueta: string, valor: string, i = 0) => { const x = ctl(etiqueta, i); x.value = valor; x.dispatchEvent(new Event('change', { bubbles: true })); };
const marca = (etiqueta: string, valor: string) => { const x = caja(etiqueta).querySelector<HTMLInputElement>(`input[value="${valor}"]`)!; x.checked = true; x.dispatchEvent(new Event('change', { bubbles: true })); };
const adjunta = (etiqueta: string, f: File) => { const x = ctl(etiqueta); Object.defineProperty(x, 'files', { value: [f], configurable: true }); x.dispatchEvent(new Event('change', { bubbles: true })); };
const minimo = () => { pon('Nombre', ' Persona Inventada '); marca('Cargo público', 'no'); };
const boton = () => raiz.querySelector<HTMLButtonElement>('button[type=submit]')!;

describe('la puerta', () => {
  it('sin un enlace completo, o sin cifrado en el navegador, no pide nada', () => {
    for (const h of ['', '#x', `#${TESTIGO}`, `#${TESTIGO}.zz`]) {
      montaKyc(raiz, h, 'es', tx);
      expect(texto()).toBe(tx.sinEnlace);
    }
    vi.stubGlobal('crypto', {});
    montaKyc(raiz, `#${TESTIGO}.${'a'.repeat(32)}`, 'es', tx);
    expect(texto()).toBe(tx.antiguo);
    vi.unstubAllGlobals();
    expect(peticiones).toEqual([]);
  });

  it('un código que no puede ser no se manda; uno bueno va en el cuerpo, en mayúsculas y sin guiones', async () => {
    await monta();
    await entra('1234');
    expect(texto()).toContain(tx.codigoMal);
    expect(peticiones).toEqual([]);
    await entra(' abcd-23 45');
    await vi.waitFor(() => expect(texto()).toContain('Empresa <i>X</i> te pide'));
    expect(JSON.parse(new TextDecoder().decode(peticiones[0]!.cuerpo))).toEqual({ testigo: TESTIGO, codigo: 'ABCD2345' });
    expect(texto()).toContain('15 de enero de 2027');
    expect(raiz.querySelector('i, b')).toBeNull();
  });

  it('cada respuesta del buzón, con sus palabras', async () => {
    for (const [status, dice] of [[403, tx.codigoMal], [409, tx.yaEnviado], [429, tx.demasiadas], [503, tx.apagado], [502, tx.red], [0, tx.red]] as const) {
      responde = () => (status ? { status } : null);
      await monta();
      await entra();
      await vi.waitFor(() => expect(texto()).toContain(dice));
      expect(boton().disabled).toBe(false);
    }
  });

  it('si la llave no es la del enlace, no deja escribir nada', async () => {
    await monta('0'.repeat(32));
    await entra();
    await vi.waitFor(() => expect(texto()).toBe(tx.llaveMala));
    expect(raiz.querySelector('input')).toBeNull();
  });
});

describe('el cuestionario', () => {
  it('manda cada tipo de respuesta como la entiende el ERP, cifrada para la empresa', async () => {
    await dentro();
    expect(texto()).toContain('Texto fijo <b>sin marcas</b>');
    minimo();
    pon('Nacimiento', '1980-02-03'); pon('Parte', '25.5'); pon('Ingresos', '1000'); pon('País', 'AD'); pon('Estado civil', 'b'); marca('Origen', 'x'); marca('Origen', 'y');
    for (const p of ['AD', 'ES', 'AD', 'FR']) pon('Nacionalidades', p);
    caja('Nacionalidades').querySelector<HTMLButtonElement>('button[aria-label="Quitar España"]')!.click();
    adjunta('Identidad', new File(['%PDF-1.4 inventado'], 'dni.pdf', { type: 'application/pdf' }));
    pon('País de residencia', 'AD');
    manda();
    await vi.waitFor(() => expect(texto()).toContain(tx.hecho));
    expect(texto()).toBe('EnviadoEmpresa <i>X</i> ya lo puede recoger. Puedes cerrar esta página.');

    const [, trozo, fin] = peticiones;
    expect(peticiones.map((p) => p.ruta)).toEqual(['abre', 'trozo/0', 'cierra']);
    expect(new TextDecoder().decode(trozo!.cuerpo.slice(0, 72))).toBe(`${TESTIGO}ABCD2345`);
    const cierre = JSON.parse(new TextDecoder().decode(fin!.cuerpo));
    expect(cierre).toMatchObject({ testigo: TESTIGO, codigo: 'ABCD2345', total: 1 });
    const carta = await abre(llaves, ENLACE, { efimera: cierre.efimera, trozos: [trozo!.cuerpo.slice(72)] });
    expect(carta.respuestas).toEqual({
      f1: { nombre: 'Persona Inventada', pep: false, nace: '1980-02-03', pct: 25.5, ingresos: 1000, pais: 'AD', nacs: ['AD', 'FR'], civil: 'b', origen: ['x', 'y'], dni: 'adjunto:1' },
      f2: [{ pais: 'AD' }],
    });
    expect(carta.ficheros.map((f) => [f.nombre, new TextDecoder().decode(f.datos)])).toEqual([['dni.pdf', '%PDF-1.4 inventado']]);
  });

  it('lo obligatorio depende de lo contestado; se dice una vez y después se puede enviar igualmente', async () => {
    await dentro();
    expect(caja('Qué cargo').textContent).not.toContain(tx.obligatorio);
    marca('Cargo público', 'si');
    expect(caja('Qué cargo').textContent).toContain(tx.obligatorio);
    manda();
    expect(texto()).toContain('Respuestas obligatorias sin contestar: 2.');
    expect(caja('Nombre').classList.contains('kyc-falta')).toBe(true);
    expect(document.activeElement).toBe(ctl('Nombre'));
    pon('Nombre', 'X');
    expect(caja('Nombre').classList.contains('kyc-falta')).toBe(false);
    expect(boton().textContent).toBe(tx.enviarIgual);
    manda();
    await vi.waitFor(() => expect(texto()).toContain(tx.hecho));
  });

  it('las filas se añaden y se quitan entre el mínimo y el máximo; la condición mira su propia fila', async () => {
    await dentro();
    const mas = [...raiz.querySelectorAll('button')].find((b) => b.textContent === tx.anadir)!;
    const quita = () => [...raiz.querySelectorAll<HTMLButtonElement>('.kyc-quita')].filter((b) => !b.hidden);
    expect(quita()).toHaveLength(0);
    mas.click();
    expect(mas.hidden).toBe(true);
    pon('País de residencia', 'ES', 1);
    expect(caja('Nota', 0).textContent).not.toContain(tx.obligatorio);
    expect(caja('Nota', 1).textContent).toContain(tx.obligatorio);
    expect(quita().map((b) => b.textContent)).toEqual(['Quitar Residencias, 1', 'Quitar Residencias, 2']);
    quita()[0]!.click();
    expect(quita()).toHaveLength(0);
    expect(ctl('País de residencia').value).toBe('ES');
    expect(mas.hidden).toBe(false);
  });

  it('sin nada contestado, con un dato mal escrito o con ficheros que no valen, no se manda nada', async () => {
    await dentro();
    manda();
    expect(texto()).toContain(tx.vacio);
    minimo();
    pon('Parte', '140');
    expect(caja('Parte').textContent).toContain(tx.noValido);
    manda();
    expect(document.activeElement).toBe(ctl('Parte'));
    pon('Parte', '');
    adjunta('Identidad', new File(['MZ'], 'dni.exe'));
    manda();
    await vi.waitFor(() => expect(texto()).toContain('«dni.exe» no es un PDF'));
    const grande = new File(['%PDF-'], 'g.pdf');
    Object.defineProperty(grande, 'size', { value: 21 * 1024 * 1024 });
    adjunta('Identidad', grande);
    manda();
    expect(texto()).toContain(tx.demasiadoGrande);
    expect(peticiones.map((p) => p.ruta)).toEqual(['abre']);
  });
});

describe('el envío', () => {
  const enviaCon = async (r: typeof responde) => { responde = (x) => (x === 'abre' ? abierto() : { status: 200 }); await dentro(); minimo(); responde = r; manda(); };

  it('un corte se vuelve a intentar; si sigue, lo escrito no se pierde y se puede repetir', async () => {
    let veces = 0;
    esperas.length = 0;
    await enviaCon((r) => (r.startsWith('trozo') && ++veces < 3 ? (veces === 1 ? null : { status: 502 }) : { status: 200 }));
    await vi.waitFor(() => expect(texto()).toContain(tx.hecho));
    expect(esperas).toEqual([1000, 4000]);

    await enviaCon(() => null);
    await vi.waitFor(() => expect(texto()).toContain(tx.falloEnvio));
    expect(ctl('Nombre').value).toBe(' Persona Inventada ');
    expect(boton().disabled).toBe(false);
    responde = () => ({ status: 200 });
    manda();
    await vi.waitFor(() => expect(texto()).toContain(tx.hecho));
  });

  it('nunca dice «enviado» si el buzón no lo confirma', async () => {
    const casos: [typeof responde, string][] = [
      [(r) => ({ status: r.startsWith('trozo') ? 409 : 200 }), tx.yaEnviado],
      [(r) => ({ status: r.startsWith('trozo') ? 403 : 200 }), tx.codigoMal],
      [(r) => (r === 'cierra' ? { status: 409, cuerpo: { error: 'faltan_trozos' } } : { status: 200 }), tx.falloEnvio],
      [(r) => (r === 'cierra' ? { status: 409, cuerpo: { error: 'enviado' } } : { status: 200 }), tx.yaEnviado],
      [(r) => (r === 'cierra' ? { status: 403 } : { status: 200 }), tx.codigoMal],
      [(r) => (r === 'cierra' ? { status: 502 } : { status: 200 }), tx.falloEnvio],
      [(r) => (r === 'cierra' ? null : { status: 200 }), tx.falloEnvio],
    ];
    for (const [r, dice] of casos) {
      await enviaCon(r);
      await vi.waitFor(() => expect(raiz.querySelector('.estado-envio')?.textContent).toBe(dice));
      expect(texto()).not.toContain(tx.hechoTexto.slice(10));
    }
  });

  it('si el buzón lo cerró pero la respuesta se perdió, al repetir lo da por enviado', async () => {
    let n = 0;
    await enviaCon((r) => (r !== 'cierra' ? { status: 200 } : ++n === 1 ? null : { status: 409, cuerpo: { error: 'enviado' } }));
    await vi.waitFor(() => expect(texto()).toContain(tx.hecho));
  });

  it('al salir con algo escrito, el navegador avisa; después de enviar, no', async () => {
    const sale = () => { const e = new Event('beforeunload', { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented; };
    await dentro();
    minimo();
    expect(sale()).toBe(true);
    manda();
    await vi.waitFor(() => expect(texto()).toContain(tx.hecho));
  });
});

describe('las reglas sueltas', () => {
  it('las condiciones, como en la base del ERP', () => {
    const r = { a: { x: true }, f: [{ y: 'AD' }, { y: 'ES' }] };
    expect(cumple(true, r, 'a', null)).toBe(true);
    expect(cumple(undefined, r, 'a', null)).toBe(false);
    expect(cumple({ campo: 'a.x', es: true }, r, 'a', null)).toBe(true);
    expect(cumple({ campo: 'z.x', es: true }, r, 'a', null)).toBe(false);
    expect(cumple({ campo: 'f.y', es: 'ES' }, r, 'f', 0)).toBe(false);
    expect(cumple({ campo: 'f.y', es: 'ES' }, r, 'a', null)).toBe(true);
    expect(cumple({ alguna: [false, { campo: 'f.y', es: 'ES' }] }, r, 'f', 1)).toBe(true);
    expect(cumple({ alguna: [] }, r, 'f', 1)).toBe(false);
  });
  it('los países y los ficheros', () => {
    expect(new Set(PAISES).size).toBe(PAISES.length);
    expect(PAISES).toHaveLength(250); // los 249 de ISO 3166-1 y Kosovo (XK)
    expect(ficheroVale(new Uint8Array([0xff, 0xd8, 0xff]))).toBe(true);
    expect(ficheroVale(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe(true);
    expect(ficheroVale(new Uint8Array())).toBe(false);
  });
  it('los dos idiomas llevan los mismos marcadores', () => {
    const m = (x: string) => (x.match(/\{\w+\}/g) ?? []).sort();
    for (const k of Object.keys(tx) as (keyof typeof tx)[]) expect(m(TEXTOS_KYC.ca[k]), k).toEqual(m(tx[k]));
  });
});

describe('la página construida (dist/)', () => {
  const DIST = join(process.cwd(), 'dist');
  const lee = (r: string) => readFileSync(join(DIST, r), 'utf8');
  it('existe en catalán y castellano, sin índice y sin nada de fuera', () => {
    for (const i of ['ca', 'es']) {
      const html = lee(`${i}/kyc/index.html`);
      expect(html).toContain('<meta name="robots" content="noindex, nofollow">');
      expect(html).toContain(`<html lang="${i}">`);
      expect(html).not.toMatch(/(src|href)="https?:/);
      for (const m of html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)) expect(lee(m[1]!)).not.toMatch(/cloudflareinsights|googletagmanager|clarity\.ms|\/api\/evento/);
    }
    expect(existsSync(join(DIST, 'en/kyc'))).toBe(false);
  });
  it('nadie la enlaza y no sale en el mapa del sitio', () => {
    expect(lee('sitemap.xml')).not.toContain('/kyc/');
    const mira = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? mira(join(d, e.name)) : /\.(html|txt)$/.test(e.name) ? [join(d, e.name)] : []));
    for (const f of mira(DIST)) expect(readFileSync(f, 'utf8'), f).not.toMatch(/href="[^"]*\/kyc\//);
  });
  it('su política de contenido es la de worker/csp.ts, obligatoria, en los dos idiomas', () => {
    const h = lee('_headers');
    for (const i of ['ca', 'es']) {
      const desde = h.indexOf(`\n/${i}/kyc/*\n`);
      expect(desde).toBeGreaterThan(-1);
      expect(h.slice(desde + 1).split('\n').slice(1, 5).map((l) => l.trim())).toEqual([
        '! Content-Security-Policy-Report-Only', `Content-Security-Policy: ${POLITICA_KYC}`, 'Cache-Control: no-store', 'X-Robots-Tag: noindex, nofollow',
      ]);
    }
  });
});
