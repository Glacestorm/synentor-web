// Un solo precio (Carlos, 16/12/2026): de un artículo SYN-* del ERP a la cifra de tarifa.ts que lo genera, y la
// edición de esa cifra en el texto de tarifa.ts. Lo usa scripts/precios-desde-erp.ts.
//
// La relación artículo → cifra no se escribe a mano: se mide. Se mueve cada número de TARIFA, uno a uno, y se mira qué
// artículo de articulosErp() cambia de precio en lo mismo. Así un artículo nuevo de la tarifa entra solo, y un artículo
// que sale de una cuenta (no de una cifra) no se puede cambiar desde el ERP, que es lo correcto.
import type * as TS from 'typescript';
import { articulosErp } from './articulosErp';
import { TARIFA } from './tarifa';

export interface CambioErp {
  codigo: string;
  precio: number;
}

export interface CambioHecho {
  codigo: string;
  ruta: string;
  antes: number;
  despues: number;
}

type Ruta = (string | number)[];
const MARCA = 0.125;

function hojas(v: unknown, ruta: Ruta = [], fuera: Ruta[] = []): Ruta[] {
  if (typeof v === 'number') fuera.push(ruta);
  else if (Array.isArray(v)) v.forEach((x, i) => hojas(x, [...ruta, i], fuera));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) hojas(x, [...ruta, k], fuera);
  return fuera;
}

function lee(o: unknown, ruta: Ruta): number {
  return ruta.reduce<any>((a, k) => a[k], o) as number;
}

function pon(o: unknown, ruta: Ruta, valor: number) {
  const padre = ruta.slice(0, -1).reduce<any>((a, k) => a[k], o);
  padre[ruta[ruta.length - 1]!] = valor;
}

export const textoRuta = (r: Ruta) => r.map((k) => (typeof k === 'number' ? `[${k}]` : `.${k}`)).join('').slice(1);

/** Código del artículo → la ruta de la cifra de TARIFA que es su precio (solo los que salen de una sola cifra). */
export function cifrasDeArticulos(): Map<string, Ruta> {
  const base = new Map(articulosErp().map((a) => [a.code, a.sale_price]));
  const candidatos = new Map<string, Ruta[]>();
  for (const ruta of hojas(TARIFA)) {
    const original = lee(TARIFA, ruta);
    pon(TARIFA, ruta, original + MARCA);
    try {
      for (const a of articulosErp()) {
        const antes = base.get(a.code);
        if (antes == null || a.sale_price == null) continue;
        if (Math.abs(a.sale_price - antes - MARCA) < 1e-9 && antes === original) {
          candidatos.set(a.code, [...(candidatos.get(a.code) ?? []), ruta]);
        }
      }
    } finally {
      pon(TARIFA, ruta, original);
    }
  }
  const mapa = new Map<string, Ruta>();
  for (const [codigo, rutas] of candidatos) if (rutas.length === 1) mapa.set(codigo, rutas[0]!);
  return mapa;
}

/** Cambia en el texto de tarifa.ts la cifra de cada ruta. Si algún cambio no se puede hacer, no cambia nada. */
export function editaCifras(
  fuente: string,
  cambios: readonly CambioErp[],
  mapa: Map<string, Ruta>,
  ts: typeof TS,
): { texto: string; hechos: CambioHecho[]; errores: string[] } {
  const errores: string[] = [];
  const hechos: CambioHecho[] = [];
  const sf = ts.createSourceFile('tarifa.ts', fuente, ts.ScriptTarget.Latest, true);

  let raiz: TS.ObjectLiteralExpression | undefined;
  sf.forEachChild((n) => {
    if (!ts.isVariableStatement(n)) return;
    for (const d of n.declarationList.declarations) {
      if (ts.isIdentifier(d.name) && d.name.text === 'TARIFA' && d.initializer) {
        let e: TS.Expression = d.initializer;
        while (ts.isAsExpression(e) || ts.isSatisfiesExpression(e) || ts.isParenthesizedExpression(e)) e = e.expression;
        if (ts.isObjectLiteralExpression(e)) raiz = e;
      }
    }
  });
  if (!raiz) return { texto: fuente, hechos, errores: ['No encuentro `export const TARIFA = { … }` en tarifa.ts.'] };

  const sinEnvoltorio = (e: TS.Expression): TS.Expression => {
    while (ts.isAsExpression(e) || ts.isSatisfiesExpression(e) || ts.isParenthesizedExpression(e)) e = e.expression;
    return e;
  };
  const busca = (ruta: Ruta): TS.NumericLiteral | undefined => {
    let nodo: TS.Expression = raiz!;
    for (const k of ruta) {
      nodo = sinEnvoltorio(nodo);
      if (typeof k === 'number') {
        if (!ts.isArrayLiteralExpression(nodo)) return undefined;
        const el = nodo.elements[k];
        if (!el) return undefined;
        nodo = el;
      } else {
        if (!ts.isObjectLiteralExpression(nodo)) return undefined;
        const p = nodo.properties.find(
          (x): x is TS.PropertyAssignment =>
            ts.isPropertyAssignment(x) && (ts.isIdentifier(x.name) || ts.isStringLiteral(x.name)) && x.name.text === k,
        );
        if (!p) return undefined;
        nodo = p.initializer;
      }
    }
    nodo = sinEnvoltorio(nodo);
    return ts.isNumericLiteral(nodo) ? nodo : undefined;
  };

  const ediciones: { desde: number; hasta: number; texto: string }[] = [];
  const vistos = new Set<string>();
  for (const c of cambios) {
    const codigo = String(c.codigo ?? '').trim().toUpperCase();
    if (vistos.has(codigo)) {
      errores.push(`${codigo}: viene dos veces.`);
      continue;
    }
    vistos.add(codigo);
    if (typeof c.precio !== 'number' || !Number.isFinite(c.precio) || c.precio < 0 || Math.round(c.precio * 100) !== c.precio * 100) {
      errores.push(`${codigo}: el precio tiene que ser un importe en euros, con 2 decimales como mucho.`);
      continue;
    }
    const ruta = mapa.get(codigo);
    if (!ruta) {
      errores.push(`${codigo}: este artículo no sale de una sola cifra de la tarifa; se cambia en la web, no desde el ERP.`);
      continue;
    }
    const lit = busca(ruta);
    if (!lit) {
      errores.push(`${codigo}: no encuentro la cifra ${textoRuta(ruta)} escrita en tarifa.ts.`);
      continue;
    }
    const antes = Number(lit.text);
    ediciones.push({ desde: lit.getStart(sf), hasta: lit.getEnd(), texto: String(c.precio) });
    hechos.push({ codigo, ruta: textoRuta(ruta), antes, despues: c.precio });
  }
  if (errores.length > 0) return { texto: fuente, hechos: [], errores };
  let texto = fuente;
  for (const e of [...ediciones].sort((a, b) => b.desde - a.desde)) texto = texto.slice(0, e.desde) + e.texto + texto.slice(e.hasta);
  return { texto, hechos, errores };
}
