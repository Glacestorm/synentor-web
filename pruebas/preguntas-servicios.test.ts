// Las preguntas de Servicios (27/12/2026): iguales en la página y en los datos estructurados, con los importes de la tarifa.
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { preguntasServicios } from '../src/i18n/preguntasServicios';
import { ruta, type Idioma } from '../src/i18n/idiomas';
import { TARIFA } from '../src/lib/precios/tarifa';
import { euros } from '../src/lib/formato';
import { grafoPagina } from '../src/lib/datosEstructurados';

const pagina = (i: Idioma) => `dist${ruta('servicios', i)}index.html`;
const limpio = (h: string) =>
  h.replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&nbsp;|\u00a0|\u202f/g, ' ').replace(/\s+/g, ' ');
const faqDe = (i: Idioma) =>
  (grafoPagina({ idioma: i, pagina: 'servicios', titulo: 't', descripcion: 'd' })['@graph'] as Record<string, any>[]).find(
    (n) => n['@type'] === 'FAQPage',
  );

describe('preguntas de Servicios', () => {
  it.each(['ca', 'es'] as const)('%s: la página enseña cada pregunta y su respuesta, y los datos estructurados dicen lo mismo', (i) => {
    const faq = preguntasServicios(i)!;
    expect(existsSync(pagina(i)), 'hay que construir antes').toBe(true);
    const texto = limpio(readFileSync(pagina(i), 'utf8').replace(/<script[\s\S]*?<\/script>/g, ''));
    for (const q of faq.preguntas) {
      expect(texto).toContain(limpio(q.p));
      expect(texto).toContain(limpio(q.r));
      expect(q.r).not.toMatch(/[{}]/);
    }
    expect(faqDe(i)!.mainEntity.map((q: any) => [q.name, q.acceptedAnswer.text])).toEqual(faq.preguntas.map((q) => [q.p, q.r]));
  });

  it('los importes salen de la tarifa', () => {
    const todo = preguntasServicios('es')!.preguntas.map((q) => q.r).join(' ');
    for (const n of [
      TARIFA.base.cuota,
      TARIFA.migracion.arranque,
      TARIFA.implantacion.jornada,
      TARIFA.webs.esencial,
      TARIFA.webs.profesional,
      TARIFA.webs.premiumDesde,
    ])
      expect(todo).toContain(euros(n, 'es'));
  });

  it('los idiomas sin preguntas no enseñan el bloque ni el dato estructurado', () => {
    for (const i of ['en', 'fr', 'pt', 'it', 'de'] as const) {
      expect(preguntasServicios(i)).toBeNull();
      expect(faqDe(i)).toBeUndefined();
      expect(readFileSync(pagina(i), 'utf8')).not.toContain('id="preguntas"');
    }
  });
});
