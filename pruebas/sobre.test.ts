// El sobre cifrado (src/lib/buzon/sobre.ts) es el mismo fichero que supabase/functions/_shared/sobre.ts del ERP. Sus pruebas
// completas están allí; aquí, que no haya cambiado y que la muestra común se abra. Llaves de mentira.
/// <reference types="node" />
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import { abre, deTexto, marcaDeLlave } from '../src/lib/buzon/sobre';
import muestra from './sobre-muestra.json';

it('es el fichero del ERP: un cambio va en los dos sitios, con la muestra nueva', () => {
  const texto = readFileSync(fileURLToPath(new URL('../src/lib/buzon/sobre.ts', import.meta.url)), 'utf8');
  expect(createHash('sha256').update(texto).digest('hex')).toBe(muestra.fichero_sha256);
});

it('la muestra común se abre', async () => {
  const c = await abre(muestra.llaves, muestra.enlace, { efimera: muestra.efimera, trozos: muestra.trozos.map(deTexto) });
  expect(c.respuestas).toEqual({ f1: { nombre: 'Persona Inventada' } });
  expect(await marcaDeLlave(muestra.llaves.publica)).toBe(muestra.marca);
});
