// Textos de la calculadora de la nómina andorrana (29/12/2026), en catalán y castellano. Los porcentajes y los importes
// de la ley salen de src/lib/nominaAndorra.ts: aquí, solo su marcador.
import type { Idioma } from './idiomas';
import { REGLAS_NOMINA } from '../lib/nominaAndorra';
import { euros, porcentaje } from '../lib/formato';

export const IDIOMAS_CALCULADORA = ['ca', 'es'] as const satisfies readonly Idioma[];
export type IdiomaCalculadora = (typeof IDIOMAS_CALCULADORA)[number];
export const tieneCalculadora = (i: Idioma): i is IdiomaCalculadora => (IDIOMAS_CALCULADORA as readonly string[]).includes(i);
export const TRAMO_CALCULADORA: Record<IdiomaCalculadora, string> = { ca: 'calculadora-sou-net-andorra', es: 'calculadora-sueldo-neto-andorra' };
export const rutaCalculadora = (i: IdiomaCalculadora) => `/${i}/${TRAMO_CALCULADORA[i]}/`;

export function valoresCalculadora(i: IdiomaCalculadora): Record<string, string> {
  const { cass, irpf } = REGLAS_NOMINA;
  return {
    cass: porcentaje(cass.trabajador, i),
    cassEmpresa: porcentaje(cass.empresa, i),
    tipo: porcentaje(irpf.tipo, i),
    gastos: porcentaje(irpf.gastos, i),
    gastosMaximo: euros(irpf.gastosMaximo, i),
    bonificacion: porcentaje(irpf.bonificacion, i),
    bonificacionMaxima: euros(irpf.bonificacionMaxima, i),
    minimo: euros(irpf.minimo, i),
    incapacidad: euros(irpf.incapacidad, i),
    conyuge: euros(irpf.conyuge, i),
  };
}

const es = {
  enlace: 'Calculadora de la nómina de Andorra',
  titulo: 'Calculadora de sueldo neto en Andorra: CASS e IRPF',
  descripcion: 'Escribe el sueldo bruto y mira el neto en Andorra: la CASS, el IRPF estimado y lo que le cuesta a la empresa. Gratis y sin dar tu correo.',
  antetitulo: 'Calculadora gratuita',
  encabezado: 'Del bruto al neto en Andorra.',
  entrada: 'Escribe el sueldo y mira al momento la CASS, el IRPF, el neto y lo que le cuesta a la empresa. Sin registro: la cuenta se hace en tu navegador y no nos llega nada de lo que escribes.',
  sueldo: 'Sueldo bruto, en euros',
  periodo: 'Este sueldo es',
  periodos: { mes: 'Al mes, en 12 pagas', anio: 'Al año' },
  situacion: 'Tu situación',
  situaciones: {
    general: 'General',
    conyuge: 'Tengo cónyuge sin ninguna renta',
    incapacidad: 'Tengo una incapacidad reconocida',
  },
  error: 'Escribe un sueldo en números, por ejemplo 2.500.',
  resultado: {
    titulo: 'El resultado',
    netoMes: 'Neto al mes',
    alAnio: 'Al año',
    bruto: 'Sueldo bruto',
    cass: 'CASS de la persona ({cass})',
    irpf: 'IRPF estimado',
    neto: 'Sueldo neto',
    cassEmpresa: 'CASS de la empresa ({cassEmpresa})',
    coste: 'Coste para la empresa',
  },
  aviso: 'Es una estimación para una persona que trabaja todo el año en una sola empresa y no tiene otras rentas. El IRPF es el del año entero repartido en 12 meses: la retención de tu nómina puede ser otra.',
  ejemplos: {
    titulo: 'Ejemplos para no tener que calcular',
    texto: 'Doce pagas, situación general.',
    columnas: ['Bruto al mes', 'Bruto al año', 'CASS', 'IRPF', 'Neto al mes', 'Coste de la empresa al año'],
  },
  pasos: {
    titulo: 'Cómo se hace la cuenta',
    lista: [
      'La CASS se queda el {cass} del bruto. La empresa paga aparte otro {cassEmpresa}.',
      'Para el IRPF, al bruto se le resta esa CASS y un {gastos} de gastos, con un máximo de {gastosMaximo} al año.',
      'Los primeros {minimo} no pagan. Son {incapacidad} con una incapacidad reconocida y {conyuge} si tu cónyuge no tiene ninguna renta.',
      'El resto paga el {tipo}, con una bonificación del {bonificacion} de la cuota, calculada desde {minimo}, que no pasa de {bonificacionMaxima} al año.',
    ],
  },
  preguntas: {
    titulo: 'Preguntas frecuentes',
    lista: [
      { p: '¿Qué no tiene en cuenta?', r: 'Las reducciones por hijos o ascendientes a cargo, la vivienda y los planes de pensiones, que pueden bajar el IRPF. Tampoco los pagos en especie, los embargos, las bajas, los autónomos ni quien ya cobra una jubilación, que cotiza de otra forma.' },
      { p: '¿Por qué mi nómina no da lo mismo?', r: 'Porque la empresa retiene cada mes un porcentaje y la cuenta definitiva sale en la declaración del año siguiente. Si has empezado a mitad de año, tienes extras o has comunicado reducciones, la retención cambia.' },
      { p: '¿De dónde salen los porcentajes?', r: 'De la página de cotizaciones de la CASS, de la Ley 5/2014 del impuesto sobre la renta de las personas físicas y de la guía del Govern, consultadas el {fecha}.' },
      { p: '¿Vale para 2027?', r: 'Sí. A {fecha} no consta ningún cambio aprobado en estas cifras. El presupuesto de 2027 todavía se tramita en el Consell General; si cambia alguna, pondremos al día la calculadora.' },
      { p: '¿Sirve para presentar la declaración?', r: 'No. Es orientativa y no sustituye a tu gestoría ni a lo que diga la administración.' },
    ],
  },
  fuentes: 'Fuentes',
  fuenteCass: 'CASS: cotizaciones',
  fuenteIrpf: 'Govern d’Andorra: guía del IRPF (PDF)',
  programa: {
    titulo: '¿Haces las nóminas de tu empresa?',
    texto: 'Synentor hace esta cuenta en cada nómina, con el contrato, la CASS, el IRPF, las vacaciones y la contabilidad en el mismo programa.',
    enlace: 'Ver el programa de nóminas',
    demo: 'Pide una demostración',
  },
};
export type TextosCalculadora = typeof es;

const ca: TextosCalculadora = {
  enlace: 'Calculadora de la nòmina d’Andorra',
  titulo: 'Calculadora de sou net a Andorra: CASS i IRPF',
  descripcion: 'Escriu el sou brut i mira el net a Andorra: la CASS, l’IRPF estimat i el que li costa a l’empresa. Gratis i sense donar el teu correu.',
  antetitulo: 'Calculadora gratuïta',
  encabezado: 'Del brut al net a Andorra.',
  entrada: 'Escriu el sou i mira al moment la CASS, l’IRPF, el net i el que li costa a l’empresa. Sense registre: el càlcul es fa al teu navegador i no ens arriba res del que escrius.',
  sueldo: 'Sou brut, en euros',
  periodo: 'Aquest sou és',
  periodos: { mes: 'Al mes, en 12 pagues', anio: 'A l’any' },
  situacion: 'La teva situació',
  situaciones: {
    general: 'General',
    conyuge: 'Tinc cònjuge sense cap renda',
    incapacidad: 'Tinc una incapacitat reconeguda',
  },
  error: 'Escriu un sou en números, per exemple 2.500.',
  resultado: {
    titulo: 'El resultat',
    netoMes: 'Net al mes',
    alAnio: 'A l’any',
    bruto: 'Sou brut',
    cass: 'CASS de la persona ({cass})',
    irpf: 'IRPF estimat',
    neto: 'Sou net',
    cassEmpresa: 'CASS de l’empresa ({cassEmpresa})',
    coste: 'Cost per a l’empresa',
  },
  aviso: 'És una estimació per a una persona que treballa tot l’any en una sola empresa i no té altres rendes. L’IRPF és el de tot l’any repartit en 12 mesos: la retenció de la teva nòmina pot ser una altra.',
  ejemplos: {
    titulo: 'Exemples per no haver de calcular',
    texto: 'Dotze pagues, situació general.',
    columnas: ['Brut al mes', 'Brut a l’any', 'CASS', 'IRPF', 'Net al mes', 'Cost de l’empresa a l’any'],
  },
  pasos: {
    titulo: 'Com es fa el càlcul',
    lista: [
      'La CASS es queda el {cass} del brut. L’empresa paga a part un altre {cassEmpresa}.',
      'Per a l’IRPF, al brut se li resta aquesta CASS i un {gastos} de despeses, amb un màxim de {gastosMaximo} l’any.',
      'Els primers {minimo} no paguen. Són {incapacidad} amb una incapacitat reconeguda i {conyuge} si el teu cònjuge no té cap renda.',
      'La resta paga el {tipo}, amb una bonificació del {bonificacion} de la quota, calculada des de {minimo}, que no passa de {bonificacionMaxima} l’any.',
    ],
  },
  preguntas: {
    titulo: 'Preguntes freqüents',
    lista: [
      { p: 'Què no té en compte?', r: 'Les reduccions per fills o ascendents a càrrec, l’habitatge i els plans de pensions, que poden abaixar l’IRPF. Tampoc els pagaments en espècie, els embargaments, les baixes, els autònoms ni qui ja cobra una jubilació, que cotitza d’una altra manera.' },
      { p: 'Per què la meva nòmina no dona el mateix?', r: 'Perquè l’empresa reté cada mes un percentatge i el càlcul definitiu surt a la declaració de l’any següent. Si has començat a mig any, tens extres o has comunicat reduccions, la retenció canvia.' },
      { p: 'D’on surten els percentatges?', r: 'De la pàgina de cotitzacions de la CASS, de la Llei 5/2014 de l’impost sobre la renda de les persones físiques i de la guia del Govern, consultades el {fecha}.' },
      { p: 'Val per al 2027?', r: 'Sí. A {fecha} no consta cap canvi aprovat en aquestes xifres. El pressupost del 2027 encara es tramita al Consell General; si en canvia alguna, posarem al dia la calculadora.' },
      { p: 'Serveix per presentar la declaració?', r: 'No. És orientativa i no substitueix la teva gestoria ni el que digui l’administració.' },
    ],
  },
  fuentes: 'Fonts',
  fuenteCass: 'CASS: cotitzacions',
  fuenteIrpf: 'Govern d’Andorra: guia de l’IRPF (PDF)',
  programa: {
    titulo: 'Fas les nòmines de la teva empresa?',
    texto: 'Synentor fa aquest càlcul a cada nòmina, amb el contracte, la CASS, l’IRPF, les vacances i la comptabilitat al mateix programa.',
    enlace: 'Veure el programa de nòmines',
    demo: 'Demana una demostració',
  },
};
export const TEXTOS_CALCULADORA: Record<IdiomaCalculadora, TextosCalculadora> = { ca, es };
