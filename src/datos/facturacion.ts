// Synentor Facturación, el programa de facturación de Synentor (gerencia, 19-20/12/2026). Lo que la web necesita saber
// de él: dónde se entra y las capturas de su demostración (datos inventados de una empresa ficticia, nunca de clientes).
export const FACTURACION = {
  /** Donde entran los clientes (Cloudflare Tunnel al servidor de Synentor). La demostración NO está publicada. */
  url: 'https://facturacio.synentor.com',
  /** Para enseñarla en el texto. */
  dominio: 'facturacio.synentor.com',
  /** El plan que la tarifa destaca (gerencia, 20/12/2026). */
  planRecomendado: 'empresa',
  /** En public/facturacion/, en el orden de `facturacion.capturas.lista` de los textos. */
  capturas: [
    { src: '/facturacion/inicio.webp', ancho: 1200, alto: 708 },
    { src: '/facturacion/facturas.webp', ancho: 1200, alto: 771 },
    { src: '/facturacion/comparacion.webp', ancho: 1200, alto: 750 },
    { src: '/facturacion/recuperar.webp', ancho: 1200, alto: 750 },
    { src: '/facturacion/campanas.webp', ancho: 1200, alto: 792 },
    { src: '/facturacion/igi.webp', ancho: 1200, alto: 794 },
    { src: '/facturacion/asistente.webp', ancho: 1200, alto: 771 },
    { src: '/facturacion/remesa.webp', ancho: 1200, alto: 794 },
  ],
} as const;
