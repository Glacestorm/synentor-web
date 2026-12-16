// Las líneas de «Condiciones en {país}» que enseña la calculadora (estudio de jurisdicciones, 16/12/2026; MUESTRA sin
// publicar). Sin estado: lo usan el configurador y las pruebas.
import { condicionesDe } from './condicionesPais';
import { TARIFA } from './tarifa';
import type { Pais } from './disponibilidad';
import { porcentaje } from '../formato';
import { rellena } from '../../i18n/rellena';
import type { Idioma } from '../../i18n/idiomas';
import type { TextosCondicionesPais } from '../../i18n/condicionesPais';

export function lineasCondiciones(
  e: { pais: Pais; pago: 'anual' | 'mensual'; modalidad: 'A' | 'B'; nombrePais: string },
  t: TextosCondicionesPais,
  idioma: Idioma,
): { titulo: string; lineas: string[]; nota: string } {
  const c = condicionesDe(e.pais);
  const pct = (n: number) => porcentaje(n, idioma);
  const lineas: string[] = [];
  if (c.ventaWeb) {
    lineas.push(
      e.pago === 'anual'
        ? rellena(c.renovacion === 'tacita' ? t.anualTacita : t.anualFirma, { meses: c.permanenciaMeses, dias: c.avisoBajaDias })
        : rellena(t.mensual, { recargo: pct(TARIFA.recargoMensual), dias: c.bajaMensualDias }),
    );
    const revision = e.pago === 'mensual' ? t.revisionMensual : c.indice === 'ipc-ad' ? t.revisionAndorra : t.revision;
    lineas.push(rellena(revision, { indice: t.indices[c.indice], tope: pct(TARIFA.actualizacionAnual.tope), dias: c.avisoRevisionDias }));
    lineas.push(t.adelantado);
    if (e.modalidad === 'B' && c.cambioProveedorMeses !== null) lineas.push(rellena(t.cambioProveedor, { meses: c.cambioProveedorMeses }));
  }
  lineas.push(rellena(t.impuestos[c.impuesto], { igi: pct(TARIFA.igiAndorra) }));
  const titulo = e.pais === 'OTRO' ? t.tituloFuera : rellena(t.titulo, { pais: e.nombrePais });
  return { titulo, lineas, nota: t.nota };
}
