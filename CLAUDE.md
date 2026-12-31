# CLAUDE.md — web pública de Synentor

Contexto para Claude Code. Léelo antes de cualquier tarea.

## Idioma

- **Todo lo que lee el usuario va en castellano**: respuestas, avisos, resúmenes, notas de los cambios guardados, texto de
  las propuestas de cambios y la documentación de este repositorio. Los nombres de ficheros, órdenes y código se dejan como
  están.
- Los textos de la web van en el idioma de cada página (ca, es, en, fr, pt, it, de).

## Qué es

La web pública de Synentor (synentor.com): consultoría de IA y de ventas con software propio (Synentor Suite ERP-CRM y
MUV). Astro genera páginas estáticas en `dist/`; un Worker de Cloudflare (`worker/index.ts`) atiende solo `/` (idioma de
entrada) y `/api/*` (formulario); lo demás lo sirve el almacén de ficheros estáticos de Workers (`wrangler.jsonc`).

- Diseño aprobado por gerencia: `docs/superpowers/specs/2026-11-14-web-synentor-design.md`.
- Plan de trabajo: `docs/superpowers/plans/2026-11-14-web-synentor.md`.
- Estudio de precios de mercado: `docs/estudio-precios-mercado-20261114.md`.

## Reglas que no se negocian

- **Honestidad**: ningún texto anuncia algo que el producto no hace hoy (lista de lo que NO se anuncia en el §6 del diseño).
  Nada de «único», «el mejor», «100 % local», testimonios, cifras ni logotipos de clientes inventados, ni capturas falsas.
  Lo casi listo se dice «en desarrollo inminente y adaptación a medida del cliente», solo donde el §7.0 lo dice.
- **Datos de contacto**: solo los de la empresa (`src/datos/empresa.ts`). Ningún nombre ni dato de una persona en el
  repositorio.
- **El repositorio es público**: ningún secreto. `TURNSTILE_SECRET` y `RESEND_API_KEY` son secretos de Cloudflare
  (`wrangler secret put`); en el código solo la clave pública del widget.
- **Precios**: un único origen, `src/lib/precios/tarifa.ts`. Ninguna cifra de precio escrita a mano en una página o en un
  texto. Un cambio de tarifa es una decisión de gerencia.
  Excepción: los precios de **Synentor Facturación** los manda el Panel del programa (gerencia, 20/12/2026). La página
  se construye con `TARIFA.facturacion` y el navegador los repinta con `/api/facturacion/precios`
  (`worker/tarifaFacturacion.ts`: caché de 5 min → tarifa pública del programa → última buena en D1 → la construcción).
  Si se cambian en el Panel, conviene poner los mismos en `tarifa.ts` para la próxima construcción.
- **Formulario**: «enviado» solo si el proveedor del correo lo confirma. Nunca un éxito falso. El mensaje no se guarda.
  El correo lleva una marca fija para la máquina que lo lea (formato `contacto/1`: la cabecera `X-Synentor-Formulario` y un
  bloque de seis claves al principio del cuerpo; `docs/CORREO-DEL-FORMULARIO.md`). Si el bloque cambia de forma, cambia la
  versión; y cada valor del bloque ocupa una sola línea, escriba lo que escriba la persona.
- **Marca**: colores y tipografía solo en `src/estilos/marca.css`. Del kit de marca solo entran los ficheros de
  `public/marca/` (logotipos, símbolo, iconos, portada y colores): nada de firmas ni papelería, que llevan datos de una
  persona. Los logotipos son raster: como mucho 325 px de ancho en pantalla.

- **Pago con tarjeta** (TPV virtual de Creand, que es Redsys; `worker/pago.ts`, `docs/PAGO-CON-TARJETA.md`): apagado
  mientras no estén los secretos `REDSYS_COMERCIO`, `REDSYS_TERMINAL` y `REDSYS_CLAVE`. **El importe de la tarifa lo
  calcula el Worker** (`src/lib/precios/pagable.ts`, la misma cuenta que enseña la página): nunca se firma un importe que
  mande el navegador. Solo la cuota; la implantación y lo que pide propuesta, no. Fuera de Andorra, solo empresas con
  número de IVA y sin impuesto. `worker/redsys.ts` es una copia literal de la pieza del ERP: un cambio va en los dos. El
  aviso del banco llega por correo con la marca `pago/1` (cabecera `X-Synentor-Pago`).
- **Política de contenido (CSP)**: en modo informe; su origen único es `worker/csp.ts` (y la misma línea en
  `public/_headers`). **Ningún script en línea** (`is:inline` que ejecute código, `define:vars`, `onclick=`): los datos van
  en un bloque `<script type="application/json">` y el código en `src/scripts/`. Una herramienta de fuera nueva lleva su
  origen en `worker/csp.ts`. Los `/api/*` que escriben exigen el origen de la web y tienen límite por IP
  (`docs/SEGURIDAD-CSP.md`).
- **Agenda de demostraciones** (`worker/agenda.ts`, `src/lib/agenda.ts`; `docs/AGENDA-DEMOSTRACIONES.md`): **encendida**
  por gerencia el 24/12/2026 (`AGENDA.activa`); sin los secretos `AGENDA_*` no ofrece horas. Del calendario de Outlook
  solo se lee el principio, el fin y si está libre; nunca sale nada de una cita. «Reservada» solo si Outlook lo confirma, y en la
  invitación no va ningún texto escrito por la persona salvo su nombre. El permiso de Microsoft, solo sobre un buzón.
- **Examen público de webs** (`worker/examen.ts`, `worker/examina.ts`, `src/lib/examen/`; `docs/EXAMEN-WEB.md`): solo lo que ve
  cualquier visita, y nunca una dirección interna. El dominio examinado no se guarda ni se escribe en los registros, y las trazas de
  Workers se quedan apagadas. Lo que no se ha podido mirar se dice; nunca sale como bueno.
- **Buzón del KYC a distancia** (`worker/buzon.ts`, `src/lib/buzon/`, `/ca/kyc/` y `/es/kyc/`; `docs/BUZON-KYC.md`):
  **apagado** mientras no estén la base `BUZON` y el secreto `BUZON_INSTALACIONES`, y encenderlo pide el sí de gerencia. Solo
  guarda sobres cifrados: la llave está en el ERP del cliente. El testigo y el código van siempre en el cuerpo, nunca en una
  dirección ni en una cabecera. `src/lib/buzon/sobre.ts` y su prueba con muestra son copia literal de los del ERP: un cambio
  va en los dos. Su página no lleva nada de fuera, ni estadísticas, ni enlaces que lleguen a ella.

## Órdenes

- Instalar: `npm ci` (el `.npmrc` lleva `legacy-peer-deps=true`: npm 10 se rompe resolviendo las dependencias de vitest 4
  con «Cannot read properties of null (reading 'edgesOut')»).
- Construir: `npm run build`. Pruebas: `npm test`, **después de construir** (`pruebas/paginas.test.ts` lee `dist/`; la CI
  construye antes de probar). Probar el Worker en local: `npm run preview`.
- Versiones fijadas exactas en `package.json`; Node 22.
