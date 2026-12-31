// Los textos del examen público: cada código tiene el suyo, y los siete idiomas dicen lo mismo.
/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TEXTOS_EXAMEN } from '../src/i18n/examen/pagina';
import { IDIOMAS } from '../src/i18n/idiomas';
import { PUNTOS } from '../src/lib/examen/nota';
import { MOTIVOS, TEXTOS_PUNTOS, VISTO } from '../src/lib/examen/textos';

const marcas = (t: string) => (t.match(/\{[a-zA-Z]+\}/g) ?? []).sort();
/** Un objeto de textos, en una sola lista «camino → texto». */
const plano = (o: object, camino = ''): [string, string][] =>
  Object.entries(o).flatMap(([k, v]) => (typeof v === 'string' ? [[camino + k, v] as [string, string]] : plano(v as object, `${camino}${k}.`)));

describe('textos del examen', () => {
  it('cada código que puede dar el motor tiene su texto', () => {
    const codigo = ['src/lib/examen/reglas.ts', 'worker/examina.ts'].map((f) => readFileSync(f, 'utf8')).join('\n');
    const conTexto = new Set(Object.keys(VISTO).map((k) => k.split(':')[1]!));
    let vistos = 0;
    for (const [, estado, resto] of codigo.matchAll(/mide\('(\w+)', ([^)]*)/g)) {
      for (const [, c] of resto!.split('{')[0]!.replace(/=== '\w+'/g, '').matchAll(/'(\w+)'/g)) {
        vistos++;
        if (estado === 'sin_datos') expect(MOTIVOS, c).toHaveProperty(c!);
        else expect(conTexto, c).toContain(c);
      }
    }
    for (const [, c] of codigo.matchAll(/SinDatos\('(\w+)'\)/g)) expect(MOTIVOS, c).toHaveProperty(c!);
    expect(vistos).toBeGreaterThan(40);
  });

  it('lo que está mal dice siempre cómo se arregla, y cada punto tiene nombre', () => {
    for (const [k, [, hacer]] of Object.entries(VISTO)) {
      const bien = /:(no_se_ven|redirige|solo_cifrada|vale|no_hay|protegidas|nada|las_corrige|esta|por_defecto|no_se_ve|estricta|suave|la_de_otro|rechaza|aparta|hay)$/.test(k) && k !== 'claves:hay';
      expect(Boolean(hacer), k).toBe(!bien);
    }
    for (const p of PUNTOS) expect(TEXTOS_PUNTOS.es).toHaveProperty(p);
  });

  it.each(IDIOMAS)('%s: mismas claves y mismos huecos que el castellano, y nada sin traducir', (idioma) => {
    for (const [suyo, es] of [[plano(TEXTOS_PUNTOS[idioma]), plano(TEXTOS_PUNTOS.es)], [plano(TEXTOS_EXAMEN[idioma]), plano(TEXTOS_EXAMEN.es)]] as const) {
      expect(suyo.map(([k]) => k).sort()).toEqual(es.map(([k]) => k).sort());
      const de = new Map(es);
      for (const [k, t] of suyo) {
        expect(t.trim(), k).not.toBe('');
        expect(marcas(t), k).toEqual(marcas(de.get(k)!));
        if (idioma !== 'es' && t.length > 45) expect(t, k).not.toBe(de.get(k));
      }
    }
  });

  it.each(IDIOMAS)('%s: título y descripción caben en el buscador, y no se promete de más', (idioma) => {
    const t = TEXTOS_EXAMEN[idioma];
    expect(t.titulo.length).toBeLessThanOrEqual(60);
    expect(t.descripcion.length).toBeLessThanOrEqual(160);
    const todo = [...plano(t), ...plano(TEXTOS_PUNTOS[idioma])].map(([, x]) => x).join('\n');
    expect(todo).not.toMatch(/100 ?%|garanti|único|\bEscudo\b/i);
  });
});
