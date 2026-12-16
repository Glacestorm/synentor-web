// «Qué incluye»: mismos puntos en cada idioma y nada de lo que el diseño no deja anunciar (§6).
import { describe, expect, it } from 'vitest';
import { INCLUYE } from '../src/i18n/incluye';
import { IDIOMAS } from '../src/i18n/idiomas';
import { MODULOS } from '../src/lib/precios/tarifa';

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
