// Las páginas por búsqueda (22/12/2026, src/i18n/busquedas.ts): una por cada cosa que una empresa de Andorra busca, solo en
// catalán y castellano, con lo que Synentor ya hace en Andorra y los importes de la tarifa. Necesita la web construida.
/// <reference types="node" />
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BUSQUEDAS, IDIOMAS_BUSQUEDA, TEXTOS_BUSQUEDA, TRAMO_BUSQUEDA, asuntoBusqueda, rutaBusqueda, tieneBusquedas } from '../src/i18n/busquedas';
import { enlaceDemostracion } from '../src/i18n/agenda';
import { IDIOMAS, PAGINAS, RUTAS, ruta } from '../src/i18n/idiomas';
import { valoresBusqueda } from '../src/lib/precios/valoresBusqueda';
import catalogo from '../src/datos/consultoria.json';
import { euros } from '../src/lib/formato';
import { rellena } from '../src/i18n/rellena';
import { estadoModulo, type Producto } from '../src/lib/precios/disponibilidad';
import { condicionesDe } from '../src/lib/precios/condicionesPais';
import { TARIFA } from '../src/lib/precios/tarifa';
import { grafoPagina } from '../src/lib/datosEstructurados';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const lee = (r: string) =>
  readFileSync(join(DIST, r, 'index.html'), 'utf8')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');
const cuerpo = (html: string) => html.slice(html.indexOf('<main'), html.indexOf('</main>'));
const todas = IDIOMAS_BUSQUEDA.flatMap((i) => BUSQUEDAS.map((b) => ({ i, b, r: rutaBusqueda(b, i) })));

describe('páginas por búsqueda', () => {
  it('ninguna dirección pisa la de otra página', () => {
    const otras = IDIOMAS.flatMap((i) => PAGINAS.map((p) => `/${i}/${RUTAS[p][i]}/`));
    const mias = todas.map((x) => x.r);
    expect(new Set([...otras, ...mias]).size).toBe(otras.length + mias.length);
    for (const b of BUSQUEDAS) for (const i of IDIOMAS_BUSQUEDA) expect(TRAMO_BUSQUEDA[b][i]).toMatch(/^[a-z]+(-[a-z]+)*-andorra$/);
  });

  for (const { i, b, r } of todas) {
    const t = TEXTOS_BUSQUEDA[i][b];

    it(`${r}: título y descripción que caben, un solo H1 y Andorra en los tres`, () => {
      expect(existsSync(join(DIST, r, 'index.html'))).toBe(true);
      const html = lee(r);
      expect(html).toContain(`<title>${t.titulo}</title>`);
      expect([...t.titulo].length).toBeLessThanOrEqual(60);
      expect([...t.descripcion].length).toBeLessThanOrEqual(160);
      expect([...t.descripcion].length).toBeGreaterThan(110);
      expect(html.match(/<h1\b/g)).toHaveLength(1);
      for (const x of [t.titulo, t.descripcion, t.encabezado]) expect(x).toContain('Andorra');
    });

    it(`${r}: canónica propia y hreflang solo de los idiomas en que existe`, () => {
      const html = lee(r);
      expect(html).toContain(`<link rel="canonical" href="https://synentor.com${r}">`);
      expect(html).toContain(`<meta property="og:url" content="https://synentor.com${r}">`);
      const alternas = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
      expect(alternas).toEqual([
        ...IDIOMAS_BUSQUEDA.map((x) => [x, `https://synentor.com${rutaBusqueda(b, x)}`]),
        ['x-default', `https://synentor.com${rutaBusqueda(b, 'ca')}`],
      ]);
    });

    it(`${r}: el selector de idioma lleva a la misma página o, si no existe, a Servicios`, () => {
      const html = lee(r);
      for (const x of IDIOMAS) {
        const destino = tieneBusquedas(x) ? rutaBusqueda(b, x) : ruta('servicios', x);
        expect(html, x).toMatch(new RegExp(`<a href="${destino}" hreflang="${x}"`));
      }
      expect(html).not.toContain('aria-current="page"');
    });

    it(`${r}: enseña sus textos, sin marcadores, y enlaza a las otras, a Precios y a Contacto`, () => {
      const c = cuerpo(lee(r));
      const v = valoresBusqueda(i);
      for (const x of [...t.bloques.flatMap((k) => [k.t, k.p, ...k.puntos]), rellena(t.precio.p, v), ...t.preguntas.map((q) => rellena(q.r, v))])
        expect(c).toContain(x);
      expect(c.replace(/<script[\s\S]*?<\/script>/g, '')).not.toMatch(/\{[a-zA-Z]+\}|undefined|NaN/);
      for (const o of BUSQUEDAS.filter((x) => x !== b)) expect(c).toContain(`href="${rutaBusqueda(o, i)}"`);
      expect(c).toContain(`href="${asuntoBusqueda(b) === 'demostracion' ? enlaceDemostracion(i) : `${ruta('contacto', i)}?asunto=${asuntoBusqueda(b)}`}"`);
      if (b === 'gestorias') expect(c).toContain('id="gestorias"');
      else if (t.boton) expect(c).toContain(`>${t.boton}</a>`);
      else expect(c).toContain(`href="${ruta('precios', i)}#configurador"`);
    });

    it(`${r}: ningún importe, porcentaje ni «en desarrollo» escrito a mano`, () => {
      expect(JSON.stringify(t)).not.toMatch(/\d\s?€|\d\s?%|en desarrollo|en desenvolupament|en breve/i);
    });

    it(`${r}: datos estructurados con su dirección, el servicio en Andorra y las preguntas que se ven`, () => {
      const g = grafoPagina({ idioma: i, pagina: 'servicios', titulo: t.titulo, descripcion: t.descripcion, busqueda: b })['@graph'] as Record<string, any>[];
      expect(g.find((n) => n['@type'] === 'WebPage')!.url).toBe(`https://synentor.com${r}`);
      const servicios = g.filter((n) => n['@type'] === 'Service');
      expect(servicios).toHaveLength(1);
      expect(servicios[0]!.areaServed['@type']).toBe('Country');
      const faq = g.find((n) => n['@type'] === 'FAQPage')!;
      expect(faq.mainEntity.map((q: any) => q.name)).toEqual(t.preguntas.map((q) => q.p));
      expect(JSON.stringify(faq)).not.toMatch(/\{[a-zA-Z]+\}/);
    });
  }

  it('los dos idiomas cuentan lo mismo: los mismos bloques, puntos y preguntas', () => {
    const forma = (i: 'ca' | 'es') => BUSQUEDAS.map((b) => [TEXTOS_BUSQUEDA[i][b].bloques.map((k) => k.puntos.length), TEXTOS_BUSQUEDA[i][b].preguntas.length]);
    expect(forma('ca')).toEqual(forma('es'));
  });

  it('lo que anuncian está disponible en Andorra', () => {
    for (const p of ['base', 'rrhh', 'fiscal', 'compras', 'ventas_crm'] as Producto[]) expect(estadoModulo('AD', p), p).toBe('disponible');
  });

  it('las cifras salen de la tarifa', () => {
    const v = valoresBusqueda('es');
    expect(v.base).toContain(String(TARIFA.base.cuota));
    expect(v.rrhh).toContain(String(TARIFA.modulos.rrhh.cuota));
    expect(v.persona).toContain(String(TARIFA.modulos.rrhh.porPersona[0].precio));
    expect(v.hasta).toBe(String(TARIFA.modulos.rrhh.porPersona[0].hasta));
    expect(v.max).toBe(TARIFA.gestorias.maxEmpresas);
  });

  it('gestorías: la permanencia es la de las condiciones de Andorra, la misma que enseña Precios', () => {
    const c = condicionesDe('AD');
    expect(c.renovacion).toBe('tacita');
    const es = cuerpo(lee(rutaBusqueda('gestorias', 'es')));
    expect(es).toContain(`compromiso es de ${c.permanenciaMeses} meses y se renueva solo cada año. Para darte de baja, avisa ${c.avisoBajaDias} días antes`);
    expect(cuerpo(lee(rutaBusqueda('gestorias', 'ca')))).toContain(`avisa ${c.avisoBajaDias} dies abans de la renovació`);
    const precios = cuerpo(lee(ruta('precios', 'es')));
    for (const x of [`compromiso de ${c.permanenciaMeses} meses`, `aviso ${c.avisoBajaDias} días antes`, 'te entregamos el archivo con los datos']) expect(precios).toContain(x);
  });

  it('consultoría de IA: los precios son los del catálogo, con su cuota, y su botón no cuenta como demostración', () => {
    const de = (nombre: RegExp) => catalogo.servicios.find((s) => nombre.test(s.nombre))!;
    const v = valoresBusqueda('es');
    expect(v.iaDiagnostico).toBe(euros(de(/^Diagnóstico exprés/).precioDesde, 'es'));
    const autos = catalogo.servicios.filter((s) => s.categoria === 'automatizacion');
    expect(v.iaAutomatizacion).toBe(euros(Math.min(...autos.map((s) => s.precioDesde)), 'es'));
    expect(v.iaAutomatizacionCuota).toBe(euros(Math.min(...autos.map((s) => s.cuotaDesde)), 'es'));
    expect(v.iaFormacion).toBe(euros(Math.min(...catalogo.servicios.filter((s) => s.categoria === 'formacion').map((s) => s.precioDesde)), 'es'));
    expect(asuntoBusqueda('consultoria')).toBe('consultoria');
    for (const i of IDIOMAS_BUSQUEDA) {
      const c = cuerpo(lee(rutaBusqueda('consultoria', i)));
      expect(c).not.toContain('data-evento="demostracion"');
      expect(c.split('?asunto=consultoria"')).toHaveLength(3);
    }
  });

  it('talleres (TORKAI): los precios aprobados, y dice que aún no lo usa nadie y lo que falta', () => {
    expect(TARIFA.torkai).toEqual({ unaEspecialidad: 79, dosEspecialidades: 119, usuarios: 5 });
    const es = cuerpo(lee(rutaBusqueda('talleres', 'es')));
    const v = valoresBusqueda('es');
    for (const x of [`${v.torkaiUna} al mes`, String(v.torkaiDos), 'Todavía no. Está probado con datos de ejemplo', 'necesitan contratar cada servicio']) expect(es).toContain(x);
    expect(cuerpo(lee(rutaBusqueda('talleres', 'ca')))).toContain('Encara no. Està provat amb dades d’exemple');
  });

  it('tesorería: dice lo que no hace y de qué módulo sale cada parte', () => {
    const v = valoresBusqueda('es');
    const es = cuerpo(lee(rutaBusqueda('tesoreria', 'es')));
    for (const x of ['El programa no mueve dinero.', 'La carta la envías tú', 'Cargas el extracto que descargas de tu banca en línea', `van en la Base: ${v.base} al mes`, `pide Ventas y CRM, ${v.ventas}`]) expect(es).toContain(x);
    const ca = cuerpo(lee(rutaBusqueda('tesoreria', 'ca')));
    for (const x of ['El programa no mou diners.', 'La carta l’envies tu', 'Carregues l’extracte que descarregues']) expect(ca).toContain(x);
  });

  it('se llega desde el pie de cada página y desde Servicios, solo en catalán y castellano', () => {
    for (const i of IDIOMAS)
      for (const p of PAGINAS) {
        const html = lee(ruta(p, i));
        for (const b of BUSQUEDAS) {
          if (tieneBusquedas(i)) {
            expect(html.slice(html.indexOf('<footer')), `${i} ${p}`).toContain(`href="${rutaBusqueda(b, i)}"`);
            if (p === 'servicios') expect(cuerpo(html), i).toContain(`href="${rutaBusqueda(b, i)}"`);
          } else expect(html, `${i} ${p}`).not.toContain(TRAMO_BUSQUEDA[b].es);
        }
      }
  });

  it('están en el mapa del sitio y en llms.txt', () => {
    const mapa = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
    for (const { r } of todas) expect(mapa).toContain(`<loc>https://synentor.com${r}</loc>`);
    const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
    for (const b of BUSQUEDAS) expect(llms).toContain(`https://synentor.com${rutaBusqueda(b, 'es')}`);
  });
});
