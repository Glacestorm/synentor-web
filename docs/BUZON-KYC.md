# El buzón cifrado del KYC a distancia

Una empresa que usa el ERP de Synentor puede pedir a un cliente **ya admitido e identificado en persona** que ponga al día
sus datos desde su casa. El servidor de esa empresa no está abierto a internet, así que las respuestas pasan por aquí,
**cifradas**: el buzón las guarda sin poder leerlas hasta que el ERP las recoge.

**Estado: apagado.** Sin la base `BUZON` y el secreto `BUZON_INSTALACIONES`, todo `/api/kyc/*` contesta 503 y la página dice
que el servicio no está disponible. Encenderlo con datos reales pide el sí de gerencia y las respuestas del abogado.

## Cómo va

1. El ERP crea un par de llaves para ese enlace. La privada no sale de él. Manda al buzón la pública, el cuestionario, el
   nombre de la empresa, la caducidad y la **huella** del código.
2. La empresa manda al cliente la dirección por un camino y el código por otro. La dirección lleva el testigo y la marca de
   la llave detrás de `#`: esa parte no la manda el navegador al servidor.
3. El cliente escribe el código. La página comprueba que la llave del buzón es la del enlace, pinta el cuestionario y cifra
   las respuestas y los documentos en el navegador.
4. El ERP recoge el sobre, lo abre, y lo borra del buzón. Una persona revisa las respuestas antes de que entren en el dosier.

## Qué ve y qué no ve Synentor

| Está en el buzón | Se puede leer aquí |
| --- | --- |
| Respuestas y documentos | No: cifrados con la llave de ese enlace |
| Nombre de la empresa que pregunta, idioma, caducidad y cuestionario vacío | Sí |
| Testigo y código | Solo su huella SHA-256 |
| Tamaño aproximado y hora del envío | Sí |

Límite que hay que conocer: el código de la página lo sirve esta web. Quien pudiera cambiar la web podría cambiar la página
para que mandase las respuestas sin cifrar. Por eso la política de contenido de la página es obligatoria, no carga nada de
fuera y un cambio en ella se revisa como un cambio de seguridad.

## El sobre (`sobre/1`)

P-256 con llave efímera, HKDF-SHA256 y AES-256-GCM, en trozos de 1.000.000 de bytes; como mucho 20 MB y 10 ficheros (PDF, JPG
o PNG). `src/lib/buzon/sobre.ts` es una copia literal de `supabase/functions/_shared/sobre.ts` del ERP; la muestra de
`pruebas/sobre-muestra.json`, cifrada una vez y con la huella del fichero, falla si una de las dos copias cambia sola.

## Las direcciones

Instalación, con `Authorization: Bearer <instalación>.<clave>`:

| Orden | Qué hace |
| --- | --- |
| `PUT /api/kyc/instalacion/enlaces/<id>` | Crea el enlace (`id` = huella del testigo) |
| `GET …/<id>` | Estado: `abierto`, `enviado`, `bloqueado` o `caducado` |
| `GET …/<id>/trozos/<n>` | Un trozo del sobre |
| `DELETE …/<id>` | Borra el enlace y el sobre |

Cliente, solo desde synentor.com y con el testigo y el código **en el cuerpo**:

| Orden | Qué hace |
| --- | --- |
| `POST /api/kyc/abre` | Da el cuestionario si el código vale |
| `POST /api/kyc/trozo/<n>` | Sube un trozo cifrado (el mismo número lo sustituye) |
| `POST /api/kyc/cierra` | Lo da por enviado si están todos los trozos |

Un código equivocado gasta un intento; al último (entre 3 y 10, lo elige la empresa) el enlace queda bloqueado. Por qué no
vale un enlace no se dice nunca. Límite por IP: 5 aperturas y 60 peticiones por minuto.

## Cuánto dura

- El ERP borra el sobre al recogerlo. Lo que caduca se borra cada día (03:17 UTC). Un sobre enviado que nadie recoge espera 15
  días más y se borra.
- La recuperación a un momento anterior de D1 puede conservar copias durante hasta 30 días, según el plan de Cloudflare. Son
  copias cifradas; el ERP destruye la llave privada al terminar.

## Encenderlo (solo con el sí de gerencia)

1. Crear en Cloudflare una base D1 **nueva**, con la jurisdicción de la Unión Europea, y aplicar `migraciones-buzon/`. No se
   usa la de consentimientos.
2. Añadirla en `wrangler.jsonc` con el nombre `BUZON` y `migrations_dir: migraciones-buzon`, solo en el nivel principal: las
   vistas previas nunca la llevan.
3. Crear una clave por instalación y poner el secreto `BUZON_INSTALACIONES`: un JSON `{"<instalación>": "<sha256 de la clave>"}`.
   La clave, sin huella, va solo en el ERP de esa instalación (`KYC_BUZON_CLAVE`, junto a `KYC_BUZON_URL`).
4. Poner al día la página de privacidad con este tratamiento, con el texto que dé el abogado. **Hoy no lo menciona.**
5. Primera prueba, con datos inventados, de punta a punta.

Apagarlo: quitar el secreto. Los enlaces dejan de abrirse en el acto.
