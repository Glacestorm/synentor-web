// La portada que amanece: pone la luz y el mensaje de la hora de Andorra y deja mover el reloj. Solo descarga el dibujo de la
// hora que se ve (y el siguiente cuando empieza a asomar). La cuenta está en src/lib/amanece.ts.
import { escena, minutoAndorra, reloj, TRAMOS } from '../lib/amanece';
import type { TextosAmanece } from '../i18n/amanece';

const DURACION_DIA = 20000;

export function montaAmanece(doc: Document, win: Window & typeof globalThis = window): void {
  const raiz = doc.querySelector<HTMLElement>('[data-amanece]');
  const datos = doc.getElementById('datos-amanece')?.textContent;
  if (!raiz || !datos) return;
  const tx = JSON.parse(datos) as TextosAmanece;
  const uno = <E extends HTMLElement>(s: string) => raiz.querySelector<E>(s)!;
  const cielos = [...raiz.querySelectorAll<HTMLElement>('.am-cielo')];
  const tierras = [...raiz.querySelectorAll<HTMLImageElement>('.am-tierra')];
  const anillo = [uno('.am-anillo'), uno('.am-halo')];
  const estrellas = uno('.am-estrellas');
  const lineas = raiz.querySelectorAll<HTMLElement>('.am-mensaje span');
  const detalle = uno('.am-detalle');
  const cifra = uno('.am-cifra');
  const donde = uno('.am-donde');
  const barra = uno<HTMLInputElement>('.am-barra');
  const ver = uno<HTMLButtonElement>('.am-ver');
  const volver = uno<HTMLButtonElement>('.am-volver');
  const movil = win.matchMedia('(max-width: 760px)');

  let minuto = minutoAndorra(new Date());
  let vivo = true;
  let visto = -1;
  let animacion = 0;

  const carga = (i: number) => {
    const src = `/imagenes/valle/${movil.matches ? 'm' : 'd'}${TRAMOS[i]!.fichero}.webp`;
    const img = tierras[i]!;
    if (img.getAttribute('src') !== src) img.src = src;
  };
  const pinta = () => {
    const e = escena(minuto, movil.matches);
    carga(e.tramo);
    if (e.mezcla > 0) carga(e.siguiente);
    TRAMOS.forEach((_, i) => {
      for (const capa of [cielos[i]!, tierras[i]!]) {
        capa.style.opacity = String(i === e.tramo ? 1 : i === e.siguiente ? e.mezcla : 0);
        capa.classList.toggle('am-encima', i === e.siguiente);
      }
    });
    for (const a of anillo) {
      a.style.setProperty('--am-x', String(e.anillo[0]));
      a.style.setProperty('--am-y', String(e.anillo[1]));
    }
    anillo[1]!.style.opacity = String(e.halo);
    estrellas.style.opacity = String(e.estrellas);
    if (e.tramo !== visto) {
      visto = e.tramo;
      const m = tx.mensajes[e.tramo]!;
      lineas.forEach((l, i) => (l.textContent = m.t[i]!));
      detalle.textContent = m.d;
    }
    cifra.textContent = reloj(minuto);
    donde.textContent = vivo ? tx.ahora : tx.enAndorra;
    barra.value = String(Math.floor(minuto));
    barra.setAttribute('aria-valuetext', `${cifra.textContent}, ${lineas[0]!.textContent} ${lineas[1]!.textContent}`);
    volver.hidden = vivo;
  };
  const para = () => {
    win.cancelAnimationFrame(animacion);
    animacion = 0;
    ver.textContent = tx.verDia;
  };
  const alPresente = () => {
    para();
    vivo = true;
    minuto = minutoAndorra(new Date());
    pinta();
  };

  barra.addEventListener('input', () => {
    para();
    vivo = false;
    minuto = Number(barra.value);
    pinta();
  });
  volver.addEventListener('click', () => {
    alPresente();
    barra.focus();
  });
  ver.addEventListener('click', () => {
    if (animacion) return para();
    vivo = false;
    TRAMOS.forEach((_, i) => carga(i));
    ver.textContent = tx.parar;
    const desde = minuto;
    let inicio: number | undefined;
    const paso = (t: number) => {
      inicio ??= t;
      const avance = (t - inicio) / DURACION_DIA;
      if (avance >= 1) return alPresente();
      minuto = (desde + avance * 1440) % 1440;
      pinta();
      animacion = win.requestAnimationFrame(paso);
    };
    animacion = win.requestAnimationFrame(paso);
  });
  movil.addEventListener('change', pinta);
  win.setInterval(() => vivo && alPresente(), 20000);
  // Quien pide menos movimiento mueve el reloj a mano, sin la película.
  ver.hidden = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
  pinta();
  raiz.classList.add('am-lista');
}
