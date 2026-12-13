import { describe, expect, it } from 'vitest';
import { TEXTOS, rellena } from '../src/i18n/t';
import { TARIFA } from '../src/lib/precios/tarifa';

// Gerencia, 13/12/2026: en cada renovación, la cuota se actualiza con el IPC de Andorra, como mucho un 5 %.
describe('actualización anual por el IPC', () => {
  it('el tope está en la tarifa y es del 5 %', () => {
    expect(TARIFA.actualizacionAnual.tope).toBe(0.05);
  });

  for (const [idioma, textos] of Object.entries(TEXTOS)) {
    it(`${idioma}: las condiciones citan el IPC con el tope como parámetro, sin cifra escrita a mano`, () => {
      const puntos = textos!.precios.condiciones.puntos as readonly string[];
      const clausula = puntos.filter((p) => p.includes('{ipc}'));
      expect(clausula).toHaveLength(1);
      expect(clausula[0]).toMatch(/IPC|CPI|Verbraucherpreisindex|prezzi al consumo/);
      expect(clausula[0]).toMatch(/Andorr/);
      expect(clausula[0]).not.toMatch(/5\s?%/);
      expect(rellena(clausula[0], { ipc: '5 %' })).toContain('5 %');
    });
  }
});
