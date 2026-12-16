// Un solo precio (16/12/2026): del artículo SYN-* del ERP a la cifra de tarifa.ts, y su edición en el texto.
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { cifrasDeArticulos, editaCifras, textoRuta } from '../src/lib/precios/desdeErp';
import { TARIFA } from '../src/lib/precios/tarifa';

const FUENTE = readFileSync('src/lib/precios/tarifa.ts', 'utf8');
const mapa = cifrasDeArticulos();

describe('artículo del ERP → cifra de la tarifa', () => {
  it('la Base, los módulos, los paquetes, MUV y los tramos salen cada uno de su cifra', () => {
    const r = (c: string) => textoRuta(mapa.get(c)!);
    expect(r('SYN-BASE')).toBe('base.cuota');
    expect(r('SYN-MOD-JURIDICO')).toBe('modulos.juridico.cuota');
    expect(r('SYN-PAQ-MICRO')).toBe('paqueteMicro.cuota');
    expect(r('SYN-MOD-RRHH-PERSONA-26')).toBe('modulos.rrhh.porPersona[1].precio');
    expect(r('SYN-MUV-TRAMO-3')).toBe('muv.tramos[2].precio');
    expect(r('SYN-MODALIDAD-B')).toBe('modalidadB');
  });

  it('medir no deja la tarifa cambiada', () => {
    expect(TARIFA.base.cuota).toBe(149);
    expect(TARIFA.muv.tramos[2]!.precio).toBe(79);
  });

  it('la consultoría y el porcentaje a éxito no se cambian desde el ERP', () => {
    expect(mapa.has('SYN-ENE-EXITO')).toBe(false);
    expect([...mapa.keys()].some((c) => c.startsWith('SYN-CON-'))).toBe(false);
  });
});

describe('edición de tarifa.ts', () => {
  it('cambia solo las cifras pedidas y deja el resto del texto igual', () => {
    const r = editaCifras(FUENTE, [{ codigo: 'SYN-BASE', precio: 159 }, { codigo: 'syn-muv-tramo-2', precio: 84.5 }], mapa, ts);
    expect(r.errores).toEqual([]);
    expect(r.hechos).toEqual([
      { codigo: 'SYN-BASE', ruta: 'base.cuota', antes: 149, despues: 159 },
      { codigo: 'SYN-MUV-TRAMO-2', ruta: 'muv.tramos[1].precio', antes: 89, despues: 84.5 },
    ]);
    expect(r.texto).toContain('base: { cuota: 159, usuariosIncluidos: 5 }');
    expect(r.texto).toContain('{ hasta: 15, precio: 84.5 }');
    expect(r.texto.length).toBe(FUENTE.length + 2);
  });

  it('con un código que no es de una cifra, un precio raro o repetido, no cambia nada', () => {
    for (const cambios of [
      [{ codigo: 'SYN-BASE', precio: 159 }, { codigo: 'SYN-CON-DIAGNOSTICO-IA-EXPRESS', precio: 1 }],
      [{ codigo: 'SYN-BASE', precio: -1 }],
      [{ codigo: 'SYN-BASE', precio: 1.234 }],
      [{ codigo: 'SYN-BASE', precio: 150 }, { codigo: 'SYN-BASE', precio: 151 }],
      [{ codigo: 'SYN-NO-EXISTE', precio: 10 }],
    ]) {
      const r = editaCifras(FUENTE, cambios, mapa, ts);
      expect(r.errores.length, JSON.stringify(cambios)).toBeGreaterThan(0);
      expect(r.texto).toBe(FUENTE);
      expect(r.hechos).toEqual([]);
    }
  });

  it('sin `export const TARIFA` lo dice', () => {
    expect(editaCifras('export const OTRA = {};', [{ codigo: 'SYN-BASE', precio: 1 }], mapa, ts).errores[0]).toContain('TARIFA');
  });
});
