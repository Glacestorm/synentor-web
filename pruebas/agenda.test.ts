// La agenda de demostraciones: qué días y horas se ofrecen (src/lib/agenda.ts) y adónde llevan los botones.
import { describe, expect, it } from 'vitest';
import { esFestivo, horasDelDia, huecos, instante, pascua, tramoDe } from '../src/lib/agenda';
import { enlaceDemostracion, TEXTOS_AGENDA } from '../src/i18n/agenda';
import { AGENDA } from '../src/datos/agenda';

const dias = (ahora: string, ocupado: Parameters<typeof huecos>[1] = []) => huecos(new Date(ahora), ocupado);

describe('los festivos', () => {
  it('Pascua', () => {
    expect([2024, 2025, 2026, 2027, 2028, 2038].map(pascua)).toEqual(['2024-03-31', '2025-04-20', '2026-04-05', '2027-03-28', '2028-04-16', '2038-04-25']);
  });

  it('los 14 de 2026 son los del calendario laboral del ERP, más los dos de la parroquia', () => {
    const todos = Array.from({ length: 365 }, (_, i) => new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10)).filter(esFestivo);
    expect(todos).toEqual([
      '2026-01-01', '2026-01-06', '2026-02-16', '2026-03-14', '2026-04-03', '2026-04-06', '2026-05-01', '2026-05-25', '2026-07-25', '2026-07-26',
      '2026-08-15', '2026-09-08', '2026-11-01', '2026-12-08', '2026-12-25', '2026-12-26',
    ]);
  });
});

describe('las horas', () => {
  it('media hora con quince minutos libres detrás, de 15 a 17', () => {
    expect(horasDelDia()).toEqual(['15:00', '15:45', '16:30']);
  });

  it('son las de Andorra en invierno y en verano, también el día del cambio de hora', () => {
    expect(instante('2027-01-12', '15:00').toISOString()).toBe('2027-01-12T14:00:00.000Z');
    expect(instante('2027-07-12', '15:00').toISOString()).toBe('2027-07-12T13:00:00.000Z');
    expect(instante('2027-03-28', '15:00').toISOString()).toBe('2027-03-28T13:00:00.000Z');
    expect(instante('2027-10-31', '15:00').toISOString()).toBe('2027-10-31T14:00:00.000Z');
  });
});

describe('los huecos', () => {
  it('ni domingos ni festivos; los sábados sí; como mucho a 30 días', () => {
    const d = dias('2026-12-23T08:00:00Z');
    expect(d[0]).toEqual({ fecha: '2026-12-24', horas: ['15:00', '15:45', '16:30'] });
    const fechas = d.map((x) => x.fecha);
    for (const no of ['2026-12-25', '2026-12-26', '2026-12-27', '2027-01-01', '2027-01-03', '2027-01-06']) expect(fechas).not.toContain(no);
    expect(fechas).toContain('2027-01-02'); // sábado
    expect(fechas.at(-1)).toBe('2027-01-21'); // el 22 a las 15 h ya pasa de 30 días
  });

  it('con 24 horas de antelación, hora a hora', () => {
    expect(dias('2027-01-11T14:30:00Z')[0]).toEqual({ fecha: '2027-01-12', horas: ['15:45', '16:30'] });
    expect(dias('2027-01-11T15:31:00Z')[0]!.fecha).toBe('2027-01-13');
  });

  it('una cita quita las horas que toca, y solo esas', () => {
    const horas = (inicio: string, fin: string) => dias('2027-01-10T08:00:00Z', [{ inicio: new Date(inicio), fin: new Date(fin) }]).find((d) => d.fecha === '2027-01-12')?.horas;
    expect(horas('2027-01-12T14:10:00Z', '2027-01-12T14:15:00Z')).toEqual(['15:45', '16:30']);
    expect(horas('2027-01-12T14:30:00Z', '2027-01-12T14:45:00Z')).toEqual(['15:00', '15:45', '16:30']); // justo en el descanso
    expect(horas('2027-01-12T15:00:00Z', '2027-01-12T15:40:00Z')).toEqual(['15:00']);
    expect(horas('2027-01-11T00:00:00Z', '2027-01-14T00:00:00Z')).toBeUndefined(); // varios días enteros
  });

  it('una cita dura media hora', () => {
    const t = tramoDe('2027-01-12', '16:30');
    expect((t.fin.getTime() - t.inicio.getTime()) / 60_000).toBe(AGENDA.duracionMin);
  });
});

describe('los textos y los botones', () => {
  it('los dos idiomas tienen los mismos huecos', () => {
    const marcas = (o: unknown) => JSON.stringify(o).match(/\{[a-z]+\}/g);
    expect(marcas(TEXTOS_AGENDA.ca)).toEqual(marcas(TEXTOS_AGENDA.es));
  });

  it('apagada, a Contacto; encendida, a la agenda donde existe', () => {
    expect(enlaceDemostracion('es', false)).toBe('/es/contacto/?asunto=demostracion');
    expect(enlaceDemostracion('es', true)).toBe('/es/reserva-demostracion/');
    expect(enlaceDemostracion('ca', true)).toBe('/ca/reserva-demostracio/');
    expect(enlaceDemostracion('fr', true)).toBe('/fr/contact/?asunto=demostracion');
  });
});
