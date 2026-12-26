// Tarifas aprobadas por gerencia el 14/11/2026 (energía, migraciones, convivencia, portal del empleado, centralita) y el
// módulo C. Eléctrica en el configurador. Importes del diseño (§7.4 ter), escritos a mano a propósito: la prueba vigila
// que nadie los cambie sin decisión de gerencia.
import { describe, expect, it } from 'vitest';
import { TARIFA, MODULOS } from '../src/lib/precios/tarifa';
import { calcula, cuotaPortal, type Seleccion } from '../src/lib/precios/calcula';
import { estadoModulo } from '../src/lib/precios/disponibilidad';

const base: Seleccion = {
  pais: 'ES',
  modalidad: 'A',
  pago: 'anual',
  suite: true,
  paquete: 'ninguno',
  empresas: [{ modulos: [], personas: 0 }],
  usuarios: 5,
  muvUsuarios: 0,
};

describe('C. Eléctrica, módulo para asesores energéticos', () => {
  it('cuesta 79 € al mes y está en la lista de módulos', () => {
    expect(MODULOS).toContain('electrica');
    expect(TARIFA.modulos.electrica).toEqual({ cuota: 79 });
  });

  it('solo es para España: en Andorra y en los demás países, a medida', () => {
    expect(estadoModulo('ES', 'electrica')).toBe('disponible');
    expect(estadoModulo('AD', 'electrica')).toBe('a_medida');
    expect(estadoModulo('FR', 'electrica')).toBe('a_medida');
    expect(estadoModulo('OTRO', 'electrica')).toBe('a_medida');
  });

  it('en Andorra lo demás sigue disponible', () => {
    for (const m of ['compras', 'ventas_crm', 'rrhh', 'fiscal', 'juridico', 'pbc', 'productos', 'tpv'] as const) {
      expect(estadoModulo('AD', m)).toBe('disponible');
    }
    expect(estadoModulo('AD', 'base')).toBe('disponible');
    expect(estadoModulo('AD', 'muv')).toBe('disponible');
  });

  it('el configurador lo cobra con la Base y 5 usuarios: 164 + 79 = 243 €', () => {
    expect(calcula({ ...base, empresas: [{ modulos: ['electrica'], personas: 0 }] }).cuotaMensual).toBe(243);
  });

  it('en Andorra, pedirlo obliga a una propuesta', () => {
    const p = calcula({ ...base, pais: 'AD', empresas: [{ modulos: ['electrica'], personas: 0 }] });
    expect(p.requierePropuesta).toBe(true);
  });
});

describe('solo el portal del empleado', () => {
  it('59 € al mes hasta 10 personas; 4 € por persona más', () => {
    expect(cuotaPortal(1)).toBe(59);
    expect(cuotaPortal(10)).toBe(59);
    expect(cuotaPortal(12)).toBe(67);
    expect(cuotaPortal(40)).toBe(59 + 30 * 4);
  });

  it('cifras raras no rompen el cálculo', () => {
    expect(cuotaPortal(-3)).toBe(59);
    expect(cuotaPortal(Number.NaN)).toBe(59);
    expect(cuotaPortal(11.7)).toBe(63);
  });

  // Gerencia, 22/11/2026: la jornada sube a 790 €, pero este precio cerrado no se ha pedido tocarlo y sigue en 720 €.
  it('implantación: 720 €, un precio cerrado que no sigue a la jornada', () => {
    expect(TARIFA.portalEmpleado).toEqual({ cuota: 59, personasIncluidas: 10, personaAdicional: 4, implantacion: 720 });
  });
});

describe('tarifas de servicios aprobadas el 14/11/2026', () => {
  it('energía', () => {
    expect(TARIFA.energia).toEqual({
      estudioParticular: 49,
      estudioEmpresaPorSuministro: 290,
      exito: 0.3,
      monitorizacion: {
        vivienda: { instalacionDesde: 690, cuota: 19 },
        pyme: { instalacionDesde: 2900, cuota: 49 },
        edificio: { instalacionDesde: 6900, cuota: 99 },
        granConsumidor: { cuotaDesde: 290 },
      },
    });
  });

  // Gerencia, 22/11/2026: estos precios cerrados de 720 y 1.440 € no cambian aunque la jornada pase a 790 €.
  it('migraciones y convivencia', () => {
    expect(TARIFA.migracion).toEqual({
      arranque: 1440,
      contabilidadPrimerEjercicio: 1440,
      contabilidadEjercicioAdicional: 720,
      personal: 1440,
      personalHasta: 25,
    });
    expect(TARIFA.convivencia).toEqual({ puestaEnMarcha: 720, cuota: 99, cargasAlMes: 4 });
  });

  it('centralita de IA (próximamente): tres planes y el minuto adicional', () => {
    expect(TARIFA.centralita).toEqual({
      planes: {
        esencial: { cuota: 290, implantacion: 1500, minutos: 1000 },
        avanzada: { cuota: 450, implantacion: 2900, minutos: 2000 },
        elite: { cuota: 890, implantacionDesde: 5900, minutos: 3500 },
      },
      minutoAdicional: 0.15,
    });
  });
});

// Aprobados por gerencia el 14/11/2026 (diseño §18). Escritos a mano a propósito.
describe('Control de costes de compra', () => {
  it('59 € al mes y requiere Compras', () => {
    expect(MODULOS).toContain('costes');
    expect(TARIFA.modulos.costes).toEqual({ cuota: 59, requiere: 'compras' });
  });

  it('disponible donde lo está Compras: Andorra sí; España, inminente; los demás, a medida', () => {
    expect(estadoModulo('AD', 'costes')).toBe('disponible');
    expect(estadoModulo('ES', 'costes')).toBe('inminente');
    expect(estadoModulo('PT', 'costes')).toBe('a_medida');
  });
});

describe('Paquete Gestión (AP7, 14/12/2026)', () => {
  it('179 € más 19 € por usuario, mínimo 5 (16/12/2026, 02:37): la Base, Compras, Ventas y CRM y Fiscal, sin MUV; por separado serían 246 €', () => {
    expect(TARIFA.paqueteGestion).toEqual({ cuota: 179, incluye: ['compras', 'ventas_crm', 'fiscal'], usuariosIncluidos: 0, usuariosMinimos: 5 });
    const suelto = TARIFA.base.cuota + TARIFA.paqueteGestion.incluye.reduce((s, m) => s + TARIFA.modulos[m].cuota, 0);
    expect(suelto).toBe(246);
  });
});

// P1 y P2 (gerencia, 16/12/2026). Escritos a mano a propósito.
describe('Jurídico sin RRHH y paquete Micro (P1 y P2, 16/12/2026)', () => {
  it('Jurídico, 89 € (revisión por módulo, 16/12/2026), ya no exige Recursos humanos', () => {
    expect(TARIFA.modulos.juridico).toEqual({ cuota: 89 });
  });

  it('Micro: 91 € más 19 € por usuario (16/12/2026) con la Base y Fiscal; por separado serían 118 €', () => {
    expect(TARIFA.paqueteMicro).toEqual({ cuota: 91, incluye: ['fiscal'], usuariosIncluidos: 0 });
    expect(TARIFA.base.cuota + TARIFA.modulos.fiscal.cuota).toBe(118);
  });
});

describe('Paquete Obrador', () => {
  it('214 €; con el control de costes, 244 €; Compras, Productos, TPV y RRHH, más 19 € por usuario, mínimo 5 (16/12/2026, 02:37)', () => {
    expect(TARIFA.paqueteObrador).toEqual({
      cuota: 214,
      conCostes: 244,
      incluye: ['compras', 'productos', 'tpv', 'rrhh'],
      usuariosIncluidos: 0,
      usuariosMinimos: 5,
    });
  });
});

describe('Paquete Despachos y gestorías', () => {
  it('169 € con 10 empresas, más 19 € por usuario (16/12/2026); 9 € por empresa hasta 25; 5 € por nómina', () => {
    expect(TARIFA.gestorias).toEqual({
      cuota: 169,
      incluye: ['compras', 'ventas_crm', 'fiscal', 'rrhh'],
      empresasIncluidas: 10,
      usuariosIncluidos: 0,
      usuariosMinimos: 1,
      empresaAdicional: 9,
      porNomina: 5,
      maxEmpresas: 25,
    });
  });
});

// Gerencia, 22/11/2026: tarifa nueva de MUV, jornada de implantación y paquete Completo. Escritos a mano a propósito.
describe('MUV, jornada de implantación y paquete Completo (gerencia, 22/11/2026)', () => {
  it('licencia de MUV: 99 € del 1.º al 5.º usuario, 89 € del 6.º al 15.º y 79 € del 16.º al 100.º; más de 100, a medida', () => {
    expect(TARIFA.muv.tramos).toEqual([
      { hasta: 5, precio: 99 },
      { hasta: 15, precio: 89 },
      { hasta: 100, precio: 79 },
    ]);
    expect(TARIFA.muv.maxSinPropuesta).toBe(100);
  });

  it('nada gratis: la tarifa de MUV no lleva usuarios gratis ni ningún precio a cero', () => {
    expect(Object.keys(TARIFA.muv).sort()).toEqual(['despachos', 'equipos', 'maxSinPropuesta', 'rebajaPrevista', 'tramos']);
    expect(JSON.stringify(TARIFA.muv)).not.toMatch(/gratis/i);
    for (const tramo of TARIFA.muv.tramos) expect(tramo.precio).toBeGreaterThan(0);
    const muv = (muvUsuarios: number) => calcula({ ...base, suite: false, muvUsuarios }).cuotaMensual;
    for (const n of [1, 2, 3, 4, 5]) expect(muv(n)).toBe(n * 99);
  });

  it('despachos pequeños (22/12/2026): 99 € de 2 a 3 personas y 149 € de 4 a 5, por despacho', () => {
    expect(TARIFA.muv.despachos).toEqual({
      minimo: 2,
      cuotas: [{ hasta: 3, precio: 99, soporteHoras: 6 }, { hasta: 5, precio: 149, soporteHoras: 9 }],
      plazas: 10,
    });
  });

  // Gerencia, 16/12/2026: «desde», no fijos (la memoria sube); antes, 2.190 y 6.490 €.
  it('equipos de MUV: dos, de pago único, desde: Básico 2.390 € y Completo 6.900 €', () => {
    expect(TARIFA.muv.equipos).toEqual({ basico: 2390, completo: 6900 });
  });

  it('IA privada 39 € y vigilancia permanente 49 € al mes por instalación (16/12/2026)', () => {
    expect(TARIFA.iaPrivada).toEqual({ cuota: 39 });
    expect(TARIFA.vigilancia).toEqual({ cuota: 49, avisoHoras: 1, respuestaHoras: 4, arregloIncluidoMin: 30 });
  });

  it('jornada de implantación: 790 €; la Suite, desde 3 jornadas; MUV, de 1 a 4', () => {
    expect(TARIFA.implantacion).toEqual({ jornada: 790, minimoSuite: 3, minimoMuv: 1, maximoMuv: 4 });
  });

  // AP21 (gerencia, 22/12/2026): bono de soporte.
  it('soporte: 2 horas al mes incluidas con la Suite; la hora de más, 99 €', () => {
    expect(TARIFA.soporte).toEqual({ horasIncluidasMes: 2, hora: 99 });
  });

  it('paquete Synentor Completo: 234 € más 99 € por usuario, mínimo 5 (16/12/2026, 02:29); Compras, Ventas y CRM y Fiscal', () => {
    expect(TARIFA.paquete).toEqual({
      cuota: 234,
      incluye: ['compras', 'ventas_crm', 'fiscal'],
      usuariosIncluidos: 0,
      usuarioAdicional: 99,
      usuariosMinimos: 5,
    });
  });

  it('precio por usuario (gerencia, 16/12/2026): la Base, 69 €, y 19 € por usuario desde el primero', () => {
    expect(TARIFA.base).toEqual({ cuota: 69, usuariosIncluidos: 0 });
    expect(TARIFA.usuarioAdicional).toBe(19);
    expect(TARIFA.usuariosMinimos).toBe(1);
  });

  it('el pago mensual sigue en +20 % y el IGI de Andorra en el 4,5 %', () => {
    expect(TARIFA.recargoMensual).toBe(0.2);
    expect(TARIFA.igiAndorra).toBe(0.045);
  });
});

// AP5, AP6 y AP8 (gerencia, 15/12/2026; comparativa con la competencia). Escritos a mano a propósito.
describe('RRHH por tramos, tiendas del TPV y usuario adicional (AP5, AP6 y AP8)', () => {
  it('RRHH: 59 € y por persona 18 € hasta la 25.ª, 15 € hasta la 100.ª y 12 € desde la 101.ª', () => {
    expect(TARIFA.modulos.rrhh).toEqual({
      cuota: 59,
      porPersona: [{ hasta: 25, precio: 18 }, { hasta: 100, precio: 15 }, { hasta: null, precio: 12 }],
    });
  });

  it('TPV: 39 € con una tienda; 19 € cada tienda más', () => {
    expect(TARIFA.modulos.tpv).toEqual({ cuota: 39, tiendaAdicional: 19 });
  });

  it('usuario adicional de la Base: 19 € (el del paquete Completo, con MUV, 99 €)', () => {
    expect(TARIFA.usuarioAdicional).toBe(19);
    expect(TARIFA.paquete.usuarioAdicional).toBe(99);
  });
});

// AP10 y AP14 (gerencia, 15/12/2026). Escritos a mano a propósito.
describe('Prevención del blanqueo y garantía de migración (AP10 y AP14)', () => {
  it('Prevención del blanqueo: 49 € hoy; pasa a 69 € cuando haya 3 clientes (la subida no se publica antes)', () => {
    expect(TARIFA.modulos.pbc).toEqual({ cuota: 49, requiere: 'juridico', subidaPrevista: { cuota: 69, clientes: 3 } });
  });

  it('garantía de migración: si no está en marcha en 30 días, el primer mes gratis', () => {
    expect(TARIFA.garantiaMigracion).toEqual({ dias: 30, mesesGratis: 1 });
  });
});

// AP9 (gerencia, 15/12/2026). Escrito a mano a propósito.
describe('Modalidad B (AP9)', () => {
  it('alojado por Synentor en Andorra: 89 € por instalación y mes', () => {
    expect(TARIFA.modalidadB).toBe(89);
  });
});

// AP4 y AP13 (gerencia, 15/12/2026). Ninguna de las dos se enseña en la web. Escritos a mano a propósito.
describe('Prueba del precio de MUV y precio por resultado (AP4 y AP13)', () => {
  it('MUV: con menos de 1 cierre en las 5 primeras propuestas, se propone bajar a 79/69/59 €', () => {
    expect(TARIFA.muv.rebajaPrevista).toEqual({ precios: [79, 69, 59], propuestas: 5, cierres: 1 });
    expect(TARIFA.muv.rebajaPrevista.precios).toHaveLength(TARIFA.muv.tramos.length);
  });

  it('por resultado: la mitad de la cuota, el 15 % del ahorro medido y un tope del doble de la cuota', () => {
    expect(TARIFA.porResultado).toEqual({
      aplicaA: ['costes', 'monitorizacion'],
      parteFija: 0.5,
      ahorro: 0.15,
      topeVeces: 2,
      liquidacionMeses: 3,
      referenciaMeses: 3,
    });
  });
});
