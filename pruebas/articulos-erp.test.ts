// Los artículos de la tarifa para el ERP (Productos → Importar/Exportar): salen de tarifa.ts y del catálogo de
// consultoría, sin ningún precio escrito a mano, y el CSV guardado en docs/ es el que genera la orden.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { articulosErp, CABECERAS_ERP, csvArticulos, RUTA_CSV } from '../src/lib/precios/articulosErp';
import { TARIFA } from '../src/lib/precios/tarifa';
import consultoria from '../src/datos/consultoria.json';

const porCodigo = new Map(articulosErp().map((a) => [a.code, a]));
const precio = (code: string) => porCodigo.get(code)?.sale_price;

describe('artículos de la tarifa para el ERP', () => {
  it('lleva las columnas del importador del ERP, en su orden', () => {
    expect(CABECERAS_ERP).toEqual([
      'code', 'name', 'description', 'unit', 'sale_price', 'purchase_price', 'is_active', 'type', 'tax_code',
      'periodicidad',
    ]);
    expect(csvArticulos().split('\n')[0]).toBe(CABECERAS_ERP.join(','));
  });

  it('la periodicidad: mensual si es una cuota al mes, única si no', () => {
    expect(porCodigo.get('SYN-BASE')?.periodicidad).toBe('mensual');
    expect(porCodigo.get('SYN-USUARIO')?.periodicidad).toBe('mensual');
    expect(porCodigo.get('SYN-IMPLANTACION')?.periodicidad).toBe('unica');
    expect(porCodigo.get('SYN-WEB-ESENCIAL')?.periodicidad).toBe('unica');
    for (const a of articulosErp()) {
      const mensual = a.unit === 'mes' || a.unit.endsWith('/mes');
      expect(a.periodicidad).toBe(mensual ? 'mensual' : 'unica');
    }
    const base = csvArticulos().split('\n').find((l) => l.startsWith('SYN-BASE,'))!;
    expect(base.endsWith(',mensual')).toBe(true);
  });

  it('no repite ningún código y todos empiezan por SYN-', () => {
    const codigos = articulosErp().map((a) => a.code);
    expect(new Set(codigos).size).toBe(codigos.length);
    expect(codigos.every((c) => /^SYN-[A-Z0-9-]+$/.test(c))).toBe(true);
  });

  it('todo es un servicio con el IGI general y con nombre', () => {
    for (const a of articulosErp()) {
      expect(a.type).toBe('service');
      expect(a.tax_code).toBe('IGI_GEN');
      expect(a.name.length).toBeGreaterThan(2);
    }
  });

  it('los precios de la Suite salen de la tarifa', () => {
    expect(precio('SYN-BASE')).toBe(TARIFA.base.cuota);
    expect(precio('SYN-USUARIO')).toBe(TARIFA.usuarioAdicional);
    expect(precio('SYN-EMPRESA')).toBe(TARIFA.empresaAdicional.cuota);
    for (const [id, def] of Object.entries(TARIFA.modulos)) {
      expect(precio(`SYN-MOD-${id.toUpperCase().replace('_', '-')}`)).toBe(def.cuota);
    }
    expect(precio('SYN-MOD-RRHH-PERSONA')).toBe(TARIFA.modulos.rrhh.porPersona[0].precio);
    expect(precio('SYN-MOD-RRHH-PERSONA-26')).toBe(TARIFA.modulos.rrhh.porPersona[1].precio);
    expect(precio('SYN-MOD-RRHH-PERSONA-101')).toBe(TARIFA.modulos.rrhh.porPersona[2].precio);
    expect(precio('SYN-MOD-TPV-TIENDA')).toBe(TARIFA.modulos.tpv.tiendaAdicional);
    expect(precio('SYN-PAQ-GESTION')).toBe(TARIFA.paquete.cuota);
    expect(precio('SYN-PAQ-GESTION-USUARIO')).toBe(TARIFA.paquete.usuarioAdicional);
    expect(precio('SYN-PAQ-SUITE-GESTION')).toBe(TARIFA.paqueteGestion.cuota);
    expect(precio('SYN-PAQ-MICRO')).toBe(TARIFA.paqueteMicro.cuota);
    expect(precio('SYN-PAQ-OBRADOR')).toBe(TARIFA.paqueteObrador.cuota);
    expect(precio('SYN-PAQ-OBRADOR-COSTES')).toBe(TARIFA.paqueteObrador.conCostes);
    expect(precio('SYN-GESTORIAS')).toBe(TARIFA.gestorias.cuota);
    expect(precio('SYN-GESTORIAS-EMPRESA')).toBe(TARIFA.gestorias.empresaAdicional);
    expect(precio('SYN-GESTORIAS-NOMINA')).toBe(TARIFA.gestorias.porNomina);
    expect(precio('SYN-IMPLANTACION')).toBe(TARIFA.implantacion.jornada);
  });

  it('los precios de webs, energía, migraciones, convivencia y portal salen de la tarifa', () => {
    expect(precio('SYN-WEB-ESENCIAL')).toBe(TARIFA.webs.esencial);
    expect(precio('SYN-WEB-PROFESIONAL')).toBe(TARIFA.webs.profesional);
    expect(precio('SYN-WEB-PREMIUM')).toBe(TARIFA.webs.premiumDesde);
    expect(precio('SYN-WEB-PAGINA')).toBe(TARIFA.webs.paginaAdicional);
    expect(precio('SYN-WEB-IDIOMA')).toBe(TARIFA.webs.idiomaAdicional);
    expect(precio('SYN-WEB-MANT-BASICO')).toBe(TARIFA.webs.mantenimientoBasico);
    expect(precio('SYN-WEB-MANT-PLUS')).toBe(TARIFA.webs.mantenimientoPlus);
    const m = TARIFA.energia.monitorizacion;
    expect(precio('SYN-ENE-ESTUDIO-PART')).toBe(TARIFA.energia.estudioParticular);
    expect(precio('SYN-ENE-ESTUDIO-EMP')).toBe(TARIFA.energia.estudioEmpresaPorSuministro);
    expect(precio('SYN-ENE-EXITO')).toBeNull();
    expect(precio('SYN-ENE-MON-VIVIENDA')).toBe(m.vivienda.instalacionDesde);
    expect(precio('SYN-ENE-MON-VIVIENDA-CUOTA')).toBe(m.vivienda.cuota);
    expect(precio('SYN-ENE-MON-PYME')).toBe(m.pyme.instalacionDesde);
    expect(precio('SYN-ENE-MON-PYME-CUOTA')).toBe(m.pyme.cuota);
    expect(precio('SYN-ENE-MON-EDIFICIO')).toBe(m.edificio.instalacionDesde);
    expect(precio('SYN-ENE-MON-EDIFICIO-CUOTA')).toBe(m.edificio.cuota);
    expect(precio('SYN-ENE-MON-GRAN-CUOTA')).toBe(m.granConsumidor.cuotaDesde);
    expect(precio('SYN-MIG-ARRANQUE')).toBe(TARIFA.migracion.arranque);
    expect(precio('SYN-MIG-CONTA-PRIMERO')).toBe(TARIFA.migracion.contabilidadPrimerEjercicio);
    expect(precio('SYN-MIG-CONTA-ADICIONAL')).toBe(TARIFA.migracion.contabilidadEjercicioAdicional);
    expect(precio('SYN-MIG-PERSONAL')).toBe(TARIFA.migracion.personal);
    expect(precio('SYN-CONV-PUESTA')).toBe(TARIFA.convivencia.puestaEnMarcha);
    expect(precio('SYN-CONV-CUOTA')).toBe(TARIFA.convivencia.cuota);
    expect(precio('SYN-PORTAL')).toBe(TARIFA.portalEmpleado.cuota);
    expect(precio('SYN-PORTAL-PERSONA')).toBe(TARIFA.portalEmpleado.personaAdicional);
    expect(precio('SYN-PORTAL-IMPLANTACION')).toBe(TARIFA.portalEmpleado.implantacion);
  });

  it('cada servicio de consultoría tiene su artículo y, si lleva cuota, otro para la cuota', () => {
    for (const s of consultoria.servicios) {
      const code = `SYN-CON-${s.id.toUpperCase()}`;
      expect(precio(code)).toBe(s.precioDesde);
      if (s.cuotaDesde > 0) expect(precio(`${code}-CUOTA`)).toBe(s.cuotaDesde);
      else expect(porCodigo.has(`${code}-CUOTA`)).toBe(false);
    }
  });

  it('no lleva la centralita (próximamente, sin precios en la web)', () => {
    const codigos = [...porCodigo.keys()];
    expect(codigos.some((c) => c.includes('CENTRALITA'))).toBe(false);
  });

  // Gerencia, 22/11/2026: MUV entra en el fichero (antes quedaba fuera: «ya está en el ERP»). Códigos y precios, a mano.
  describe('MUV (gerencia, 22/11/2026)', () => {
    const muv = articulosErp().filter((a) => a.code.includes('MUV'));

    it('siete artículos SYN-MUV-…: uno por tramo de la licencia, uno por cuota de despacho y uno por equipo', () => {
      expect(muv.map((a) => a.code)).toEqual([
        'SYN-MUV-TRAMO-1',
        'SYN-MUV-TRAMO-2',
        'SYN-MUV-TRAMO-3',
        'SYN-MUV-DESPACHO-3',
        'SYN-MUV-DESPACHO-5',
        'SYN-MUV-EQUIPO-BASICO',
        'SYN-MUV-EQUIPO-COMPLETO',
      ]);
      expect(muv.every((a) => a.code.startsWith('SYN-MUV-'))).toBe(true);
      expect(muv.every((a) => a.is_active && a.type === 'service' && a.tax_code === 'IGI_GEN')).toBe(true);
    });

    it('la licencia: precio por usuario y mes de cada tramo, 99, 89 y 79 €, con periodicidad mensual', () => {
      expect(precio('SYN-MUV-TRAMO-1')).toBe(99);
      expect(precio('SYN-MUV-TRAMO-2')).toBe(89);
      expect(precio('SYN-MUV-TRAMO-3')).toBe(79);
      TARIFA.muv.tramos.forEach((tramo, i) => {
        const a = porCodigo.get(`SYN-MUV-TRAMO-${i + 1}`)!;
        expect(a.sale_price).toBe(tramo.precio);
        expect(a.unit).toBe('usuario/mes');
        expect(a.periodicidad).toBe('mensual');
        expect(a.name.startsWith('MUV: ')).toBe(true);
        expect(a.description).toContain('desde el primer usuario');
        expect(a.description).toContain('pago anual');
        expect(a.description).toContain('+20 %');
        expect(a.description).not.toMatch(/gratis/i);
      });
      expect(muv.filter((a) => a.code.includes('TRAMO'))).toHaveLength(TARIFA.muv.tramos.length);
    });

    it('cada tramo dice en su nombre de qué usuario a qué usuario va, sin huecos: 1-5, 6-15 y 16-100', () => {
      expect(porCodigo.get('SYN-MUV-TRAMO-1')?.name).toBe('MUV: licencia por usuario, del 1.º al 5.º');
      expect(porCodigo.get('SYN-MUV-TRAMO-2')?.name).toBe('MUV: licencia por usuario, del 6.º al 15.º');
      expect(porCodigo.get('SYN-MUV-TRAMO-3')?.name).toBe('MUV: licencia por usuario, del 16.º al 100.º');
      expect(porCodigo.get('SYN-MUV-TRAMO-3')?.description).toContain('Con más de 100 usuarios, a medida');
    });

    it('despachos pequeños (22/12/2026): 99 y 149 € al mes por despacho', () => {
      expect(precio('SYN-MUV-DESPACHO-3')).toBe(99);
      expect(precio('SYN-MUV-DESPACHO-5')).toBe(149);
      expect(porCodigo.get('SYN-MUV-DESPACHO-3')?.name).toBe('MUV: despacho pequeño, de 2 a 3 personas');
      expect(porCodigo.get('SYN-MUV-DESPACHO-5')?.name).toBe('MUV: despacho pequeño, de 4 a 5 personas');
      expect(porCodigo.get('SYN-MUV-DESPACHO-5')?.periodicidad).toBe('mensual');
    });

    it('los dos equipos, «desde» (16/12/2026): Básico 2.390 € y Completo 6.900 €, de pago único', () => {
      expect(precio('SYN-MUV-EQUIPO-BASICO')).toBe(2390);
      expect(precio('SYN-MUV-EQUIPO-COMPLETO')).toBe(6900);
      expect(porCodigo.get('SYN-MUV-EQUIPO-COMPLETO')?.description).toContain('proveedor del día');
      expect(precio('SYN-MUV-EQUIPO-BASICO')).toBe(TARIFA.muv.equipos.basico);
      expect(precio('SYN-MUV-EQUIPO-COMPLETO')).toBe(TARIFA.muv.equipos.completo);
      for (const code of ['SYN-MUV-EQUIPO-BASICO', 'SYN-MUV-EQUIPO-COMPLETO']) {
        const a = porCodigo.get(code)!;
        expect(a.unit).toBe('ud');
        expect(a.periodicidad).toBe('unica');
        expect(a.description).toContain('Pago único');
      }
      // Los tres equipos de antes (Básico, IA e IA+) ya no existen.
      expect(muv.filter((a) => a.code.includes('EQUIPO'))).toHaveLength(2);
    });

    it('en el CSV salen con su precio, su unidad y su periodicidad', () => {
      const lineas = csvArticulos().split('\n');
      expect(lineas.find((l) => l.startsWith('SYN-MUV-TRAMO-1,'))!.endsWith(',usuario/mes,99,,true,service,IGI_GEN,mensual')).toBe(true);
      expect(lineas.find((l) => l.startsWith('SYN-MUV-EQUIPO-COMPLETO,'))!.endsWith(',ud,6900,,true,service,IGI_GEN,unica')).toBe(true);
    });

    it('el paquete Completo dice que lleva MUV y cuesta lo que dice la tarifa: 234 € y 99 € por usuario, mínimo 5 (16/12/2026)', () => {
      expect(precio('SYN-PAQ-GESTION')).toBe(234);
      expect(precio('SYN-PAQ-GESTION-USUARIO')).toBe(99);
      expect(porCodigo.get('SYN-PAQ-GESTION')?.description).toContain('con un mínimo de 5');
      expect(porCodigo.get('SYN-PAQ-GESTION')?.description).toContain('· MUV;');
    });

    it('la jornada de implantación: 790 €', () => {
      expect(precio('SYN-IMPLANTACION')).toBe(790);
    });
  });

  it('la guía de importación cita el número de artículos del fichero y dice que MUV va dentro', () => {
    const guia = readFileSync('docs/articulos-erp/COMO-IMPORTAR.md', 'utf8');
    expect(guia).toContain(`salen ${articulosErp().length} artículos con código \`SYN-\``);
    expect(guia).toContain('SYN-MUV-');
    expect(guia).not.toMatch(/No lleva MUV/i);
  });

  it('la modalidad alojada y la vigilancia van desactivadas (en desarrollo inminente) y lo demás, activo', () => {
    expect(porCodigo.get('SYN-MODALIDAD-B')?.is_active).toBe(false);
    expect(porCodigo.get('SYN-MODALIDAD-B')?.sale_price).toBe(TARIFA.modalidadB);
    expect(porCodigo.get('SYN-VIGILANCIA')?.is_active).toBe(false);
    expect(porCodigo.get('SYN-VIGILANCIA')?.sale_price).toBe(TARIFA.vigilancia.cuota);
    expect(porCodigo.get('SYN-IA-PRIVADA')).toMatchObject({ sale_price: TARIFA.iaPrivada.cuota, is_active: true, periodicidad: 'mensual' });
    const otros = articulosErp().filter((a) => a.code !== 'SYN-MODALIDAD-B' && a.code !== 'SYN-VIGILANCIA');
    expect(otros.every((a) => a.is_active)).toBe(true);
  });

  it('una cuota mensual dice que es con pago anual y el recargo del pago mensual', () => {
    const base = porCodigo.get('SYN-BASE');
    expect(base?.unit).toBe('mes');
    expect(base?.description).toContain('pago anual');
    expect(base?.description).toContain('+20 %');
  });

  it('el CSV guardado es el que genera la orden (npm run articulos-erp)', () => {
    expect(readFileSync(RUTA_CSV, 'utf8')).toBe(csvArticulos());
  });

  it('al leerlo como CSV, cada línea da sus 10 campos (lo que lleva comas va entre comillas)', () => {
    const campos = (linea: string) => {
      const salida: string[] = [];
      let actual = '';
      let comillas = false;
      for (let i = 0; i < linea.length; i++) {
        const c = linea[i];
        if (comillas && c === '"' && linea[i + 1] === '"') { actual += '"'; i++; }
        else if (c === '"') comillas = !comillas;
        else if (c === ',' && !comillas) { salida.push(actual); actual = ''; }
        else actual += c;
      }
      return [...salida, actual];
    };
    const lineas = csvArticulos().trimEnd().split('\n');
    expect(lineas.length).toBe(articulosErp().length + 1);
    for (const l of lineas) expect(campos(l)).toHaveLength(CABECERAS_ERP.length);
    const empresa = campos(lineas.find((l) => l.startsWith('SYN-EMPRESA,'))!);
    expect(empresa[2]).toContain(',');
    expect(empresa[4]).toBe(String(TARIFA.empresaAdicional.cuota));
  });
});
