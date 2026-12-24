# La agenda de demostraciones

La persona elige día y hora entre los huecos libres del calendario de Outlook de la empresa y la cita queda apuntada en él, con
la videollamada de Teams y la invitación que le manda Microsoft. Páginas: `/ca/reserva-demostracio/` y
`/es/reserva-demostracion/`.

**Encendida el 24/12/2026** por orden de gerencia. Si falta alguno de los cuatro secretos del Worker, no ofrece
horas; y nadie la enlaza si `AGENDA.activa` es `false` en `src/datos/agenda.ts`.

## Qué horas se ofrecen

- De lunes a sábado, de 15:00 a 17:00 (hora de Andorra), citas de 30 minutos. Lo dio gerencia el 23/12/2026.
- 15 minutos libres detrás de cada cita (15:00, 15:45 y 16:30), 24 horas de antelación y 30 días como mucho: propuesta, se
  cambia en `src/datos/agenda.ts`.
- Los domingos y los festivos, no. Los 14 de Andorra se calculan solos cada año (`src/lib/agenda.ts`), con el lunes de
  Carnaval como en el calendario laboral del ERP. De la parroquia, el 25 y el 26 de julio (BOPA núm. 4,
  10/01/2024); el Comú pasa el 14 de junio al domingo. Algún calendario de 2026 añade el 8 de mayo: sin confirmar en el BOPA,
  no se bloquea. El Comú los publica cada enero: revisar `FESTIVOS_PARROQUIA`.
- Ocupa cualquier cita que en Outlook no esté marcada como «Libre». Una cita marcada «Libre» deja reservar encima.

## Cómo funciona

| Dirección | Qué hace |
| --- | --- |
| `GET /api/agenda/huecos` | Los días y las horas libres. Nada más: ni asuntos, ni lugares, ni asistentes |
| `POST /api/agenda/reserva` | Comprueba datos, origen y antirrobot, vuelve a mirar el calendario, crea la cita y avisa por correo (`contacto/1`, asunto `demostracion`) |

- «Reservada» solo si Outlook confirma la cita. Si Microsoft falla, no se ofrece ninguna hora.
- Dos personas a la vez: la tabla `agenda_bloqueos` guarda dos minutos la hora que se está reservando, sin ningún dato de la
  persona. La tarea diaria borra los turnos viejos.
- El buzón necesita **licencia de Teams**. Sin ella, Outlook crea la cita sin enlace y sin dar error (visto el 24/12/2026); la
  reserva vale, y el aviso por correo dice que hay que mandar el enlace a mano.
- La invitación lleva solo textos nuestros y el nombre de la persona, que no puede contener direcciones web: así nadie usa la
  agenda para mandar publicidad en nuestro nombre.
- Límite: cinco reservas por minuto y dirección IP, el mismo contador del formulario.

## Encenderla (con el sí de gerencia)

1. **Microsoft Entra** → Registros de aplicaciones → Nuevo registro, «Agenda de la web», un solo inquilino. Apuntar el
   identificador de la aplicación y el del inquilino. **No** añadir permisos de calendario aquí: valdrían para todos los
   buzones y se sumarían al permiso limitado.
2. En «Certificados y secretos», crear un secreto. Caduca: apuntar la fecha para renovarlo.
3. En «Aplicaciones empresariales», abrir la aplicación y copiar su **identificador de objeto** (no es el del registro).
4. Dar el permiso **solo sobre un buzón**, en PowerShell de Exchange Online con la cuenta de administración
   ([guía de Microsoft](https://learn.microsoft.com/Exchange/permissions-exo/application-rbac)):

   ```powershell
   Connect-ExchangeOnline
   New-ServicePrincipal -AppId <aplicación> -ObjectId <objeto> -DisplayName "Agenda de la web"
   New-ManagementScope -Name "Agenda de la web" -RecipientRestrictionFilter "PrimarySmtpAddress -eq '<buzón>'"
   New-ManagementRoleAssignment -App <objeto> -Role "Application Calendars.ReadWrite" -CustomResourceScope "Agenda de la web"
   Test-ServicePrincipalAuthorization -Identity <objeto> -Resource <buzón>
   ```

   La última orden tiene que decir `InScope: True` con el buzón de la agenda y `False` con otro. El cambio puede tardar entre
   30 minutos y 2 horas en notarse.
   Si Exchange dice que ya hay un ámbito con los mismos valores, se usa ese en `-CustomResourceScope`. Es lo que pasó el
   24/12/2026: la agenda comparte el ámbito «Synentor correo del sistema». No borrarlo.
5. **La tabla**: `npx wrangler d1 migrations apply synentor-consentimientos --remote` (migración `0003_agenda.sql`).
6. **Cloudflare** → Worker `synentor-web` → Variables y secretos, los cuatro como secretos: `AGENDA_INQUILINO`,
   `AGENDA_CLIENTE`, `AGENDA_SECRETO` y `AGENDA_BUZON`. Nunca en el repositorio ni por un chat.
7. Comprobar `/api/agenda/huecos` y hacer una reserva de prueba con un correo propio.
8. Poner `AGENDA.activa` a `true`: los botones «Pide una demostración» en catalán y castellano llevan a la agenda, la página
   entra en el mapa del sitio y en los buscadores, y la política de privacidad la explica. Después, `npm run revision-legal`.

Para apagarla: `AGENDA.activa` a `false` y quitar `AGENDA_SECRETO`.
