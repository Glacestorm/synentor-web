// Ninguna «en desarrollo» suelta: cada línea en castellano que lo dice pertenece a una marca del registro
// (src/lib/marcasDesarrollo.ts) o es una etiqueta genérica, y una marca ya disponible no deja rastro. Así el vigilante
// del NAS sabe todas las marcas que hay y ninguna se queda olvidada cuando la opción ya funciona.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LINEAS_GENERICAS, MARCAS, marcasParaRobot } from '../src/lib/marcasDesarrollo';
import { estadoModulo, type Producto } from '../src/lib/precios/disponibilidad';
import { MODULOS } from '../src/lib/precios/tarifa';

function ficheros(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const r = join(dir, n);
    if (statSync(r).isDirectory()) return ficheros(r);
    return /\.(ts|astro|json|mjs)$/.test(n) && !r.endsWith('marcasDesarrollo.ts') ? [r] : [];
  });
}

/** Las líneas en castellano que dicen «en desarrollo» o «en breve» (las de los otros idiomas tienen las mismas claves y posiciones). */
const LINEAS = ficheros('src').flatMap((f) =>
  readFileSync(f, 'utf8')
    .split('\n')
    .map((texto, i) => ({ donde: `${f}:${i + 1}`, texto }))
    .filter((l) => /en desarrollo|en breve/i.test(l.texto)),
);

const deMarca = (texto: string) => MARCAS.filter((m) => m.lineas.some((r) => r.test(texto)));
const generica = (texto: string) => LINEAS_GENERICAS.some((r) => r.test(texto));

describe('marcas «en desarrollo»', () => {
  it('hay líneas que revisar (si sale 0, el lector se ha roto)', () => {
    expect(LINEAS.length).toBeGreaterThan(10);
  });

  it('cada línea es de una sola marca o es genérica', () => {
    for (const l of LINEAS) {
      const marcas = deMarca(l.texto);
      if (marcas.length === 0) expect(generica(l.texto), `sin marca en el registro: ${l.donde}: ${l.texto.trim()}`).toBe(true);
      else expect(marcas.map((m) => m.id), l.donde).toHaveLength(1);
    }
  });

  it('una marca disponible no deja ninguna línea, y cada línea de una marca en desarrollo existe', () => {
    for (const m of MARCAS) {
      for (const r of m.lineas) {
        const n = LINEAS.filter((l) => r.test(l.texto)).length;
        if (m.estado === 'disponible') expect(n, `${m.id}: ${r}`).toBe(0);
        else expect(n, `${m.id}: ${r} no está en la web`).toBeGreaterThan(0);
      }
    }
  });

  it('España: lo «inminente» de disponibilidad.ts es exactamente lo de las marcas en desarrollo', () => {
    const productos: Producto[] = ['base', ...MODULOS, 'muv'];
    const inminentes = productos.filter((p) => estadoModulo('ES', p) === 'inminente').sort();
    const deMarcas = MARCAS.filter((m) => m.estado === 'en_desarrollo').flatMap((m) => m.espana ?? []).sort();
    expect(inminentes).toEqual(deMarcas);
    for (const m of MARCAS.filter((x) => x.estado === 'disponible')) {
      for (const p of m.espana ?? []) expect(estadoModulo('ES', p as Producto), `${m.id}/${p}`).toBe('disponible');
    }
  });

  it('cada marca tiene id único, condiciones y, si está disponible, fecha y motivo', () => {
    expect(new Set(MARCAS.map((m) => m.id)).size).toBe(MARCAS.length);
    for (const m of MARCAS) {
      expect(m.condiciones.length, m.id).toBeGreaterThan(0);
      for (const c of m.condiciones) {
        if (c.tipo === 'erp') expect(c.capacidad, m.id).toMatch(/^[a-z]+(\.[a-z0-9-]+)+$/);
        else expect(c.que.length, m.id).toBeGreaterThan(10);
      }
      if (m.estado === 'disponible') {
        expect(m.quitada?.fecha, m.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(m.quitada?.motivo.length, m.id).toBeGreaterThan(10);
      } else expect(m.quitada, m.id).toBeUndefined();
    }
  });

  it('docs/marcas-en-desarrollo.json (lo que lee el robot) está al día: npm run marcas-desarrollo', () => {
    const json = JSON.parse(readFileSync('docs/marcas-en-desarrollo.json', 'utf8'));
    expect(json).toEqual({ formato: 'marcas/1', marcas: JSON.parse(JSON.stringify(marcasParaRobot())) });
  });
});
