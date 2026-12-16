# Pago con tarjeta en synentor.com

Preparado el 16/12/2026 para el TPV virtual de **Creand**, que funciona con **Redsys**. Decisiones de gerencia del mismo día:
las dos entradas («Los dos») y, fuera de Andorra, solo empresas con número de IVA y sin impuesto.

## Estado: apagado

El pago está apagado mientras no estén estos tres **secretos de Cloudflare** (nunca en el repositorio, que es público, ni
en ningún chat):

| Secreto | Qué es |
| --- | --- |
| `REDSYS_COMERCIO` | Número de comercio (FUC), 9 cifras, que da el banco |
| `REDSYS_TERMINAL` | Número de terminal (normalmente 1) |
| `REDSYS_CLAVE` | Clave de firma SHA-256 del comercio (base64, 24 bytes) |

Y una variable: `REDSYS_ENTORNO = produccion`. Sin ella, se usa el **entorno de pruebas** del banco
(`sis-t.redsys.es:25443`), que es por donde hay que empezar con las claves de pruebas que da Creand.

Se ponen con `wrangler secret put REDSYS_COMERCIO` (y las demás) o en el panel de Cloudflare, en el Worker `synentor-web`
→ Ajustes → Variables y secretos. Mientras falte cualquiera de los tres, `/api/pago/estado` dice `{activo: false}` y la
web no enseña ningún botón de pago.

## Qué ve el cliente

1. **En la calculadora de Precios**: «Paga con tarjeta: importe», debajo del presupuesto. Se paga la **cuota**: la anual
   (12 meses) o la del primer mes si elige pago mensual. En Andorra, con el IGI; fuera de Andorra, sin impuesto y solo
   empresas con número de IVA intracomunitario (inversión del sujeto pasivo, **a confirmar por el gestor**). La
   implantación («desde») no se paga ahí: va con el presupuesto. Lo que pide propuesta o una adaptación (hoy, por
   ejemplo, la Suite fuera de Andorra) tampoco: la web lo dice.
   Pide razón social, NRT o número de IVA, correo para la factura, cómo quiere pagar las cuotas siguientes (con la misma
   tarjeta, domiciliación SEPA o transferencia) y que acepte las condiciones.
2. **«Paga un encargo»** (sección `#pago` de Precios): la referencia y el importe del presupuesto que le hemos enviado,
   impuestos incluidos. Entre 1 € y 100.000 €.

En los dos casos, el cliente escribe la tarjeta en la **página segura del banco** (Redsys). Synentor no ve la tarjeta.
Al volver, la página dice si el banco ha aceptado el pago o no (`?pago=ok` o `?pago=ko`).

## Cómo funciona por dentro

- `src/lib/precios/pagable.ts`: qué se puede pagar y cuánto. La usan la página (para enseñarlo) y el Worker.
- `worker/pago.ts`:
  - `GET /api/pago/estado` → `{activo}`.
  - `POST /api/pago/tarifa` → recibe la **selección** (no un importe), la valida, **recalcula el importe** y firma la
    operación. Con cuotas «tarjeta», pide a Redsys la referencia para los cargos siguientes (pago recurrente COF:
    `DS_MERCHANT_IDENTIFIER=REQUIRED`, `COF_INI=S`, `COF_TYPE=R`). **Hay que pedir a Creand que lo active** («pago por
    referencia»); los cargos siguientes los hace el ERP (suscripciones VE8 y cobro con tarjeta VE10).
  - `POST /api/pago/encargo` → referencia e importe.
  - `POST /api/pago/aviso` → la notificación del banco (`DS_MERCHANT_MERCHANTURL`). Se comprueba la firma; solo un pago
    autorizado manda un correo a la empresa con la cabecera `X-Synentor-Pago: pago/1` y un bloque fijo al principio
    (`--- pago ---` … `--- fin ---`: tipo, pedido, importe, autorización, referencia de cuotas, cuotas, encargo, empresa,
    NIF, correo, país y selección), cada valor en una línea. Si el correo no sale, contesta 502 para que Redsys lo repita.
- `worker/redsys.ts`: la firma de Redsys (3DES del pedido + HMAC-SHA256), **copia literal** de
  `supabase/functions/_shared/redsys.ts` del ERP. El vector de prueba (`pruebas/redsys.test.ts`) es el mismo en los dos.
- Las rutas que firman exigen el origen de la web y tienen límite por IP; el aviso no (lo manda el servidor del banco).
- La política de contenido deja enviar el formulario a Redsys (`form-action`, `worker/csp.ts` y `public/_headers`).

## Lo que falta para encenderlo

1. Que Creand dé el número de comercio, el terminal y la clave de **pruebas**, y ponerlos como secretos.
2. Una compra de prueba con las tarjetas de prueba de Redsys y comprobar que llega el correo `pago/1`.
3. Pedir a Creand el pago por referencia (COF) si se quieren cargos automáticos de las cuotas con tarjeta.
4. Que el gestor confirme la mención de inversión del sujeto pasivo para empresas de fuera de Andorra.
5. Las claves de **producción** y `REDSYS_ENTORNO = produccion`.
