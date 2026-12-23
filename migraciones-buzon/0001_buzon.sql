-- El buzón cifrado del KYC a distancia (docs/BUZON-KYC.md). Base D1 APARTE de la de consentimientos.
-- Aquí no hay nada legible de ningún cliente: las preguntas en blanco, el nombre de la empresa que pregunta, huellas y trozos
-- cifrados con una llave que solo tiene la instalación de Synentor de esa empresa.
CREATE TABLE IF NOT EXISTS enlaces (
  id TEXT PRIMARY KEY,                -- sha256 del testigo del enlace; el testigo no se guarda
  instalacion TEXT NOT NULL,
  codigo TEXT NOT NULL,               -- sha256 de «testigo:código»
  intentos INTEGER NOT NULL CHECK (intentos BETWEEN 3 AND 10),
  fallos INTEGER NOT NULL DEFAULT 0,
  estado TEXT NOT NULL DEFAULT 'abierto' CHECK (estado IN ('abierto', 'enviado', 'bloqueado')),
  caduca_el TEXT NOT NULL,
  idioma TEXT NOT NULL CHECK (idioma IN ('ca', 'es')),
  empresa TEXT NOT NULL,
  formulario TEXT NOT NULL,
  llave_publica TEXT NOT NULL,
  abierto INTEGER NOT NULL DEFAULT 0,
  efimera TEXT,
  trozos INTEGER NOT NULL DEFAULT 0,
  CHECK ((estado = 'enviado') = (efimera IS NOT NULL))
);
CREATE INDEX IF NOT EXISTS enlaces_caduca ON enlaces (caduca_el);
CREATE TABLE IF NOT EXISTS trozos (
  enlace TEXT NOT NULL REFERENCES enlaces (id) ON DELETE CASCADE,
  n INTEGER NOT NULL,
  datos BLOB NOT NULL,
  PRIMARY KEY (enlace, n)
);
