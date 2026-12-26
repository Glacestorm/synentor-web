// Las filas de la tabla «Todas las tarifas» (página de Precios), en el idioma pedido. Un solo sitio para la tabla y para
// llms.txt: así no puede haber dos versiones de un precio. Todos los importes salen de la tarifa (tarifa.ts).
import { textos, rellena } from '../../i18n/t';
import type { Idioma } from '../../i18n/idiomas';
import { euros, porcentaje } from '../formato';
import { porCategoria } from '../consultoria';
import { TARIFA, type DefModulo } from './tarifa';
import { valoresTramosPersona } from './calcula';
import { valoresMuvDespacho } from './muvDespacho';

export interface FilaTarifa {
  concepto: string;
  precio: string;
  /** La sección de la misma página que explica la fila (la tabla enlaza el concepto a ella). */
  ancla?: string;
  /**
   * P8 (gerencia, 16/12/2026): el importe principal de la fila con el IGI de Andorra, en el mismo formato que `precio`
   * («155,71 € al mes»; «desde …» si la fila es un «desde»). Sin él, la fila no tiene un importe único.
   */
  conIgi?: string;
}

/** Un importe en euros con el IGI de Andorra, redondeado al céntimo como en el configurador (calcula). */
export function conIgiAndorra(importe: number): number {
  const centimos = Math.round(importe * 100);
  return (centimos + Math.round(centimos * TARIFA.igiAndorra)) / 100;
}

/**
 * La licencia de MUV en una frase (Servicios, la tabla de Precios y llms.txt): se paga desde el primer usuario y cada
 * usuario va al precio de su tramo (gerencia, 22/11/2026). Los tramos y los importes, de la tarifa.
 */
export function licenciaMuv(idioma: Idioma): string {
  const [t1, t2, t3] = TARIFA.muv.tramos;
  const eur = (n: number) => euros(n, idioma);
  return rellena(textos(idioma).servicios.muv.precio, {
    hasta1: t1.hasta,
    precio1: eur(t1.precio),
    desde2: t1.hasta + 1,
    hasta2: t2.hasta,
    precio2: eur(t2.precio),
    desde3: t2.hasta + 1,
    hasta3: t3.hasta,
    precio3: eur(t3.precio),
    max: TARIFA.muv.maxSinPropuesta,
  });
}

/** Los dos equipos de MUV, de pago único (gerencia, 22/11/2026). */
export function equiposMuv(idioma: Idioma): string {
  const e = TARIFA.muv.equipos;
  return rellena(textos(idioma).servicios.muv.equipos, {
    basico: euros(e.basico, idioma),
    completo: euros(e.completo, idioma),
  });
}

/** La cuota cerrada de MUV para despachos pequeños, en una frase (Servicios). */
export function despachosMuv(idioma: Idioma): string {
  return rellena(textos(idioma).servicios.muv.despachos, valoresMuvDespacho(idioma));
}

export function filasTarifa(idioma: Idioma): FilaTarifa[] {
  const todo = textos(idioma);
  const tt = todo.precios.tablas;
  const eur = (n: number) => euros(n, idioma);
  const pct = (n: number) => porcentaje(n, idioma);
  const alMes = (n: number) => rellena(tt.alMes, { precio: eur(n) });
  const igiAlMes = (n: number) => alMes(conIgiAndorra(n));
  const consultoriaDesde = Math.min(...porCategoria().map((g) => g.desde));

  return [
    { concepto: todo.servicios.modulos.base.nombre, precio: alMes(TARIFA.base.cuota), conIgi: igiAlMes(TARIFA.base.cuota) },
    { concepto: tt.usuarioAdicional, precio: alMes(TARIFA.usuarioAdicional), conIgi: igiAlMes(TARIFA.usuarioAdicional) },
    {
      concepto: tt.empresaAdicional,
      conIgi: igiAlMes(TARIFA.empresaAdicional.cuota),
      precio: rellena(tt.empresaAdicionalPrecio, {
        precio: eur(TARIFA.empresaAdicional.cuota),
        porcentaje: pct(TARIFA.empresaAdicional.factorModulos),
      }),
    },
    ...(Object.keys(TARIFA.modulos) as (keyof typeof TARIFA.modulos)[]).map((m) => {
      const def: DefModulo = TARIFA.modulos[m];
      return {
        concepto: todo.servicios.modulos[m].nombre,
        precio: alMes(def.cuota) + extraModulo(def, tt, eur),
        conIgi: igiAlMes(def.cuota),
      };
    }),
    {
      concepto: tt.paquete,
      conIgi: igiAlMes(TARIFA.paquete.cuota),
      precio: rellena(todo.precios.configurador.paqueteTexto, {
        usuarios: TARIFA.paquete.usuariosMinimos,
        usuario: eur(TARIFA.paquete.usuarioAdicional),
        precio: eur(TARIFA.paquete.cuota),
      }),
    },
    {
      concepto: tt.paqueteMicro,
      conIgi: igiAlMes(TARIFA.paqueteMicro.cuota),
      precio: rellena(todo.precios.configurador.paqueteMicroTexto, {
        usuario: eur(TARIFA.usuarioAdicional),
        precio: eur(TARIFA.paqueteMicro.cuota),
      }),
    },
    {
      concepto: tt.paqueteGestion,
      conIgi: igiAlMes(TARIFA.paqueteGestion.cuota),
      precio: rellena(todo.precios.configurador.paqueteGestionTexto, {
        usuarios: TARIFA.paqueteGestion.usuariosMinimos,
        usuario: eur(TARIFA.usuarioAdicional),
        precio: eur(TARIFA.paqueteGestion.cuota),
      }),
    },
    {
      concepto: tt.paqueteObrador,
      conIgi: igiAlMes(TARIFA.paqueteObrador.cuota),
      precio: rellena(todo.precios.configurador.paqueteObradorTexto, {
        usuarios: TARIFA.paqueteObrador.usuariosMinimos,
        usuario: eur(TARIFA.usuarioAdicional),
        precio: eur(TARIFA.paqueteObrador.cuota),
        conCostes: eur(TARIFA.paqueteObrador.conCostes),
      }),
    },
    {
      concepto: tt.gestorias,
      ancla: 'gestorias',
      conIgi: igiAlMes(TARIFA.gestorias.cuota),
      precio: rellena(tt.gestoriasPrecio, {
        precio: eur(TARIFA.gestorias.cuota),
        empresas: TARIFA.gestorias.empresasIncluidas,
        usuario: eur(TARIFA.usuarioAdicional),
        empresa: eur(TARIFA.gestorias.empresaAdicional),
        max: TARIFA.gestorias.maxEmpresas,
        nomina: eur(TARIFA.gestorias.porNomina),
      }),
    },
    { concepto: tt.muv, precio: licenciaMuv(idioma) },
    ...TARIFA.muv.despachos.cuotas.map((c, i, todas) => ({
      concepto: rellena(tt.muvDespacho, { desde: i === 0 ? TARIFA.muv.despachos.minimo : todas[i - 1]!.hasta + 1, hasta: c.hasta }),
      precio: alMes(c.precio),
      conIgi: igiAlMes(c.precio),
    })),
    {
      concepto: tt.consultoria,
      precio: rellena(todo.servicios.consultoria.desde, { precio: eur(consultoriaDesde) }),
      conIgi: rellena(todo.servicios.consultoria.desde, { precio: eur(conIgiAndorra(consultoriaDesde)) }),
    },
    {
      concepto: todo.servicios.implantacion.titulo,
      precio: rellena(tt.implantacion, { precio: eur(TARIFA.implantacion.jornada) }),
      conIgi: rellena(tt.implantacion, { precio: eur(conIgiAndorra(TARIFA.implantacion.jornada)) }),
    },
    // IA privada y vigilancia (gerencia, 16/12/2026). El equipo es el «Completo» de MUV, con precio «desde».
    {
      concepto: tt.equipoIa,
      precio: rellena(tt.equipoIaPrecio, { precio: eur(TARIFA.muv.equipos.completo) }),
      conIgi: rellena(tt.desde, { precio: eur(conIgiAndorra(TARIFA.muv.equipos.completo)) }),
    },
    {
      concepto: tt.iaPrivada,
      precio: rellena(tt.iaPrivadaPrecio, { precio: eur(TARIFA.iaPrivada.cuota) }),
      conIgi: igiAlMes(TARIFA.iaPrivada.cuota),
    },
    {
      concepto: tt.vigilancia,
      precio: rellena(tt.vigilanciaPrecio, {
        precio: eur(TARIFA.vigilancia.cuota),
        aviso: TARIFA.vigilancia.avisoHoras,
        respuesta: TARIFA.vigilancia.respuestaHoras,
      }),
      conIgi: igiAlMes(TARIFA.vigilancia.cuota),
    },
  ];
}

/**
 * Lo que un módulo cobra además de su cuota, en el texto de las tablas: las personas en plantilla por tramos (AP5) y las
 * tiendas del TPV a partir de la segunda (AP6). Vacío si no cobra nada más.
 */
export function extraModulo(
  def: DefModulo,
  tt: { porPersona: string; porTienda: string },
  eur: (n: number) => string,
): string {
  if (def.porPersona) {
    const v = valoresTramosPersona();
    return ` ${rellena(tt.porPersona, { p1: eur(v.p1), h1: v.h1, p2: eur(v.p2), h2: v.h2, p3: eur(v.p3) })}`;
  }
  if (def.tiendaAdicional) return ` ${rellena(tt.porTienda, { precio: eur(def.tiendaAdicional) })}`;
  return '';
}
