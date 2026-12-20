import { describe, expect, it } from 'vitest';
import { calcula, type Seleccion, cuotaGestoria, cuotaPersonasRrhh } from '../src/lib/precios/calcula';
import { estadoModulo } from '../src/lib/precios/disponibilidad';
import { resuelveDependencias } from '../src/lib/precios/calcula';

// Los importes de estas pruebas son los del diseño aprobado (§7), calculados a mano.
// Precio por usuario (gerencia, 16/12/2026): la Base, 69 € más 19 € por usuario desde el primero; con 5, 164 €.
const base: Seleccion = {
  pais: 'AD',
  modalidad: 'A',
  pago: 'anual',
  suite: true,
  paquete: 'ninguno',
  empresas: [{ modulos: [], personas: 0 }],
  usuarios: 5,
  muvUsuarios: 0,
};

const ejemplo71: Seleccion = {
  ...base,
  empresas: [{ modulos: ['compras', 'rrhh', 'fiscal', 'productos', 'tpv'], personas: 20 }],
};

describe('motor de precios', () => {
  it('el ejemplo del §7.1: 779 € al mes, 35,06 € de IGI (Fiscal a 49 € y precio por usuario, 16/12/2026)', () => {
    const p = calcula(ejemplo71);
    expect(p.cuotaMensual).toBe(779);
    expect(p.igi).toBe(35.06);
    expect(p.totalMensual).toBe(814.06);
    expect(p.requierePropuesta).toBe(false);
  });

  it('solo la Base: 69 € más 19 € por usuario desde el primero; con 5, 164 €', () => {
    expect(calcula(base).cuotaMensual).toBe(164);
    expect(calcula({ ...base, usuarios: 1 }).cuotaMensual).toBe(88);
    // al menos un usuario: con 0 se cobra uno
    expect(calcula({ ...base, usuarios: 0 }).cuotaMensual).toBe(88);
  });

  // AP8 (gerencia, 15/12/2026): el usuario adicional pasa de 15 a 19 €, en contratos nuevos.
  it('cada usuario, 19 €', () => {
    expect(calcula({ ...base, usuarios: 8 }).cuotaMensual).toBe(69 + 8 * 19);
  });

  // AP5 (gerencia, 15/12/2026): RRHH por tramos, cada persona al precio de su tramo; hasta 25 personas, como antes.
  it('RRHH: 18 € las primeras 25 personas, 15 € hasta la 100.ª y 12 € desde la 101.ª', () => {
    const rrhh = (personas: number) =>
      calcula({ ...base, empresas: [{ modulos: ['rrhh'], personas }] }).lineas.find((l) => l.clave === 'personas')?.importe;
    expect(rrhh(1)).toBe(18);
    expect(rrhh(25)).toBe(25 * 18);
    expect(rrhh(26)).toBe(25 * 18 + 15);
    expect(rrhh(50)).toBe(825);
    expect(rrhh(100)).toBe(25 * 18 + 75 * 15);
    expect(rrhh(101)).toBe(25 * 18 + 75 * 15 + 12);
    expect(rrhh(150)).toBe(2175);
    expect(rrhh(0)).toBeUndefined();
    expect(cuotaPersonasRrhh(150)).toBe(2175);
    expect(cuotaPersonasRrhh(-3)).toBe(0);
    expect(cuotaPersonasRrhh(25.9)).toBe(450);
  });

  // AP24 (gerencia, 20/12/2026): en un grupo, los tramos se cuentan por instalación, no por empresa.
  it('RRHH en un grupo: los tramos siguen de una empresa a la siguiente', () => {
    const tres = calcula({
      ...base,
      empresas: [40, 40, 40].map((personas) => ({ modulos: ['rrhh'] as const, personas })),
    }).lineas.filter((l) => l.clave === 'personas');
    expect(tres.map((l) => l.importe)).toEqual([25 * 18 + 15 * 15, 40 * 15, 20 * 15 + 20 * 12]);
    expect(tres.reduce((a, l) => a + l.importe, 0)).toBe(cuotaPersonasRrhh(120));
    expect(cuotaPersonasRrhh(120)).toBe(1815);
  });

  // AP6 (gerencia, 15/12/2026): la cuota del TPV incluye una tienda; cada una más, 19 €.
  it('TPV: una tienda en la cuota; a partir de la segunda, 19 € cada una', () => {
    const tpv = (tiendas?: number) => calcula({ ...base, empresas: [{ modulos: ['tpv'], personas: 0, tiendas }] });
    expect(tpv().cuotaMensual).toBe(164 + 39);
    expect(tpv(1).cuotaMensual).toBe(164 + 39);
    expect(tpv(0).cuotaMensual).toBe(164 + 39);
    expect(tpv(3).lineas.find((l) => l.clave === 'tpv-tiendas')).toEqual({ clave: 'tpv-tiendas', empresa: 0, cantidad: 2, importe: 38 });
    expect(tpv(3).cuotaMensual).toBe(164 + 39 + 2 * 19);
    // sin el módulo, las tiendas no se cobran
    expect(calcula({ ...base, empresas: [{ modulos: [], personas: 0, tiendas: 4 }] }).cuotaMensual).toBe(164);
    // también en el paquete Obrador, que incluye el TPV, y en una empresa adicional
    const obr = calcula({ ...base, paquete: 'obrador', empresas: [{ modulos: [], personas: 0, tiendas: 2 }] });
    expect(obr.lineas.find((l) => l.clave === 'tpv-tiendas')?.importe).toBe(19);
    const dos = calcula({ ...base, empresas: [{ modulos: [], personas: 0 }, { modulos: ['tpv'], personas: 0, tiendas: 2 }] });
    expect(dos.lineas.find((l) => l.clave === 'tpv-tiendas')).toMatchObject({ empresa: 1, importe: 19 });
  });

  // Gerencia, 22/11/2026: el paquete pasa de 469 a 1.069 € y su usuario adicional de 45 a 85 € (MUV sigue dentro).
  // Precio por usuario (16/12/2026): 234 € más 85 € por usuario, con un mínimo de 5 usuarios. Gerencia (tarjeta,
  // 16/12/2026 02:19): 234 € más 99 € por usuario desde el primero.
  // Gerencia (16/12/2026, 02:29): vuelve el mínimo de 5; con menos, se cobran 5 (729 €).
  it('el paquete «Synentor Completo»: 234 € más 99 € por usuario, mínimo 5; con 10, 1.224 €', () => {
    const paquete = { ...base, paquete: 'completo' as const, usuarios: 10 };
    expect(calcula(paquete).cuotaMensual).toBe(1224);
    expect(calcula(paquete).lineas.map((l) => l.clave)).toEqual(['paquete', 'paquete-usuarios']);
    expect(calcula({ ...paquete, usuarios: 12 }).cuotaMensual).toBe(234 + 12 * 99);
    expect(calcula({ ...paquete, usuarios: 3 }).cuotaMensual).toBe(234 + 5 * 99);
    expect(calcula({ ...paquete, usuarios: 1 }).cuotaMensual).toBe(729);
  });

  // Gerencia, 22/11/2026: 391 € del ERP-CRM + 940 € de MUV (antes, 391 + 195 = 586 €). AP8 (15/12/2026): con el
  // usuario a 19 €, 411 € + 940 €. Revisión por módulo (16/12/2026): Fiscal a 49 €, 421 € + 940 €; el paquete no cambia
  // y el descuento pasa a algo más del 21 %. Con el usuario del paquete a 99 € (16/12/2026), un 11 % menos.
  it('lo mismo que el paquete, por separado: 1.376 €; el paquete vale alrededor de un 11 % menos', () => {
    const separado: Seleccion = {
      ...base,
      empresas: [{ modulos: ['compras', 'ventas_crm', 'fiscal'], personas: 0 }],
      usuarios: 10,
      muvUsuarios: 10,
    };
    const p = calcula(separado);
    expect(calcula({ ...separado, muvUsuarios: 0 }).cuotaMensual).toBe(436);
    expect(p.lineas.find((l) => l.clave === 'muv-usuarios')?.importe).toBe(940);
    expect(p.cuotaMensual).toBe(1376);
    const paquete = calcula({ ...base, paquete: 'completo', usuarios: 10 }).cuotaMensual;
    const descuento = 1 - paquete / p.cuotaMensual;
    expect(descuento).toBeGreaterThan(0.11);
    expect(descuento).toBeLessThan(0.12);
    // El usuario 11.º: 99 € en el paquete; suelto, 19 € del ERP-CRM y 89 € de MUV.
    expect(calcula({ ...separado, usuarios: 11, muvUsuarios: 11 }).cuotaMensual).toBe(1376 + 19 + 89);
    expect(calcula({ ...base, paquete: 'completo', usuarios: 11 }).cuotaMensual).toBe(1224 + 99);
  });

  it('con el paquete, un módulo que requiere compras no la añade otra vez', () => {
    const p = calcula({ ...base, paquete: 'completo', usuarios: 10, empresas: [{ modulos: ['productos'], personas: 0 }] });
    expect(p.cuotaMensual).toBe(1224 + 39);
    expect(p.anadidos).toEqual([]);
  });

  it('empresa adicional: 39 € más sus módulos al 50 %; las personas, sin rebaja', () => {
    const p = calcula({
      ...base,
      empresas: [
        { modulos: [], personas: 0 },
        { modulos: ['rrhh'], personas: 3 },
      ],
    });
    // 164 + (39 + 59 × 0,5 + 3 × 18) = 164 + 122,50
    expect(p.cuotaMensual).toBe(286.5);
  });

  it('las personas solo se cobran con RRHH', () => {
    const p = calcula({ ...base, empresas: [{ modulos: ['compras'], personas: 12 }] });
    expect(p.cuotaMensual).toBe(164 + 69);
  });

  it('pago mensual: +20 % en todas las cuotas', () => {
    expect(calcula({ ...ejemplo71, pago: 'mensual' }).cuotaMensual).toBe(934.8);
  });

  // Gerencia, 22/11/2026: la licencia de MUV se paga desde el primer usuario (antes: gratis hasta 5, 39 € del 6.º al
  // 25.º y 32 € hasta 100). Importes escritos a mano a propósito: son los ejemplos que dio gerencia.
  describe('MUV sin paquete: 99 € del 1.º al 5.º, 89 € del 6.º al 15.º y 79 € del 16.º al 100.º', () => {
    const soloMuv = { ...base, suite: false };
    const cuota = (muvUsuarios: number) => calcula({ ...soloMuv, muvUsuarios }).cuotaMensual;

    it('los ejemplos de gerencia: 3 usuarios, 297 €; 5, 495 €; 10, 940 €; 12, 1.118 €; 25, 2.175 €', () => {
      expect(cuota(3)).toBe(297);
      expect(cuota(5)).toBe(495);
      expect(cuota(10)).toBe(940);
      expect(cuota(12)).toBe(1118);
      expect(cuota(25)).toBe(2175);
    });

    it('nada gratis: un solo usuario ya paga 99 €, y sin usuarios no hay línea de MUV', () => {
      expect(cuota(1)).toBe(99);
      for (let n = 1; n <= 100; n++) expect(cuota(n), `${n} usuarios`).toBeGreaterThan(cuota(n - 1));
      expect(calcula({ ...soloMuv, muvUsuarios: 0 }).lineas).toEqual([]);
      expect(cuota(0)).toBe(0);
    });

    it('cada usuario va al precio de su tramo: los saltos del 5.º al 6.º y del 15.º al 16.º', () => {
      expect(cuota(6) - cuota(5)).toBe(89);
      expect(cuota(15)).toBe(5 * 99 + 10 * 89);
      expect(cuota(16) - cuota(15)).toBe(79);
      expect(cuota(100)).toBe(5 * 99 + 10 * 89 + 85 * 79);
      expect(cuota(100)).toBe(8100);
    });

    it('la línea dice los usuarios y el importe, y lleva el IGI en Andorra', () => {
      const p = calcula({ ...soloMuv, muvUsuarios: 10 });
      expect(p.lineas).toEqual([{ clave: 'muv-usuarios', empresa: null, cantidad: 10, importe: 940 }]);
      expect(p.igi).toBe(42.3);
      expect(p.totalMensual).toBe(982.3);
      expect(p.requierePropuesta).toBe(false);
    });

    it('pago mensual: +20 %, como todas las cuotas', () => {
      expect(calcula({ ...soloMuv, muvUsuarios: 10, pago: 'mensual' }).cuotaMensual).toBe(1128);
    });

    it('junto a la Suite, MUV se suma entero: la Base con 5 usuarios (164 €) y 3 usuarios de MUV (297 €)', () => {
      expect(calcula({ ...base, muvUsuarios: 3 }).cuotaMensual).toBe(164 + 297);
    });
  });

  it('MUV con más de 100 usuarios: a medida (el importe se queda en el de 100 y pide propuesta)', () => {
    const p = calcula({ ...base, suite: false, muvUsuarios: 101 });
    expect(p.requierePropuesta).toBe(true);
    expect(p.avisos).toContain('muv-a-medida');
    expect(p.cuotaMensual).toBe(8100);
    expect(calcula({ ...base, suite: false, muvUsuarios: 100 }).requierePropuesta).toBe(false);
  });

  it('la modalidad B suma 89 € y pide propuesta (en desarrollo inminente)', () => {
    const p = calcula({ ...base, modalidad: 'B' });
    expect(p.cuotaMensual).toBe(253);
    expect(p.requierePropuesta).toBe(true);
  });

  it('España: sin IGI, con el aviso de impuestos y pidiendo propuesta', () => {
    const p = calcula({ ...ejemplo71, pais: 'ES' });
    expect(p.cuotaMensual).toBe(779);
    expect(p.igi).toBeNull();
    expect(p.totalMensual).toBe(779);
    expect(p.avisos).toContain('impuestos-no-incluidos');
    expect(p.requierePropuesta).toBe(true);
  });

  it('TPV en dos empresas: aviso de que CashDro solo va en una', () => {
    const p = calcula({
      ...base,
      empresas: [
        { modulos: ['tpv'], personas: 0 },
        { modulos: ['tpv'], personas: 0 },
      ],
    });
    expect(p.avisos).toContain('cashdro-una-empresa');
  });

  it('más de 10 empresas: tarifa por volumen, pide propuesta', () => {
    const empresas = Array.from({ length: 11 }, () => ({ modulos: [], personas: 0 }));
    expect(calcula({ ...base, empresas }).requierePropuesta).toBe(true);
  });

  it('cifras negativas o con decimales no rompen el cálculo', () => {
    const p = calcula({ ...base, usuarios: 6.9, muvUsuarios: -4, empresas: [{ modulos: ['rrhh'], personas: -3 }] });
    expect(p.cuotaMensual).toBe(69 + 6 * 19 + 59);
    expect(Number.isNaN(p.totalMensual)).toBe(false);
  });

  // Gerencia, 22/11/2026: la jornada pasa de 720 a 790 €; los mínimos de jornadas no cambian.
  // Gerencia, 20/12/2026: la Suite, desde 3 jornadas (lo andorrano a medida va en la implantación).
  it('la implantación empieza en 3 jornadas de 790 €; solo MUV, en 1', () => {
    expect(calcula(base).implantacionDesde).toBe(2370);
    expect(calcula({ ...base, suite: false, muvUsuarios: 8 }).implantacionDesde).toBe(790);
    expect(calcula({ ...base, paquete: 'completo', usuarios: 10 }).implantacionDesde).toBe(2370);
    expect(calcula({ ...base, suite: false, muvUsuarios: 0 }).implantacionDesde).toBe(0);
  });
});

describe('dependencias entre módulos', () => {
  // P1 (16/12/2026): Jurídico ya no exige RRHH.
  it('PBC añade Jurídico, y Jurídico ya no añade RRHH', () => {
    const r = resuelveDependencias(['pbc']);
    expect([...r.modulos].sort()).toEqual(['juridico', 'pbc']);
    expect([...r.anadidos]).toEqual(['juridico']);
    expect(resuelveDependencias(['juridico']).anadidos).toEqual([]);
  });

  it('Productos añade Compras', () => {
    expect(resuelveDependencias(['productos']).anadidos).toEqual(['compras']);
  });

  it('el motor cobra los módulos añadidos por dependencia', () => {
    const p = calcula({ ...base, empresas: [{ modulos: ['pbc'], personas: 0 }] });
    expect(p.cuotaMensual).toBe(164 + 49 + 89);
    expect([...p.anadidos]).toEqual(['juridico']);
  });
});

describe('disponibilidad por país (diseño §7.0)', () => {
  it('en Andorra todo está disponible', () => {
    for (const m of ['base', 'compras', 'ventas_crm', 'rrhh', 'fiscal', 'juridico', 'pbc', 'productos', 'tpv', 'muv'] as const) {
      expect(estadoModulo('AD', m)).toBe('disponible');
    }
  });

  it('España: RRHH y compras en desarrollo inminente; fiscal (borradores de la AEAT) y la contabilidad de la Base, disponibles', () => {
    expect(estadoModulo('ES', 'rrhh')).toBe('inminente');
    expect(estadoModulo('ES', 'compras')).toBe('inminente');
    expect(estadoModulo('ES', 'fiscal')).toBe('disponible');
    expect(estadoModulo('ES', 'base')).toBe('disponible');
    // AE6 (14/12/2026): sin VeriFactu ni factura electrónica, las ventas en España no se anuncian como disponibles.
    expect(estadoModulo('ES', 'ventas_crm')).toBe('inminente');
    expect(estadoModulo('AD', 'ventas_crm')).toBe('disponible');
    expect(estadoModulo('ES', 'juridico')).toBe('a_medida');
  });

  it('Francia y los demás: MUV, CRM y productos disponibles; nómina y fiscal a medida', () => {
    expect(estadoModulo('FR', 'muv')).toBe('disponible');
    expect(estadoModulo('DE', 'ventas_crm')).toBe('disponible');
    expect(estadoModulo('IT', 'productos')).toBe('disponible');
    expect(estadoModulo('PT', 'rrhh')).toBe('a_medida');
    expect(estadoModulo('OTRO', 'fiscal')).toBe('a_medida');
  });
});

describe('tarifa de webs (aprobada el 14/11/2026)', () => {
  it('los precios aprobados', async () => {
    const { TARIFA } = await import('../src/lib/precios/tarifa');
    expect(TARIFA.webs).toEqual({
      esencial: 1200,
      profesional: 2900,
      premiumDesde: 6500,
      paginaAdicional: 250,
      idiomaAdicional: 350,
      mantenimientoBasico: 49,
      mantenimientoPlus: 99,
    });
  });
});

describe('control de costes, paquete Obrador y gestorías (diseño §18)', () => {
  const ad = { ...base, pais: 'AD' as const };

  it('el control de costes añade Compras si no está: 69 + 59', () => {
    const p = calcula({ ...ad, empresas: [{ modulos: ['costes'], personas: 0 }] });
    expect(p.anadidos).toEqual(['compras']);
    expect(p.lineas.find((l) => l.clave === 'modulo:costes')?.importe).toBe(59);
    expect(p.cuotaMensual).toBe(164 + 69 + 59);
  });

  it('en una empresa adicional, el control de costes va al 50 %, como todos los módulos', () => {
    const p = calcula({ ...ad, empresas: [{ modulos: [], personas: 0 }, { modulos: ['costes'], personas: 0 }] });
    expect(p.lineas.find((l) => l.clave === 'modulo:costes' && l.empresa === 1)?.importe).toBe(29.5);
    expect(p.lineas.find((l) => l.clave === 'modulo:compras' && l.empresa === 1)?.importe).toBe(34.5);
  });

  it('Obrador: 214 € con sus cuatro módulos incluidos, más los usuarios; las personas, a 18 €', () => {
    const p = calcula({ ...ad, paquete: 'obrador', empresas: [{ modulos: [], personas: 6 }] });
    expect(p.lineas.map((l) => l.clave)).toEqual(['paquete-obrador', 'personas', 'usuarios-adicionales']);
    expect(p.cuotaMensual).toBe(214 + 6 * 18 + 5 * 19);
  });

  it('Obrador con el control de costes: 244 € más los usuarios, sin la línea del módulo', () => {
    const p = calcula({ ...ad, paquete: 'obrador', empresas: [{ modulos: ['costes'], personas: 0 }] });
    expect(p.lineas.map((l) => [l.clave, l.importe])).toEqual([['paquete-obrador-costes', 244], ['usuarios-adicionales', 95]]);
    expect(p.cuotaMensual).toBe(339);
  });

  it('Obrador: cada usuario a 19 €; MUV no va incluido', () => {
    const p = calcula({ ...ad, paquete: 'obrador', usuarios: 6, muvUsuarios: 6 });
    expect(p.lineas.find((l) => l.clave === 'usuarios-adicionales')?.importe).toBe(6 * 19);
    // Gerencia, 22/11/2026: 6 usuarios de MUV son 5 × 99 + 89 (antes, 39 €: los 5 primeros eran gratis).
    expect(p.lineas.find((l) => l.clave === 'muv-usuarios')?.importe).toBe(584);
  });

  // AP7 (14/12/2026): Gestión = Base + Compras + Ventas y CRM + Fiscal, sin MUV: 259 € frente a 316 € por separado
  // (326 € con Fiscal a 49 €, 16/12/2026; el paquete no cambia).
  // Precio por usuario (16/12/2026): 179 € más 19 € por usuario; con 5, 274 € frente a 341 € por separado.
  it('Gestión: 179 € con sus tres módulos incluidos; con 5 usuarios, 274 € frente a 341 € por separado', () => {
    const p = calcula({ ...ad, paquete: 'gestion' });
    expect(p.lineas.map((l) => [l.clave, l.importe])).toEqual([['paquete-gestion', 179], ['usuarios-adicionales', 95]]);
    const suelto = calcula({ ...ad, empresas: [{ modulos: ['compras', 'ventas_crm', 'fiscal'], personas: 0 }] });
    expect(suelto.cuotaMensual).toBe(341);
  });

  it('Gestión: cada usuario a 19 €; MUV y otros módulos, aparte', () => {
    const p = calcula({ ...ad, paquete: 'gestion', usuarios: 6, muvUsuarios: 2, empresas: [{ modulos: ['tpv'], personas: 0 }] });
    expect(p.lineas.map((l) => [l.clave, l.importe])).toEqual([
      ['paquete-gestion', 179], ['modulo:tpv', 39], ['usuarios-adicionales', 114], ['muv-usuarios', 198],
    ]);
  });

  // P2 (16/12/2026): Micro = Base + Fiscal con 2 usuarios: 129 € frente a 188 € por separado
  // (198 € con Fiscal a 49 €, 16/12/2026; el paquete no cambia).
  // Precio por usuario (16/12/2026): 91 € más 19 € por usuario; con 2, los 129 € de antes, frente a 156 € por separado.
  it('Micro: con 2 usuarios, 129 € con Fiscal incluido, frente a 156 € por separado; con 1, 110 €', () => {
    const p = calcula({ ...ad, paquete: 'micro', usuarios: 2 });
    expect(p.lineas.map((l) => [l.clave, l.importe])).toEqual([['paquete-micro', 91], ['usuarios-adicionales', 38]]);
    expect(p.cuotaMensual).toBe(129);
    expect(calcula({ ...ad, paquete: 'micro', usuarios: 1 }).cuotaMensual).toBe(110);
    const suelto = calcula({ ...ad, usuarios: 2, empresas: [{ modulos: ['fiscal'], personas: 0 }] });
    expect(suelto.cuotaMensual).toBe(156);
  });

  it('Micro: cada usuario a 19 €; otros módulos y MUV, aparte', () => {
    const p = calcula({ ...ad, paquete: 'micro', usuarios: 3, muvUsuarios: 1, empresas: [{ modulos: ['ventas_crm'], personas: 0 }] });
    expect(p.lineas.map((l) => [l.clave, l.importe])).toEqual([
      ['paquete-micro', 91], ['modulo:ventas_crm', 59], ['usuarios-adicionales', 57], ['muv-usuarios', 99],
    ]);
  });

  it('Micro: con 5 usuarios sigue por debajo de la Base y Fiscal sueltos', () => {
    expect(calcula({ ...ad, paquete: 'micro', usuarios: 5 }).cuotaMensual).toBeLessThan(
      calcula({ ...ad, usuarios: 5, empresas: [{ modulos: ['fiscal'], personas: 0 }] }).cuotaMensual,
    );
  });

  // Precio por usuario (16/12/2026): 169 € hasta 10 empresas, más 19 € por usuario del despacho (al menos uno).
  it('gestorías: 169 € hasta 10 empresas, 19 € por usuario; 9 € por empresa más y 5 € por nómina', () => {
    expect(cuotaGestoria(10, 0)).toBe(169 + 19);
    expect(cuotaGestoria(1, 0, 0)).toBe(169 + 19);
    expect(cuotaGestoria(10, 0, 5)).toBe(169 + 5 * 19);
    expect(cuotaGestoria(25, 100, 4)).toBe(169 + 15 * 9 + 100 * 5 + 4 * 19);
  });

  it('gestorías: con más de 25 empresas no hay importe, bajo propuesta', () => {
    expect(cuotaGestoria(26, 0)).toBeNull();
  });
});
