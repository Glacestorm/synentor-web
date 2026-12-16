// Lleva a tarifa.ts los precios que gerencia ha cambiado en Productos del ERP (artículos SYN-*). Un solo precio
// (Carlos, 16/12/2026): Productos de la 3050 manda; la web se publica solo cuando gerencia lo confirma en el ERP.
//
// Uso: npm run precios-desde-erp -- '<json>'   con  [{"codigo":"SYN-BASE","precio":159}, …]
// Escribe tarifa.ts (solo cambia la cifra, con su formato) y `docs/articulos-erp/cambio-desde-erp.json` con lo hecho.
// Lo lanza el flujo «Precios desde el ERP» (.github/workflows/precios-desde-erp.yml), que después regenera los CSV,
// construye y prueba. Sale con 1 si algún código no se puede llevar a la tarifa (no toca nada).
import { readFileSync, writeFileSync } from 'node:fs';
import ts from 'typescript';
import { cifrasDeArticulos, editaCifras, type CambioErp } from '../src/lib/precios/desdeErp';

const RUTA_TARIFA = 'src/lib/precios/tarifa.ts';
const RUTA_INFORME = 'docs/articulos-erp/cambio-desde-erp.json';

const cambios = JSON.parse(process.argv[2] ?? '[]') as CambioErp[];
const mapa = cifrasDeArticulos();
const fuente = readFileSync(RUTA_TARIFA, 'utf8');
const r = editaCifras(fuente, cambios, mapa, ts);
if (r.errores.length > 0) {
  console.error(r.errores.join('\n'));
  writeFileSync(RUTA_INFORME, `${JSON.stringify({ ok: false, errores: r.errores }, null, 2)}\n`);
  process.exit(1);
}
writeFileSync(RUTA_TARIFA, r.texto);
writeFileSync(RUTA_INFORME, `${JSON.stringify({ ok: true, hechos: r.hechos }, null, 2)}\n`);
console.log(r.hechos.map((h) => `${h.codigo}: ${h.ruta} ${h.antes} → ${h.despues}`).join('\n'));
