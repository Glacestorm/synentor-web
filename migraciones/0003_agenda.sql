-- Agenda de demostraciones (23/12/2026): una fila por hora que se está reservando en este momento, para que dos personas no
-- se queden la misma. Sin ningún dato de la persona: la cita vive en el calendario de la empresa. El Worker borra las viejas.
CREATE TABLE IF NOT EXISTS agenda_bloqueos (
  inicio TEXT PRIMARY KEY,
  creado TEXT NOT NULL
);
