# El examen público de webs

La persona escribe su dominio y ve la nota y los tres primeros arreglos. Si lo pide, el informe entero le llega por correo.
Página en los siete idiomas (`/ca/examina-el-teu-web/`, `/es/examina-tu-web/`…), enlazada desde Servicios, en Ciberseguridad, y
desde el pie. Encargo de gerencia del 28/12/2026 (VL6, opción C).

## Qué mira

Catorce puntos, los mismos de «Desde fuera» de Synentor Escudo en el ERP (`escudo_exterior.py`, propuesta 411): claves secretas a la vista,
conexión cifrada, certificado, cookies, contenido sin cifrar, DMARC, SPF, DKIM, HSTS, CSP, marcos, tipos, referente y versiones.

Hace lo mismo que una visita: abre la portada, los programas que carga de su dominio (ocho como mucho) y las fichas públicas del
DNS. No prueba contraseñas, puertos, formularios ni direcciones que la página no enseña: eso pide el permiso escrito del dueño.

La nota va de 0 a 10. Los pesos y el tope con un fallo urgente están en `src/lib/examen/nota.ts`. Lo que no se ha podido mirar sale
como tal, no suma ni resta, y con menos del 60 % del peso mirado no hay nota.

### Lo que no se ve desde Cloudflare

- **Cuándo caduca el certificado, quién lo emite ni qué le pasa.** Un Worker solo sabe si Cloudflare lo da por bueno. La página lo dice.
- **Si la web examinada pasa por Cloudflare, ni eso**: sale «no se comprueba».
- Si el dominio a secas no existe o no abre cifrado, se mira «www.».
- El DKIM se busca con 24 nombres habituales: si no aparece, sale «no se ha encontrado», no «falta».

## Cómo funciona

| Dirección | Qué hace |
| --- | --- |
| `POST /api/examen` | Examina y contesta la nota, el recuento y tres arreglos |
| `POST /api/examen/informe` | Repite el examen y manda el informe con Resend. «Enviado» solo si Resend lo confirma |

| Pieza | Qué lleva |
| --- | --- |
| `src/lib/examen/` | Las reglas de cada punto, el dominio, la nota y los textos |
| `worker/examina.ts` | La red: DNS por https, saltos, topes |
| `worker/examen.ts` | Quién puede llamar, qué se contesta y el correo |
| `src/components/examen/`, `src/scripts/examen.ts` | La página |
| `src/i18n/examen/` | Los textos |

- **Solo direcciones públicas**: se rechazan las IP, los nombres internos y los puertos que no sean 80 o 443. En cada salto se
  comprueban todas las direcciones del nombre antes de ir. Además, `global_fetch_strictly_public` obliga a salir por internet; también
  hace falta para poder examinar synentor.com.
- **Límite**: cinco por minuto y visitante (el contador del formulario), más la comprobación antirrobot. Para los informes, también
  cinco por minuto y buzón de destino.
- **Topes**: 46 peticiones hacia fuera como mucho (el plan gratuito de Workers admite 50), 20 segundos y 1 MB leído.

Medido en local el 28/12/2026, con el DNS público de verdad: synentor.com, boe.es, aepd.es, apda.ad, incibe.es e ine.es, entre 1 y 4
segundos, y el SPF y el DMARC coinciden con lo que publica cada una.

## Qué se guarda

- La web, nada: ni el dominio, ni el resultado, ni el correo. El dominio va en el cuerpo de la petición, nunca en la dirección, y no se
  escribe en los registros. Las trazas de Workers están apagadas en `wrangler.jsonc` porque guardarían los dominios examinados:
  **no encenderlas**.
- El recuento propio suma `examen` y `examen-informe`, sin decir de qué dominio.
- Resend conserva 30 días los correos enviados ([su página](https://resend.com/security/gdpr), 28/12/2026). Lo dicen la página, el correo y la
  política de privacidad.
- Si la persona marca que le escribamos, llega al buzón de la empresa un aviso `contacto/1` con su correo, el dominio y la nota
  (`docs/CORREO-DEL-FORMULARIO.md`).

## A tener en cuenta

- **Resend**: los informes salen del mismo cupo que el formulario y los avisos de la agenda. El plan gratuito son
  [100 correos al día y 3.000 al mes](https://resend.com/docs/knowledge-base/account-quotas-and-limits). Agotado el cupo, tampoco sale el formulario.
- **Tiempo de proceso**: el plan gratuito de Workers da 10 ms por petición. En local, 1 MB de portada y programas gasta unos 10 ms, así
  que una web muy pesada puede quedarse sin respuesta (la página dice «ahora no se ha podido hacer»). Si pasa a menudo, en Cloudflare →
  Workers → `synentor-web` → Métricas saldrá «Exceeded CPU»: bajar `LECTURA_MAX` o pasar al plan de pago.
- Las vistas previas de Cloudflare no sirven para probar el examen: el origen y la comprobación antirrobot solo admiten synentor.com.

## Después de desplegarlo

1. `https://synentor.com/api/facturacion/precios` tiene que seguir contestando con la cabecera `x-synentor-tarifa: programa` (es la
   otra petición que cambia con `global_fetch_strictly_public`).
2. Examinar synentor.com y una web que no pase por Cloudflare, como www.boe.es, y comparar con lo que se sabe de ellas.
3. Pedir un informe a un buzón propio, con la casilla de que le escribamos marcada, y ver que llegan los dos correos.
