// El examen público en el navegador: pide el examen, pinta la nota y los arreglos, y pide el informe por correo. El dominio va
// siempre en el cuerpo de la petición, nunca en la dirección. «Enviado» SOLO si el Worker contesta { ok: true }.
import type { TextosExamen } from '../i18n/examen/pagina';
import { rellena } from '../i18n/rellena';
import type { Resultado } from '../../worker/examen';

export interface DatosExamen {
  idioma: string;
  sitekey: string;
  textos: TextosExamen;
}

interface Turnstile {
  render(donde: HTMLElement, opciones: Record<string, unknown>): string | undefined;
  getResponse(id: string): string | undefined;
  reset(id: string): void;
}
const deCloudflare = () => (window as { turnstile?: Turnstile }).turnstile;
const espera = (ms: number) => new Promise((sigue) => setTimeout(sigue, ms));

/** La comprobación antirrobot de un formulario. Casi siempre se resuelve sola; si hace falta pulsar algo, se ve. */
function robot(donde: HTMLElement, { sitekey, idioma }: DatosExamen, plazoMs: number) {
  let id: string | undefined;
  const pon = () => {
    if (!id && sitekey) id = deCloudflare()?.render(donde, { sitekey, language: idioma, theme: 'dark', appearance: 'interaction-only' });
  };
  return {
    /** El testigo, esperando un poco si aún no está; vacío si no llega. */
    async testigo(): Promise<string> {
      for (let quedan = plazoMs; ; quedan -= 250) {
        pon();
        const t = id ? deCloudflare()?.getResponse(id) : '';
        if (t || quedan <= 0) return t ?? '';
        await espera(250);
      }
    },
    /** Cada testigo vale una vez. */
    otro: () => void (id && deCloudflare()?.reset(id)),
    pon,
  };
}

export function montaExamen(raiz: HTMLElement, datos: DatosExamen, plazoRobotMs = 15_000): void {
  const { idioma, textos: tx } = datos;
  const q = <T extends HTMLElement>(s: string, en: HTMLElement = raiz) => en.querySelector<T>(s)!;
  const pide = q<HTMLFormElement>('.ex-pide');
  const informe = q<HTMLFormElement>('.ex-informe');
  const zona = q('.ex-resultado');
  const campo = q<HTMLInputElement>('#ex-dominio');
  const otro = q<HTMLButtonElement>('.ex-otro');
  const robots = new Map([pide, informe].map((f) => [f, robot(q('.ex-robot', f), datos, plazoRobotMs)]));
  let examinado = '';

  const dice = (form: HTMLFormElement, texto: string, error = false) => {
    const estado = q('.estado-envio', form);
    estado.textContent = texto;
    estado.classList.toggle('error', error);
  };
  const pon = (selector: string, texto: string) => {
    const e = q(selector);
    e.textContent = texto;
    e.hidden = !texto;
  };
  const crea = (etiqueta: string, texto: string) => {
    const e = document.createElement(etiqueta);
    e.textContent = texto;
    return e;
  };

  /** Manda un formulario al Worker. Devuelve la respuesta buena, o el texto del error. */
  const manda = async <T>(form: HTMLFormElement, camino: string, cuerpo: object): Promise<T | string> => {
    const boton = q<HTMLButtonElement>('button[type="submit"]', form);
    const suyo = robots.get(form)!;
    boton.disabled = true;
    try {
      const turnstile = await suyo.testigo();
      const r = await fetch(camino, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...cuerpo, idioma, turnstile }),
      });
      const d = (await r.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (r.ok && d?.ok === true) return d as T;
      if (r.status === 429) return tx.errores.limite;
      return d?.error === 'dominio' || d?.error === 'datos' || d?.error === 'robot' ? tx.errores[d.error] : tx.errores.servicio;
    } catch {
      return tx.errores.servicio;
    } finally {
      suyo.otro();
      boton.disabled = false;
    }
  };

  const pinta = (r: Resultado) => {
    examinado = r.dominio;
    const titulo = q('.ex-resumen h2');
    titulo.textContent = rellena(tx.resultado, { dominio: r.dominio });
    q('.ex-nota strong').textContent = r.nota;
    q('.ex-nota').hidden = !r.nota;
    q('.ex-sin-nota').hidden = Boolean(r.nota);
    pon('.ex-recuento', rellena(tx.recuento, { bien: r.bien, mejorar: r.mejorar, sin: r.sin }));
    pon('.ex-aviso', r.aviso);
    pon('.ex-otro', r.llevaA && rellena(tx.examinaOtro, { dominio: r.llevaA }));
    otro.dataset.dominio = r.llevaA;

    const mirado = r.bien + r.mejorar > 0;
    q('.ex-arreglos').hidden = !mirado;
    informe.hidden = !mirado;
    q('.ex-arreglos h3').hidden = !r.mejorar;
    q('.ex-nada').hidden = r.mejorar > 0;
    q('.ex-arreglos ol').replaceChildren(
      ...r.arreglos.map((a) => {
        const li = document.createElement('li');
        const nombre = crea('strong', a.nombre);
        if (a.urgente) {
          const marca = crea('span', tx.urgente);
          marca.className = 'ex-urgente';
          nombre.replaceChildren(a.nombre, ' ', marca);
        }
        const como = crea('p', '');
        como.replaceChildren(crea('b', tx.como), ` ${a.hacer}`);
        li.replaceChildren(nombre, crea('p', a.visto), como);
        return li;
      }),
    );
    const mas = r.mejorar - r.arreglos.length;
    pon('.ex-mas', mas > 0 ? rellena(tx.mas, { n: mas }) : '');

    dice(informe, '');
    informe.classList.remove('enviado');
    zona.hidden = false;
    robots.get(informe)!.pon();
    titulo.focus({ preventScroll: true });
    // La cabecera fija taparía el título (jsdom no tiene scrollIntoView).
    zona.scrollIntoView?.({ block: 'start' });
  };

  pide.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (q<HTMLButtonElement>('button[type="submit"]', pide).disabled) return;
    if (!campo.value.trim()) return dice(pide, tx.errores.dominio, true);
    zona.hidden = true;
    dice(pide, tx.examinando);
    const r = await manda<Resultado>(pide, '/api/examen', { dominio: campo.value });
    if (typeof r === 'string') return dice(pide, r, true);
    dice(pide, '');
    pinta(r);
  });

  otro.addEventListener('click', () => {
    campo.value = otro.dataset.dominio ?? '';
    pide.requestSubmit();
  });

  informe.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (q<HTMLButtonElement>('button[type="submit"]', informe).disabled) return;
    informe.classList.remove('enviado');
    if (!informe.checkValidity()) {
      informe.reportValidity();
      return dice(informe, tx.errores.datos, true);
    }
    const d = Object.fromEntries(new FormData(informe).entries()) as Record<string, string>;
    const correo = (d.correo ?? '').trim();
    dice(informe, tx.informe.enviando);
    const r = await manda(informe, '/api/examen/informe', {
      dominio: examinado, correo, web: d.web, consentimiento: d.consentimiento === 'on', contactar: d.contactar === 'on',
    });
    if (typeof r === 'string') return dice(informe, r, true);
    informe.reset();
    informe.classList.add('enviado');
    dice(informe, rellena(tx.informe.hecho, { correo }));
  });

  // La comprobación antirrobot se prepara al empezar a escribir: así está lista al pulsar y nadie la carga si no la usa.
  campo.addEventListener('input', () => robots.get(pide)!.pon());
}
