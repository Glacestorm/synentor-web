// La cuenta de la portada que amanece: qué luz, qué mensaje y dónde está el anillo en cada minuto del día. Sin pantalla.

/** Los cinco dibujos del valle (public/imagenes/valle/): el minuto en que empieza cada uno y el sitio del anillo, en % de la
 *  escena, en ancho (`d`) y en el móvil (`m`). */
export const TRAMOS = [
  { min: 300, fichero: '05', d: [72, 31], m: [44, 29], estrellas: 0.6, halo: 0.5 },
  { min: 540, fichero: '09', d: [76, 22], m: [45, 21], estrellas: 0, halo: 1 },
  { min: 780, fichero: '13', d: [82, 20], m: [60, 18], estrellas: 0, halo: 0.7 },
  { min: 1080, fichero: '18', d: [86, 26], m: [74, 24], estrellas: 0, halo: 1 },
  { min: 1320, fichero: '22', d: [90, 20], m: [82, 19], estrellas: 1, halo: 0.25 },
] as const;

const DIA = 1440;
const aDia = (min: number) => ((min % DIA) + DIA) % DIA;

export interface Escena {
  /** El tramo en el que está la hora (manda en el mensaje) y el que viene. */
  tramo: number;
  siguiente: number;
  /** Cuánto se ve ya la luz del siguiente, de 0 a 1. */
  mezcla: number;
  anillo: [number, number];
  estrellas: number;
  halo: number;
}

export function escena(minuto: number, movil: boolean): Escena {
  const min = aDia(minuto);
  let tramo = TRAMOS.length - 1;
  TRAMOS.forEach((t, i) => {
    if (min >= t.min) tramo = i;
  });
  if (min < TRAMOS[0].min) tramo = TRAMOS.length - 1;
  const siguiente = (tramo + 1) % TRAMOS.length;
  const a = TRAMOS[tramo]!;
  const b = TRAMOS[siguiente]!;
  // Cada luz aguanta el primer tercio de su tramo y luego pasa poco a poco a la siguiente.
  const avance = aDia(min - a.min) / aDia(b.min - a.min);
  const g = Math.max(0, (avance - 0.35) / 0.65);
  const mezcla = g * g * (3 - 2 * g);
  const mix = (p: number, q: number) => p + (q - p) * mezcla;
  const [ax, ay] = movil ? a.m : a.d;
  const [bx, by] = movil ? b.m : b.d;
  // De la noche al alba, el anillo pasa por detrás de las montañas en vez de volver por el cielo.
  const hunde = siguiente === 0 ? Math.sin(mezcla * Math.PI) * 22 : 0;
  return { tramo, siguiente, mezcla, anillo: [mix(ax, bx), mix(ay, by) + hunde], estrellas: mix(a.estrellas, b.estrellas), halo: mix(a.halo, b.halo) };
}

/** Los minutos desde medianoche en Andorra, esté donde esté quien mira. */
export function minutoAndorra(fecha: Date): number {
  const partes = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Andorra', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(fecha);
  const n = (tipo: string) => Number(partes.find((p) => p.type === tipo)?.value ?? 0);
  return n('hour') * 60 + n('minute');
}

export function reloj(minuto: number): string {
  const min = Math.floor(aDia(minuto));
  return `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
}
