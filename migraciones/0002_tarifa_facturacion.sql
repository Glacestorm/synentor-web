-- Última tarifa buena de Synentor Facturación (20/12/2026): la que el Worker leyó bien por última vez del programa
-- (https://facturacio.synentor.com/api/tarifa-publica), ya validada, para enseñarla si el programa no responde. Una sola
-- fila. Solo precios públicos: nada de empresas ni de personas.
CREATE TABLE IF NOT EXISTS tarifa_facturacion (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  json TEXT NOT NULL,
  leida TEXT NOT NULL
);
