// Que ningún texto se quede en castellano o en catalán dentro de otro idioma (16/12/2026: el italiano tenía «Web Esencial» y
// «Web Profesional»). La prueba de claves (textos.test.ts) no lo ve: la clave existe, pero el valor es una copia.
// Se compara cada valor con el del castellano y el del catalán EN LA MISMA CLAVE. Solo pasan los nombres propios y las
// palabras que se escriben igual en ese idioma, apuntados aquí. El bloque `legal` lo vigila su propia revisión jurídica.
import { describe, expect, it } from 'vitest';
import { TEXTOS } from '../src/i18n/t';
import { INCLUYE } from '../src/i18n/incluye';
import { CAMBIOS_PAIS } from '../src/i18n/incluyePais';
import { CONDICIONES_PAIS } from '../src/i18n/condicionesPais';
import { IDIOMAS, type Idioma } from '../src/i18n/idiomas';

function hojas(o: unknown, p = ''): [string, string][] {
  if (typeof o === 'string') return [[p, o]];
  return Object.entries(o as Record<string, unknown>).flatMap(([k, v]) => hojas(v, p ? `${p}.${k}` : k));
}

/** Nombres de producto, de país y siglas: iguales en todos los idiomas. */
const COMUNES = new Set([
  'Synentor',
  'Synentor Suite ERP-CRM',
  'Synentor Base',
  'MUV',
  'Andorra',
  'Portugal',
  'IGI ({porcentaje})',
  'C. Eléctrica',
  'Web Premium',
  'Synentor Facturación',
  'IGI',
  'Marketing',
]);

/** Palabras que en ese idioma se escriben igual que en castellano o catalán. */
const IGUALES: Record<Exclude<Idioma, 'ca' | 'es'>, string[]> = {
  en: ['Legal', 'Cookies'],
  fr: ['Cookies', 'Disponible', 'Nom'],
  it: ['Energia', 'Francia', 'Italia'],
  de: ['Cookies', 'Luxemburg', 'Personal (Andorra)'],
  pt: [
    'Contacto', 'Idioma', 'Empresa', 'Legal', 'Aviso legal', 'Cookies', 'Política de cookies', 'Compras', 'Bancos',
    'Contabilizada', '{n} de {max}', 'Compras inteligentes', 'Fiscal', 'Energia', 'Arranque', 'Páginas web',
    'Web Essencial', 'País', 'França', 'Bélgica', 'Luxemburgo', 'Anual', 'Empresa {n}', 'Empresa principal', 'Menos',
    'Empresa adicional', 'Ajuste por país', 'Cancelar', 'de {min} a {max}',
    'Entrar', 'Empresas', 'Tarifa', 'Packs de módulos', 'Pack IA privada', 'Módulos', 'IA privada', 'Módulo',
    'Recuperar clientes', 'Agente normativo de Andorra', 'Voz', 'Recomendado',
  ],
};

const FUENTES = {
  textos: TEXTOS as Record<Idioma, unknown>,
  incluye: INCLUYE as Record<Idioma, unknown>,
  incluyePais: CAMBIOS_PAIS as Record<Idioma, unknown>,
  condiciones: CONDICIONES_PAIS as Record<Idioma, unknown>,
};

/** Sin letras (solo marcadores, cifras o signos): no hay nada que traducir. */
const sinLetras = (v: string) => v.replace(/\{[a-zA-Z0-9]+\}/g, '').replace(/[\s\p{P}\p{S}\d]/gu, '') === '';

describe('ningún texto sin traducir', () => {
  for (const [nombre, fuente] of Object.entries(FUENTES)) {
    const es = new Map(hojas(fuente.es));
    const ca = new Map(hojas(fuente.ca));
    for (const idioma of IDIOMAS.filter((i): i is keyof typeof IGUALES => i !== 'es' && i !== 'ca')) {
      it(`${nombre} · ${idioma}: nada copiado del castellano ni del catalán`, () => {
        const permitidos = new Set([...COMUNES, ...IGUALES[idioma]]);
        const copias = hojas(fuente[idioma])
          .filter(([k]) => !k.startsWith('legal.'))
          .filter(([k, v]) => !sinLetras(v) && (v === es.get(k) || v === ca.get(k)) && !permitidos.has(v))
          .map(([k, v]) => `${k}: «${v}»`);
        expect(copias).toEqual([]);
      });
    }
  }

  it('la lista de palabras iguales no guarda nada que ya no se use (solo baja)', () => {
    for (const [idioma, lista] of Object.entries(IGUALES)) {
      const usados = new Set(Object.values(FUENTES).flatMap((f) => hojas(f[idioma as Idioma]).map(([, v]) => v)));
      for (const v of lista) expect(usados.has(v), `${idioma}: «${v}»`).toBe(true);
    }
  });
});

describe('el alemán y el italiano, con sus palabras (16/12/2026)', () => {
  it('«en desarrollo inminente» en alemán no dice «poco antes de desarrollar»', () => {
    const de = hojas(TEXTOS.de).map(([, v]) => v);
    expect(de.filter((v) => /kurz vor der Entwicklung/i.test(v))).toEqual([]);
    expect(TEXTOS.de!.estados.inminente).toBe(TEXTOS.de!.precios.configurador.estados.inminente);
  });

  it('las webs a medida tienen nombre italiano', () => {
    expect(TEXTOS.it!.servicios.webs.esencial.nombre).toBe('Web Essenziale');
    expect(TEXTOS.it!.servicios.webs.profesional.nombre).toBe('Web Professionale');
  });
});
