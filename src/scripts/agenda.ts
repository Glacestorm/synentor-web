// La agenda de demostraciones en el navegador: pinta el mes con los días que tienen alguna hora libre, las horas del día y el
// formulario, y reserva. «Reservada» SOLO si el Worker contesta { ok: true }. Las horas las decide siempre el Worker.
import { rellena } from '../i18n/rellena';
import type { TextosAgenda } from '../i18n/agenda';
import type { Dia } from '../lib/agenda';

export interface DatosAgenda {
  idioma: string;
  textos: TextosAgenda;
  duracionMin: number;
  contacto: string;
}

const mes = (fecha: string) => fecha.slice(0, 7);
const dos = (n: number) => String(n).padStart(2, '0');

export async function montaAgenda(raiz: HTMLElement, { idioma, textos: tx, duracionMin, contacto }: DatosAgenda): Promise<void> {
  const q = <T extends HTMLElement>(s: string) => raiz.querySelector<T>(s)!;
  const aviso = q('.ag-aviso');
  const cuerpo = q('.agenda');
  const rejilla = q('.ag-rejilla');
  const horas = q('.ag-horas-lista');
  const form = q<HTMLFormElement>('form');
  const estado = q('.estado-envio');
  const enviar = q<HTMLButtonElement>('form button[type="submit"]');
  let dias: Dia[] = [];
  let verMes = '';
  let fecha = '';
  let hora = '';

  const escribe = (f: string, o: Intl.DateTimeFormatOptions) => {
    const t = new Date(`${f}T12:00:00Z`).toLocaleDateString(idioma, { ...o, timeZone: 'UTC' });
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  const diaLargo = (f: string) => escribe(f, { weekday: 'long', day: 'numeric', month: 'long' });
  const fin = (h: string) => {
    const m = Number(h.slice(0, 2)) * 60 + Number(h.slice(3)) + duracionMin;
    return `${dos(Math.floor(m / 60))}:${dos(m % 60)}`;
  };
  const crea = (etiqueta: string, clase: string, texto: string) => {
    const e = document.createElement(etiqueta);
    e.className = clase;
    e.textContent = texto;
    return e;
  };
  /** Un texto con {enlace}: el hueco es un enlace a Contacto. */
  const conEnlace = (plantilla: string) => {
    const [antes, despues] = plantilla.split('{enlace}');
    const a = document.createElement('a');
    a.href = contacto;
    a.textContent = tx.otraEnlace;
    aviso.replaceChildren(antes ?? '', a, despues ?? '');
    aviso.hidden = false;
    cuerpo.hidden = true;
  };
  const dice = (texto: string, error: boolean) => {
    estado.textContent = texto;
    estado.classList.toggle('error', error);
  };

  const pinta = () => {
    const meses = [...new Set(dias.map((d) => mes(d.fecha)))];
    q('.ag-mes strong').textContent = escribe(`${verMes}-01`, { month: 'long', year: 'numeric' });
    q<HTMLButtonElement>('.ag-anterior').disabled = meses.indexOf(verMes) <= 0;
    q<HTMLButtonElement>('.ag-siguiente').disabled = meses.indexOf(verMes) === meses.length - 1;

    const primero = new Date(`${verMes}-01T12:00:00Z`);
    const cuantos = new Date(Date.UTC(primero.getUTCFullYear(), primero.getUTCMonth() + 1, 0)).getUTCDate();
    // 2024-01-01 fue lunes: de ahí salen los nombres de los días.
    const cabecera = Array.from({ length: 7 }, (_, i) => crea('span', 'ag-semana', escribe(`2024-01-0${i + 1}`, { weekday: 'short' })));
    const vacios = Array.from({ length: (primero.getUTCDay() + 6) % 7 }, () => document.createElement('span'));
    const botones = Array.from({ length: cuantos }, (_, i) => {
      const f = `${verMes}-${dos(i + 1)}`;
      const b = crea('button', 'ag-dia', String(i + 1)) as HTMLButtonElement;
      b.type = 'button';
      b.disabled = !dias.some((d) => d.fecha === f);
      b.dataset.fecha = f;
      b.setAttribute('aria-label', diaLargo(f));
      b.setAttribute('aria-pressed', String(f === fecha));
      return b;
    });
    rejilla.replaceChildren(...cabecera, ...vacios, ...botones);

    q('.ag-horas strong').textContent = fecha ? diaLargo(fecha) : tx.elige;
    horas.replaceChildren(...(dias.find((d) => d.fecha === fecha)?.horas ?? []).map((h) => {
      const b = crea('button', 'ag-hora', h) as HTMLButtonElement;
      b.type = 'button';
      b.dataset.hora = h;
      b.setAttribute('aria-pressed', String(h === hora));
      return b;
    }));
    q('.ag-eleccion').hidden = !hora;
    q('.ag-eleccion-dia').textContent = fecha ? diaLargo(fecha) : '';
    q('.ag-eleccion-hora').textContent = hora ? rellena(tx.de, { inicio: hora, fin: fin(hora) }) : '';
    enviar.disabled = !hora;
  };
  /** Pintar de nuevo quita el botón que tenía el foco: se devuelve al que hace sus veces. */
  const pintaYEnfoca = (selector: string) => {
    pinta();
    raiz.querySelector<HTMLElement>(selector)?.focus();
  };

  const carga = async (): Promise<void> => {
    try {
      const r = await fetch('/api/agenda/huecos');
      const d = (await r.json()) as { ok?: boolean; dias?: Dia[] };
      if (!r.ok || d.ok !== true || !Array.isArray(d.dias)) return conEnlace(tx.errores.apagada);
      dias = d.dias;
    } catch {
      return conEnlace(tx.errores.apagada);
    }
    if (!dias.length) return conEnlace(tx.errores.vacia);
    if (!dias.some((x) => x.fecha === fecha)) fecha = '';
    hora = '';
    verMes = mes(fecha || dias[0]!.fecha);
    aviso.hidden = true;
    cuerpo.hidden = false;
    pinta();
  };

  const mueve = (paso: number) => {
    const meses = [...new Set(dias.map((d) => mes(d.fecha)))];
    verMes = meses[meses.indexOf(verMes) + paso] ?? verMes;
    pinta();
  };
  q('.ag-anterior').addEventListener('click', () => mueve(-1));
  q('.ag-siguiente').addEventListener('click', () => mueve(1));
  rejilla.addEventListener('click', (ev) => {
    const f = (ev.target as HTMLElement).dataset.fecha;
    if (!f) return;
    fecha = f;
    hora = '';
    pintaYEnfoca(`[data-fecha="${f}"]`);
  });
  horas.addEventListener('click', (ev) => {
    const h = (ev.target as HTMLElement).dataset.hora;
    if (!h) return;
    hora = h;
    pintaYEnfoca(`[data-hora="${h}"]`);
  });

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (!hora || enviar.disabled) return;
    if (!form.checkValidity()) {
      form.reportValidity();
      return dice(tx.errores.datos, true);
    }
    const datos = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const elegida = { fecha, hora };
    enviar.disabled = true;
    dice(tx.confirmando, false);
    let error: keyof TextosAgenda['errores'] = 'servicio';
    try {
      const r = await fetch('/api/agenda/reserva', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...elegida, idioma, nombre: datos.nombre, correo: datos.correo, empresa: datos.empresa, web: datos.web,
          consentimiento: datos.consentimiento === 'on', turnstile: datos['cf-turnstile-response'] ?? '',
        }),
      });
      const d = (await r.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (r.ok && d?.ok === true) {
        const hecho = crea('div', 'ag-hecho', '');
        const h2 = crea('h2', '', tx.hecho);
        h2.tabIndex = -1;
        hecho.replaceChildren(h2, crea('p', '', rellena(tx.hechoTexto, { dia: diaLargo(elegida.fecha), inicio: elegida.hora, fin: fin(elegida.hora), correo: datos.correo ?? '' })));
        cuerpo.replaceChildren(hecho);
        h2.focus({ preventScroll: true });
        // La cabecera fija taparía el título: se sube al principio de la agenda (jsdom no tiene scrollIntoView).
        cuerpo.scrollIntoView?.({ block: 'start' });
        return;
      }
      if (d?.error === 'datos' || d?.error === 'robot' || d?.error === 'ocupado') error = d.error;
    } catch {
      // Sin respuesta no se sabe si la cita está hecha: el texto de «servicio» lo dice.
    }
    // El testigo antirrobot solo vale una vez.
    (window as { turnstile?: { reset(): void } }).turnstile?.reset();
    if (error === 'ocupado') await carga();
    else enviar.disabled = false;
    dice(tx.errores[error], true);
  });

  await carga();
}
