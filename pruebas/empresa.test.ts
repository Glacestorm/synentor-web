import { describe, expect, it } from 'vitest';
import { EMPRESA } from '../src/datos/empresa';

// Los datos de contacto de la web son SIEMPRE los de la empresa (diseño, §9 y §15.6).
describe('datos de la empresa', () => {
  it('el correo es el de la empresa', () => {
    expect(EMPRESA.correo).toBe('admin@synentor.com');
  });

  it('el teléfono es el de la empresa', () => {
    expect(EMPRESA.telefono.enlace).toBe('+376692069');
  });

  it('la sociedad, constituida, sin «en constitución» y con el NRT que dio gerencia (16/12/2026)', () => {
    expect(EMPRESA.razonSocial).toBe('SYNENTOR, S.L.U.');
    expect('estado' in EMPRESA).toBe(false);
    expect(EMPRESA.nrt).toBe('L-722993-T');
    // Forma del NRT andorrano: letra, seis cifras y letra.
    expect(EMPRESA.nrt.replace(/-/g, '')).toMatch(/^[A-Z]\d{6}[A-Z]$/);
  });

  it('la dirección es la nueva (gerencia, 16/12/2026)', () => {
    expect(EMPRESA.direccion).toEqual({
      linea: 'C/ Prat del Rogetó, 3',
      codigoPostal: 'AD700',
      localidad: 'Les Escaldes-Engordany',
      pais: 'Andorra',
    });
    expect(JSON.stringify(EMPRESA)).not.toMatch(/Carlemany/);
  });

  it('la página de LinkedIn es la de la empresa (gerencia, 15/11/2026)', () => {
    expect(EMPRESA.redes.linkedin).toBe('https://www.linkedin.com/company/145468024/');
  });

  it('ningún dato apunta a un correo personal', () => {
    expect(JSON.stringify(EMPRESA)).not.toMatch(/gmail|hotmail|outlook|yahoo/i);
  });
});
