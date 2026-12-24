// La agenda de demostraciones (docs/AGENDA-DEMOSTRACIONES.md). Horario y duración dados por gerencia el 23/12/2026: todos los
// días de 15 a 17 h, menos domingos y festivos, media hora. El descanso, la antelación y el plazo son una propuesta.
export const AGENDA = {
  /** false = la página existe, pero nadie la enlaza ni sale en los buscadores, y los botones siguen llevando a Contacto. */
  activa: false as boolean,
  zona: 'Europe/Andorra',
  abre: '15:00',
  cierra: '17:00',
  duracionMin: 30,
  descansoMin: 15,
  antelacionHoras: 24,
  plazoDias: 30,
} as const;

/** Las fiestas de la parroquia donde está la empresa (Escaldes-Engordany), «mes-día»: Sant Jaume y Santa Anna (BOPA núm. 4,
 *  10/01/2024). La tercera, el 14 de junio, el Comú la pasa al domingo, que ya no se ofrece. */
export const FESTIVOS_PARROQUIA: readonly string[] = ['07-25', '07-26'];
