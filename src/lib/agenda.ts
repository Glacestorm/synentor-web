// El cálculo de la agenda de demostraciones: qué días y horas se ofrecen. Lo usan el Worker (que manda) y las pruebas. Todo en
// hora de Andorra, también con el cambio de hora. Sin nada de las citas: de lo ocupado solo entran el principio y el fin.
import { AGENDA, FESTIVOS_PARROQUIA } from '../datos/agenda';

export interface Tramo {
  inicio: Date;
  fin: Date;
}
export interface Dia {
  /** «2027-01-12» */
  fecha: string;
  /** «15:00», en hora de Andorra. */
  horas: string[];
}

const MINUTO = 60_000;
const DIA = 24 * 60 * MINUTO;
const dos = (n: number) => String(n).padStart(2, '0');
const enMinutos = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3, 5));
const comoUtc = (fecha: string) => new Date(`${fecha}T00:00:00Z`);
const suma = (fecha: string, dias: number) => new Date(comoUtc(fecha).getTime() + dias * DIA).toISOString().slice(0, 10);

/** El domingo de Pascua (calendario gregoriano, algoritmo de Meeus). */
export function pascua(anio: number): string {
  const a = anio % 19;
  const b = Math.floor(anio / 100);
  const c = anio % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return `${anio}-${dos(Math.floor(n / 31))}-${dos((n % 31) + 1)}`;
}

/** Las 14 fiestas de Andorra (las mismas que lleva el calendario laboral del ERP) y las de la parroquia. */
const FIJOS = ['01-01', '01-06', '03-14', '05-01', '08-15', '09-08', '11-01', '12-08', '12-25', '12-26'];
export function esFestivo(fecha: string): boolean {
  if (FIJOS.includes(fecha.slice(5)) || FESTIVOS_PARROQUIA.includes(fecha.slice(5))) return true;
  const p = pascua(Number(fecha.slice(0, 4)));
  // Lunes de Carnaval, Viernes Santo, Lunes de Pascua y Lunes de Pentecostés.
  return [-48, -2, 1, 50].some((d) => suma(p, d) === fecha);
}

const seOfrece = (fecha: string) => comoUtc(fecha).getUTCDay() !== 0 && !esFestivo(fecha);

/** Las horas de un día cualquiera: cada cita, con su descanso detrás, hasta que ya no cabe otra entera. */
export function horasDelDia(): string[] {
  const horas: string[] = [];
  for (let m = enMinutos(AGENDA.abre); m + AGENDA.duracionMin <= enMinutos(AGENDA.cierra); m += AGENDA.duracionMin + AGENDA.descansoMin) {
    horas.push(`${dos(Math.floor(m / 60))}:${dos(m % 60)}`);
  }
  return horas;
}

const reloj = new Intl.DateTimeFormat('en-CA', {
  timeZone: AGENDA.zona, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
});
/** «2027-01-12T15:00» en Andorra de un instante. */
function enAndorra(d: Date): string {
  const p = Object.fromEntries(reloj.formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/** El instante de una fecha y hora de Andorra. */
export function instante(fecha: string, hora: string): Date {
  const supuesto = new Date(`${fecha}T${hora}:00Z`).getTime();
  const desfase = new Date(`${enAndorra(new Date(supuesto))}:00Z`).getTime() - supuesto;
  return new Date(supuesto - desfase);
}

export const tramoDe = (fecha: string, hora: string): Tramo => {
  const inicio = instante(fecha, hora);
  return { inicio, fin: new Date(inicio.getTime() + AGENDA.duracionMin * MINUTO) };
};

/** De cuándo a cuándo se puede reservar ahora mismo. */
export const ventana = (ahora: Date): Tramo => ({
  inicio: new Date(ahora.getTime() + AGENDA.antelacionHoras * 60 * MINUTO),
  fin: new Date(ahora.getTime() + AGENDA.plazoDias * DIA),
});

/** Los días con alguna hora libre, en orden. Un día sin horas no sale. */
export function huecos(ahora: Date, ocupado: readonly Tramo[]): Dia[] {
  const v = ventana(ahora);
  const ultimo = enAndorra(v.fin).slice(0, 10);
  const dias: Dia[] = [];
  for (let fecha = enAndorra(v.inicio).slice(0, 10); fecha <= ultimo; fecha = suma(fecha, 1)) {
    if (!seOfrece(fecha)) continue;
    const horas = horasDelDia().filter((h) => {
      const t = tramoDe(fecha, h);
      return t.inicio >= v.inicio && t.fin <= v.fin && !ocupado.some((o) => o.inicio < t.fin && o.fin > t.inicio);
    });
    if (horas.length) dias.push({ fecha, horas });
  }
  return dias;
}
