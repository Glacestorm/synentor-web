// Las tarjetas marcadas con `data-revela` entran con un fundido suave al aparecer en pantalla. Sin JavaScript, o con
// «reducir movimiento» en el sistema, se ven desde el principio: la clase que las esconde solo la pone este código y
// solo a las que aún no están a la vista.
export function revelaAlDesplazar(doc: Document, win: Window & typeof globalThis = window): number {
  if (win.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in win)) return 0;
  const alto = win.innerHeight;
  const pendientes = [...doc.querySelectorAll<HTMLElement>('[data-revela]')].filter((el) => el.getBoundingClientRect().top > alto);
  if (pendientes.length === 0) return 0;
  const vigia = new win.IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('revelada');
        vigia.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  for (const el of pendientes) {
    el.classList.add('por-revelar');
    vigia.observe(el);
  }
  return pendientes.length;
}
