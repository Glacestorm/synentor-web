// «Qué incluye»: mismos puntos en cada idioma y nada de lo que el diseño no deja anunciar (§6).
import { describe, expect, it } from 'vitest';
import { INCLUYE } from '../src/i18n/incluye';
import { IDIOMAS } from '../src/i18n/idiomas';
import { MODULOS } from '../src/lib/precios/tarifa';
import { CAMBIOS_PAIS, puntosIncluye } from '../src/i18n/incluyePais';

describe('INCLUYE', () => {
  const claves = ['base', ...MODULOS, 'muv'] as const;

  it('cada idioma tiene todas las opciones con el mismo número de puntos que el castellano, entre 5 y 8', () => {
    for (const idioma of IDIOMAS) {
      for (const k of claves) {
        const n = INCLUYE[idioma].puntos[k].length;
        expect(n, `${idioma}/${k}`).toBe(INCLUYE.es.puntos[k].length);
        expect(n).toBeGreaterThanOrEqual(5);
        expect(n).toBeLessThanOrEqual(8);
      }
    }
  });

  it('no promete lo del §6 ni superlativos', () => {
    const prohibido = [/100\s?%\s?local/i, /\bSEPA\b/, /\bNIIF\b|\bIFRS\b/, /\bSII\b/, /cierre de ejercicio/i, /\búnic[oa]\b/i, /el mejor/i, /garantiza/i];
    for (const p of INCLUYE.es.puntos ? Object.values(INCLUYE.es.puntos).flat() : []) {
      for (const r of prohibido) expect(p, p).not.toMatch(r);
    }
  });
});

describe('«Qué incluye» según el país', () => {
  const claves = ['base', ...MODULOS, 'muv'] as const;

  it('cada cambio sustituye un punto que existe, en todos los idiomas y en las mismas posiciones que el castellano', () => {
    for (const idioma of IDIOMAS) {
      for (const zona of ['ES', 'OTROS'] as const) {
        const cambios = CAMBIOS_PAIS[idioma][zona];
        expect(Object.keys(cambios).sort(), `${idioma}/${zona}`).toEqual(Object.keys(CAMBIOS_PAIS.es[zona]).sort());
        for (const [k, c] of Object.entries(cambios)) {
          const pos = Object.keys(c!).map(Number);
          expect(pos, `${idioma}/${zona}/${k}`).toEqual(Object.keys(CAMBIOS_PAIS.es[zona][k as never]!).map(Number));
          for (const i of pos) expect(i).toBeLessThan(INCLUYE[idioma].puntos[k as never as (typeof claves)[number]].length);
        }
      }
    }
  });

  it('lo que se sustituye es lo andorrano: con España u otro país no queda nada de Andorra', () => {
    const andorrano = /andorran|\bCASS\b|\bIGI\b|\bBOPA\b|UIFAND|\bDTF\b|Model 900|\bNRT\b/i;
    for (const pais of ['ES', 'FR', 'CH', 'OTRO'] as const) {
      for (const k of claves) {
        for (const p of puntosIncluye('es', pais, k)) {
          if (pais === 'ES' && k === 'muv') continue; // los plazos de España y de Andorra: MUV hace los dos.
          if (k === 'muv') continue;
          expect(p, `${pais}/${k}`).not.toMatch(andorrano);
        }
      }
    }
  });

  it('Andorra sigue igual; España habla del PGC y de la AEAT, sin prometer lo del §6', () => {
    for (const k of claves) expect(puntosIncluye('es', 'AD', k)).toEqual(INCLUYE.es.puntos[k]);
    expect(puntosIncluye('es', 'ES', 'base').join(' ')).toMatch(/Plan General de Contabilidad/);
    expect(puntosIncluye('es', 'ES', 'fiscal').join(' ')).toMatch(/303/);
    const prohibido = [/\bSII\b/, /Intrastat/i, /\bSEPA\b/, /\bNIIF\b/];
    for (const zona of ['ES', 'OTROS'] as const)
      for (const c of Object.values(CAMBIOS_PAIS.es[zona])) for (const p of Object.values(c!)) for (const r of prohibido) expect(p).not.toMatch(r);
  });

  it('España: el PGC y los modelos de la AEAT ya no dicen «en desarrollo»; los impuestos son borradores, nunca presentación', () => {
    const base = Object.values(CAMBIOS_PAIS.es.ES.base!).join(' ');
    const fiscal = Object.values(CAMBIOS_PAIS.es.ES.fiscal!);
    expect(base).not.toMatch(/en desarrollo/);
    for (const p of fiscal) expect(p, p).not.toMatch(/en desarrollo|presentación|se presenta/);
    for (const p of fiscal.slice(0, 3)) expect(p, p).toMatch(/^Borradores/);
  });

  it('lo de España que no está desplegado se dice «en desarrollo inminente» o «a medida»', () => {
    for (const [k, c] of Object.entries(CAMBIOS_PAIS.es.ES)) {
      for (const p of Object.values(c!)) {
        if (k === 'compras' || /Lista de comprobación/.test(p)) continue; // el NIF y la lista no son de un país.
        if (k === 'base' || k === 'fiscal') continue; // desplegados (marcas es-base-pgc y es-fiscal-aeat): la prueba de arriba.
        expect(p, p).toMatch(/en desarrollo inminente|a medida/);
      }
    }
  });
});
