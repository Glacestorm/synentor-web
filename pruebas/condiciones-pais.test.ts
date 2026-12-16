// Condiciones y precio por país (estudio de jurisdicciones, 16/12/2026; MUESTRA sin publicar).
import { describe, expect, it } from 'vitest';
import { calcula, type Seleccion } from '../src/lib/precios/calcula';
import { CONDICIONES, ajusteDe, condicionesDe } from '../src/lib/precios/condicionesPais';
import { OTROS_UE, PAISES } from '../src/lib/precios/disponibilidad';
import { importeTarifa } from '../src/lib/precios/pagable';
import { lineasCondiciones } from '../src/lib/precios/textoCondiciones';
import { TARIFA } from '../src/lib/precios/tarifa';
import { CONDICIONES_PAIS } from '../src/i18n/condicionesPais';
import { IDIOMAS } from '../src/i18n/idiomas';
import { textos } from '../src/i18n/t';
import { paisConfigurador } from '../worker/idioma';

const muv = (pais: Seleccion['pais'], pago: Seleccion['pago'] = 'anual'): Seleccion => ({
  pais, modalidad: 'A', pago, suite: false, paquete: 'ninguno', empresas: [], usuarios: 1, muvUsuarios: 2,
});

const claves = (o: object): string[] =>
  Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? claves(v).map((x) => `${k}.${x}`) : [k])).sort();

describe('condiciones por país', () => {
  it('cada país del selector tiene condiciones y nombre en los 7 idiomas', () => {
    for (const p of PAISES) expect(CONDICIONES[p]).toBeDefined();
    for (const i of IDIOMAS) for (const p of PAISES) expect(textos(i).precios.configurador.paises[p]).toBeTruthy();
  });

  it('mismas claves de texto en todos los idiomas', () => {
    const es = claves(CONDICIONES_PAIS.es);
    for (const i of IDIOMAS) expect(claves(CONDICIONES_PAIS[i])).toEqual(es);
  });

  it('el aviso de una revisión llega antes que el plazo para no renovar (así uno se puede ir sin coste)', () => {
    for (const p of PAISES) {
      const c = condicionesDe(p);
      expect(c.avisoRevisionDias).toBeGreaterThan(c.avisoBajaDias);
      expect(c.permanenciaMeses).toBeLessThanOrEqual(12);
    }
  });

  it('impuesto: IGI solo en Andorra; inversión del sujeto pasivo en la UE; Suiza, adquisiciones; fuera, propuesta', () => {
    expect(condicionesDe('AD').impuesto).toBe('igi');
    for (const p of ['ES', 'PT', 'FR', 'IT', 'DE', 'BE', 'LU', 'UE'] as const) expect(condicionesDe(p).impuesto).toBe('inversion-ue');
    expect(condicionesDe('CH').impuesto).toBe('adquisicion-ch');
    expect(condicionesDe('OTRO').impuesto).toBe('propuesta');
  });

  it('Italia firma aparte la renovación; Francia revisa con Syntec; el Reglamento de Datos solo en la UE', () => {
    expect(condicionesDe('IT').renovacion).toBe('firma-especifica');
    expect(condicionesDe('FR').indice).toBe('syntec');
    expect(condicionesDe('AD').cambioProveedorMeses).toBeNull();
    expect(condicionesDe('CH').cambioProveedorMeses).toBeNull();
    expect(condicionesDe('BE').cambioProveedorMeses).toBe(2);
  });
});

describe('precio por país', () => {
  it('el mismo precio neto en Andorra y en toda la UE (geobloqueo); solo Suiza lleva ajuste', () => {
    const base = calcula(muv('AD')).cuotaMensual;
    for (const p of ['ES', 'PT', 'FR', 'IT', 'DE', 'BE', 'LU', 'UE'] as const) {
      expect(ajusteDe(p)).toBe(0);
      expect(calcula(muv(p)).cuotaMensual).toBe(base);
    }
    const ch = calcula(muv('CH'));
    expect(ch.lineas.find((l) => l.clave === 'ajuste-pais')!.importe).toBeCloseTo(base * TARIFA.ajustePais.CH, 2);
    expect(ch.cuotaMensual).toBeCloseTo(base * (1 + TARIFA.ajustePais.CH), 2);
  });

  it('el recargo mensual se calcula después del ajuste', () => {
    const p = calcula(muv('CH', 'mensual'));
    expect(p.recargoMensual).toBeCloseTo(p.subtotal * TARIFA.recargoMensual, 2);
    expect(p.subtotal).toBeCloseTo(calcula(muv('CH')).cuotaMensual, 2);
  });

  it('fuera de la UE y de Suiza: propuesta, sin pago en la web', () => {
    const p = calcula(muv('OTRO'));
    expect(p.requierePropuesta).toBe(true);
    expect(p.avisos).toContain('pais-propuesta');
    expect(importeTarifa(muv('OTRO'))).toBeNull();
    expect(importeTarifa(muv('BE'))).not.toBeNull();
  });

  it('el país de la conexión: los de la tarifa, el resto de la UE como «UE» y lo demás «OTRO»', () => {
    expect(paisConfigurador('be')).toBe('BE');
    expect(paisConfigurador('CH')).toBe('CH');
    expect(paisConfigurador('NL')).toBe('UE');
    expect(OTROS_UE).toHaveLength(20);
    expect(paisConfigurador('US')).toBe('OTRO');
  });
});

describe('líneas de condiciones', () => {
  const t = CONDICIONES_PAIS.es;
  it('Andorra, anual: renovación tácita con 60 días, IPC de Andorra con tope e IGI', () => {
    const k = lineasCondiciones({ pais: 'AD', pago: 'anual', modalidad: 'A', nombrePais: 'Andorra' }, t, 'es');
    expect(k.titulo).toBe('Condiciones en Andorra');
    expect(k.lineas[0]).toContain('60 días');
    expect(k.lineas[1]).toContain('IPC de Andorra');
    expect(k.lineas.at(-1)).toContain('IGI');
  });
  it('Italia: firma aparte; mensual: sin permanencia; Francia con modalidad B: cambio de proveedor', () => {
    expect(lineasCondiciones({ pais: 'IT', pago: 'anual', modalidad: 'A', nombrePais: 'Italia' }, t, 'es').lineas[0]).toContain('1341');
    const mensual = lineasCondiciones({ pais: 'ES', pago: 'mensual', modalidad: 'A', nombrePais: 'España' }, t, 'es').lineas;
    expect(mensual[0]).toContain('sin permanencia');
    expect(mensual[1]).toContain('Una vez al año');
    const fr = lineasCondiciones({ pais: 'FR', pago: 'anual', modalidad: 'B', nombrePais: 'Francia' }, t, 'es').lineas;
    expect(fr.join(' ')).toContain('Syntec');
    expect(fr.join(' ')).toContain('Reglamento de Datos');
  });
  it('fuera: solo la línea de la propuesta; todos los idiomas sin marcadores sueltos', () => {
    const fuera = lineasCondiciones({ pais: 'OTRO', pago: 'anual', modalidad: 'A', nombrePais: 'x' }, t, 'es');
    expect(fuera.lineas).toHaveLength(1);
    expect(fuera.titulo).toBe('Condiciones fuera de la UE y de Suiza');
    for (const i of IDIOMAS)
      for (const p of PAISES)
        for (const pago of ['anual', 'mensual'] as const) {
          const k = lineasCondiciones({ pais: p, pago, modalidad: 'B', nombrePais: 'x' }, CONDICIONES_PAIS[i], i);
          expect([k.titulo, ...k.lineas].join(' ')).not.toMatch(/\{/);
        }
  });
});
