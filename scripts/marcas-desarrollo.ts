// Escribe docs/marcas-en-desarrollo.json desde src/lib/marcasDesarrollo.ts: es lo que lee el vigilante del NAS (por la
// API de GitHub) para saber qué capacidad del ERP espera cada marca. La prueba marcas-desarrollo.test.ts exige que esté al día.
import { writeFileSync } from 'node:fs';
import { marcasParaRobot } from '../src/lib/marcasDesarrollo';

writeFileSync('docs/marcas-en-desarrollo.json', JSON.stringify({ formato: 'marcas/1', marcas: marcasParaRobot() }, null, 2) + '\n');
console.log('docs/marcas-en-desarrollo.json al día');
