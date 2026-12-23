// Una base D1 de mentira con el SQLite de Node: ejecuta el SQL de verdad (el de las migraciones y el del Worker). Como D1,
// comprueba las claves ajenas, da los BLOB como listas de números y un batch es una transacción.
/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';

export function baseD1(migracion: string) {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys = ON');
  db.exec(readFileSync(fileURLToPath(new URL(`../${migracion}`, import.meta.url)), 'utf8'));
  const valor = (v: unknown) => (v instanceof ArrayBuffer ? new Uint8Array(v) : v) as SQLInputValue;
  const salida = (f: Record<string, unknown> | undefined) =>
    f ? Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v instanceof Uint8Array ? [...v] : v])) : null;
  const prepara = (sql: string, args: SQLInputValue[] = []) => ({
    bind: (...a: unknown[]) => prepara(sql, a.map(valor)),
    first: async () => salida(db.prepare(sql).get(...args) as Record<string, unknown> | undefined),
    run: async () => ({ success: true, meta: { changes: Number(db.prepare(sql).run(...args).changes) } }),
  });
  const base = {
    prepare: (sql: string) => prepara(sql),
    batch: async (ordenes: { run: () => Promise<unknown> }[]) => {
      db.exec('BEGIN');
      try {
        const r = [];
        for (const o of ordenes) r.push(await o.run());
        db.exec('COMMIT');
        return r;
      } catch (e) {
        db.exec('ROLLBACK');
        throw e;
      }
    },
  };
  return { base: base as unknown as D1Database, filas: (sql: string) => db.prepare(sql).all() as Record<string, unknown>[], ejecuta: (sql: string) => db.exec(sql) };
}
