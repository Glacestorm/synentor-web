// Preguntas de la página de Servicios con las palabras del cliente, en catalán y castellano (27/12/2026, docs/SEO.md). Cada
// respuesta repite algo que la propia página ya dice; los importes salen de la tarifa. En los demás idiomas no salen.
import { TARIFA } from '../lib/precios/tarifa';
import { euros } from '../lib/formato';
import type { Idioma } from './idiomas';
import { rellena } from './rellena';

export interface Pregunta {
  p: string;
  r: string;
}

const ca = {
  titulo: 'El que ens pregunteu abans de començar',
  preguntas: [
    {
      p: 'Puc passar les dades del programa que tinc ara?',
      r: 'Sí. Portem proveïdors, empleats, productes i contactes des de CSV o Excel per {arranque}. A Andorra també la comptabilitat i les nòmines anteriors, que es paguen a part. Els clients, els cobraments i pagaments pendents i l’estoc inicial es fan a mida.',
    },
    {
      p: 'Quant costa posar en marxa un ERP?',
      r: 'La Base costa {base} al mes i cada mòdul s’hi suma a part. Instal·lar, configurar, carregar les dades i formar l’equip costa {jornada} la jornada, des de {minimo} jornades. Tot sense impostos.',
    },
    {
      p: 'Ens porteu vosaltres la comptabilitat o les nòmines?',
      r: 'No. Nosaltres hi posem el programa, la formació i el suport; la comptabilitat i les nòmines les porta el teu equip o la teva gestoria.',
    },
    {
      p: 'Qui ens ajuda si tenim un dubte?',
      r: 'Ens truques o ens escrius de dilluns a divendres, de 9:00 a 18:00 (hora d’Andorra), i responem en un dia laborable. La Suite inclou {horas} hores de suport al mes.',
    },
    {
      p: 'Quant costa fer una pàgina web?',
      r: 'Una web d’una pàgina, {esencial}. Fins a 6 pàgines i 3 idiomes, {profesional}. Fins a 12 pàgines, amb disseny de marca i una calculadora a mida, des de {premium}. Tot sense impostos.',
    },
  ],
};

const es: typeof ca = {
  titulo: 'Lo que nos preguntáis antes de empezar',
  preguntas: [
    {
      p: '¿Puedo pasar los datos del programa que tengo ahora?',
      r: 'Sí. Traemos proveedores, empleados, productos y contactos desde CSV o Excel por {arranque}. En Andorra también la contabilidad y las nóminas anteriores, que se pagan aparte. Los clientes, los cobros y pagos pendientes y el stock inicial se hacen a medida.',
    },
    {
      p: '¿Cuánto cuesta poner en marcha un ERP?',
      r: 'La Base cuesta {base} al mes y cada módulo se suma aparte. Instalar, configurar, cargar los datos y formar al equipo cuesta {jornada} la jornada, desde {minimo} jornadas. Todo sin impuestos.',
    },
    {
      p: '¿Nos lleváis vosotros la contabilidad o las nóminas?',
      r: 'No. Nosotros ponemos el programa, la formación y el soporte; la contabilidad y las nóminas las lleva tu equipo o tu gestoría.',
    },
    {
      p: '¿Quién nos ayuda si tenemos una duda?',
      r: 'Nos llamas o nos escribes de lunes a viernes, de 9:00 a 18:00 (hora de Andorra), y respondemos en un día laborable. La Suite incluye {horas} horas de soporte al mes.',
    },
    {
      p: '¿Cuánto cuesta hacer una página web?',
      r: 'Una web de una página, {esencial}. Hasta 6 páginas y 3 idiomas, {profesional}. Hasta 12 páginas, con diseño de marca y una calculadora a medida, desde {premium}. Todo sin impuestos.',
    },
  ],
};

const TEXTOS_PREGUNTAS: Partial<Record<Idioma, typeof ca>> = { ca, es };

/** Las preguntas de Servicios con los importes puestos, o null si ese idioma no las tiene. */
export function preguntasServicios(idioma: Idioma): { titulo: string; preguntas: Pregunta[] } | null {
  const t = TEXTOS_PREGUNTAS[idioma];
  if (!t) return null;
  const eur = (n: number) => euros(n, idioma);
  const valores = {
    arranque: eur(TARIFA.migracion.arranque),
    base: eur(TARIFA.base.cuota),
    jornada: eur(TARIFA.implantacion.jornada),
    minimo: TARIFA.implantacion.minimoSuite,
    horas: TARIFA.soporte.horasIncluidasMes,
    esencial: eur(TARIFA.webs.esencial),
    profesional: eur(TARIFA.webs.profesional),
    premium: eur(TARIFA.webs.premiumDesde),
  };
  return { titulo: t.titulo, preguntas: t.preguntas.map((q) => ({ p: q.p, r: rellena(q.r, valores) })) };
}
