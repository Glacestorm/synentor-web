// La página del KYC a distancia en el navegador (docs/BUZON-KYC.md): pide el código, pinta el cuestionario que llega con el
// enlace, cifra las respuestas y los ficheros con la llave de la empresa y los sube al buzón por trozos.
// «Enviado» SOLO si el buzón lo confirma. Nada se guarda en el navegador. Todo texto que llega se pone con textContent.
import { rellena } from '../i18n/rellena';
import type { IdiomaKyc, TextosKyc } from '../i18n/kyc';
import { cierra, marcaDeLlave, MAX_FICHEROS, MAXIMO, type Fichero } from '../lib/buzon/sobre';
import { type Campo, type Condicion, cumple, type Cuestionario, ficheroVale, type Fila, PAISES, type Respuestas, type Seccion } from '../lib/buzon/cuestionario';

interface Abierto { enlace: string; empresa: string; llave_publica: string; caduca_el: string; formulario: Cuestionario }
/** Un campo en pantalla: qué vale, si está mal escrito y cómo se marca. */
interface Control { campo: Campo; valor: () => unknown; fichero: () => File | null; mal: () => boolean; marca: (obligatorio: boolean, falta: boolean, mal: boolean) => void; foco: () => void }
interface Bloque { seccion: Seccion; filas: { nodo: HTMLElement; controles: Control[] }[] }

/** Añade hijos. Con appendChild: los tipos de Cloudflare Workers también definen «append» y chocan con los del navegador. */
const mete = (padre: Node, ...hijos: (Node | string)[]) => hijos.forEach((h) => padre.appendChild(typeof h === 'string' ? document.createTextNode(h) : h));

const ESPERAS = [1000, 4000]; // entre un intento de subir un trozo y el siguiente

function nodo<K extends keyof HTMLElementTagNameMap>(etiqueta: K, p: Partial<Record<string, string>> = {}, ...hijos: (Node | string)[]): HTMLElementTagNameMap[K] {
  const n = document.createElement(etiqueta);
  for (const [k, v] of Object.entries(p)) if (v !== undefined) n.setAttribute(k, v);
  mete(n, ...hijos);
  return n;
}

export function montaKyc(raiz: HTMLElement, hash: string, idioma: IdiomaKyc, tx: TextosKyc, espera = (ms: number) => new Promise((r) => setTimeout(r, ms))): void {
  const aviso = (texto: string, clase = 'kyc-aviso') => raiz.replaceChildren(nodo('p', { class: clase, role: 'status' }, texto));
  const m = /^#([0-9a-f]{64})\.([0-9a-f]{32})$/.exec(hash);
  if (!m) return aviso(tx.sinEnlace);
  if (!globalThis.crypto?.subtle) return aviso(tx.antiguo);
  const [, testigo, marca] = m as unknown as [string, string, string];
  let codigo = '';

  const manda = (ruta: string, cuerpo: BodyInit) => fetch(`/api/kyc/${ruta}`, { method: 'POST', body: cuerpo });
  const porEstado = (estado: number) => (estado === 403 ? tx.codigoMal : estado === 409 ? tx.yaEnviado : estado === 429 ? tx.demasiadas : estado === 503 ? tx.apagado : tx.red);

  // ── El código ───────────────────────────────────────────────────────────────────────────────────────────────────────
  const entrada = nodo('input', { id: 'kyc-codigo', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', maxlength: '12', required: '' });
  const estado = nodo('p', { class: 'estado-envio', role: 'status', 'aria-live': 'polite' });
  const boton = nodo('button', { class: 'boton boton-oro', type: 'submit' }, tx.entrar);
  const puerta = nodo('form', { class: 'kyc-puerta', novalidate: '' }, nodo('p', {}, tx.pideCodigo), nodo('label', { for: 'kyc-codigo' }, tx.codigo), entrada, boton, estado);
  puerta.addEventListener('submit', (ev) => {
    ev.preventDefault();
    codigo = entrada.value.replace(/[\s-]/g, '').toUpperCase();
    // Uno que no puede ser no se manda: gastaría un intento del límite para nada.
    if (!/^[2-9A-HJ-NP-Z]{8}$/.test(codigo)) { estado.textContent = tx.codigoMal; return; }
    boton.disabled = true;
    estado.textContent = tx.comprobando;
    void (async () => {
      try {
        const r = await manda('abre', JSON.stringify({ testigo, codigo }));
        if (!r.ok) { estado.textContent = porEstado(r.status); return; }
        const a = (await r.json()) as Abierto;
        // La marca del enlace la puso la empresa: si el buzón diera otra llave, aquí se nota.
        if ((await marcaDeLlave(a.llave_publica)) !== marca) { aviso(tx.llaveMala); return; }
        pinta(a);
      } catch {
        estado.textContent = tx.red;
      } finally {
        boton.disabled = false;
      }
    })();
  });
  raiz.replaceChildren(puerta);

  // ── El cuestionario ─────────────────────────────────────────────────────────────────────────────────────────────────
  const nombres = new Intl.DisplayNames([idioma], { type: 'region' });
  const paises = PAISES.map((c) => [c, nombres.of(c) ?? c] as const).sort((a, b) => a[1].localeCompare(b[1], idioma));
  const opcion = (valor: string, texto: string) => nodo('option', { value: valor }, texto);
  let serie = 0;

  function control(c: Campo, alCambiar: () => void): { nodo: HTMLElement; control: Control | null } {
    const etiqueta = c.etiqueta[idioma];
    if (c.tipo === 'fijo') return { nodo: nodo('p', { class: 'kyc-fijo' }, etiqueta), control: null };
    const id = `kyc-c${++serie}`;
    const sello = nodo('span', { class: 'obligatorio' });
    const fallo = nodo('p', { class: 'kyc-fallo', id: `${id}-e` });
    let grupo = false;
    let foco: HTMLElement | HTMLSelectElement;
    let dentro: HTMLElement | HTMLSelectElement;
    let valor: () => unknown;
    let fichero: () => File | null = () => null;
    let mal = () => false;
    let extra: Node | null = null;

    if (c.tipo === 'si_no' || c.tipo === 'opciones') {
      grupo = true;
      const casillas = (c.tipo === 'si_no' ? [['si', tx.si], ['no', tx.no]] : (c.opciones ?? []).map((o) => [o.codigo, o.etiqueta[idioma]])).map(([v, t]) => {
        const i = nodo('input', { type: c.tipo === 'si_no' ? 'radio' : 'checkbox', name: id, value: v });
        return [i, nodo('label', { class: 'kyc-opcion' }, i, ` ${t}`)] as const;
      });
      dentro = nodo('div', { class: 'kyc-opciones' }, ...casillas.map((x) => x[1]));
      foco = casillas[0]?.[0] ?? dentro;
      const elegidas = () => casillas.filter(([i]) => i.checked).map(([i]) => i.value);
      valor = c.tipo === 'si_no' ? () => (elegidas().length ? elegidas()[0] === 'si' : undefined) : () => (elegidas().length ? elegidas() : undefined);
    } else if (c.tipo === 'paises') {
      let puestos: string[] = [];
      const lista = nodo('ul', { class: 'kyc-paises' });
      const s = nodo('select', { id }, opcion('', tx.anadirPais), ...paises.map(([v, t]) => opcion(v, t)));
      const repinta = () => lista.replaceChildren(...puestos.map((p) => {
        const nombre = nombres.of(p) ?? p;
        const b = nodo('button', { type: 'button', 'aria-label': rellena(tx.quitar, { que: nombre }) }, '×');
        b.addEventListener('click', () => { puestos = puestos.filter((x) => x !== p); repinta(); s.focus(); alCambiar(); });
        return nodo('li', {}, `${nombre} `, b);
      }));
      s.addEventListener('change', () => { if (s.value && !puestos.includes(s.value)) puestos.push(s.value); s.value = ''; repinta(); });
      dentro = nodo('div', {}, lista, s);
      foco = s;
      valor = () => (puestos.length ? [...puestos] : undefined);
    } else if (c.tipo === 'opcion' || c.tipo === 'pais') {
      const s = nodo('select', { id }, opcion('', tx.elige), ...(c.tipo === 'pais' ? paises.map(([v, t]) => opcion(v, t)) : (c.opciones ?? []).map((o) => opcion(o.codigo, o.etiqueta[idioma]))));
      dentro = foco = s;
      valor = () => s.value || undefined;
    } else if (c.tipo === 'texto_largo') {
      const t = nodo('textarea', { id, rows: '4', maxlength: '4000' });
      dentro = foco = t;
      valor = () => t.value.trim() || undefined;
    } else {
      const numero = c.tipo === 'numero' || c.tipo === 'porcentaje';
      const i = nodo('input', {
        id, type: c.tipo === 'documento' ? 'file' : c.tipo === 'fecha' ? 'date' : numero ? 'number' : 'text',
        ...(numero ? { step: 'any', inputmode: 'decimal' } : {}), ...(c.tipo === 'porcentaje' ? { min: '0', max: '100' } : {}),
        ...(c.tipo === 'documento' ? { accept: 'application/pdf,image/jpeg,image/png' } : {}), ...(c.tipo === 'texto' ? { maxlength: '300' } : {}),
      });
      dentro = foco = i;
      mal = () => !i.validity.valid;
      fichero = () => (c.tipo === 'documento' ? (i.files?.[0] ?? null) : null);
      valor = c.tipo === 'documento' ? fichero : () => { const v = i.value.trim(); return v === '' || mal() ? undefined : numero ? Number(v) : v; };
      if (c.tipo === 'documento') extra = nodo('p', { class: 'pequeno' }, tx.documentoAyuda);
    }
    foco.setAttribute('aria-describedby', fallo.id);
    const titulo = grupo ? nodo('legend', {}, `${etiqueta} `, sello) : nodo('label', { for: id }, `${etiqueta} `, sello);
    const caja = nodo(grupo ? 'fieldset' : 'div', { class: 'kyc-campo' }, titulo, dentro, ...(extra ? [extra] : []), fallo);
    caja.addEventListener('input', alCambiar);
    caja.addEventListener('change', alCambiar);
    return {
      nodo: caja,
      control: {
        campo: c, valor, fichero, mal, foco: () => foco.focus(),
        marca: (obligatorio, falta, estaMal) => {
          sello.textContent = obligatorio ? `(${tx.obligatorio})` : '';
          caja.classList.toggle('kyc-falta', falta || estaMal);
          foco.setAttribute('aria-invalid', String(falta || estaMal));
          fallo.textContent = estaMal ? tx.noValido : '';
        },
      },
    };
  }

  function pinta(a: Abierto): void {
    const empresa = a.empresa;
    let insistido = false; // ya se le ha dicho qué falta
    let tocado = false;
    const bloques: Bloque[] = [];
    const avisoFin = nodo('p', { class: 'estado-envio', role: 'status', 'aria-live': 'polite' });
    const enviar = nodo('button', { class: 'boton boton-oro', type: 'submit' }, tx.enviar);

    const recoge = () => {
      const respuestas: Respuestas = {};
      const ficheros: File[] = [];
      for (const b of bloques) {
        const filas = b.filas.map(({ controles }) => {
          const f: Fila = {};
          for (const c of controles) {
            const fichero = c.fichero();
            const v = fichero ? `adjunto:${ficheros.push(fichero)}` : c.valor();
            if (v !== undefined && v !== null) f[c.campo.id] = v;
          }
          return f;
        });
        respuestas[b.seccion.id] = b.seccion.repetible ? filas : (filas[0] ?? {});
      }
      return { respuestas, ficheros };
    };
    /** Pone al día qué es obligatorio (depende de lo contestado) y devuelve lo que falta y lo que está mal. */
    const repasa = () => {
      const { respuestas } = recoge();
      const faltan: Control[] = [];
      const malos: Control[] = [];
      for (const b of bloques) {
        b.filas.forEach(({ controles }, i) => {
          for (const c of controles) {
            const obligatorio = cumple(c.campo.obligatorio as Condicion, respuestas, b.seccion.id, b.seccion.repetible ? i : null);
            const [mal, falta] = [c.mal(), obligatorio && (c.valor() ?? null) === null];
            if (mal) malos.push(c);
            else if (falta) faltan.push(c);
            c.marca(obligatorio, insistido && falta, mal);
          }
        });
      }
      return { faltan, malos };
    };
    const alCambiar = () => { tocado = true; repasa(); };

    const secciones = a.formulario.secciones.map((s) => {
      const b: Bloque = { seccion: s, filas: [] };
      bloques.push(b);
      const cuerpo = nodo('div');
      const pon = () => {
        const controles: Control[] = [];
        const fila = nodo('div', { class: 'kyc-fila' });
        for (const c of s.campos) {
          const x = control(c, alCambiar);
          mete(fila, x.nodo);
          if (x.control) controles.push(x.control);
        }
        const yo = { nodo: fila, controles };
        b.filas.push(yo);
        mete(cuerpo, fila);
        return yo;
      };
      const caja = nodo('section', { class: 'kyc-seccion' }, nodo('h2', {}, s.titulo[idioma]), ...(s.ayuda ? [nodo('p', { class: 'pequeno' }, s.ayuda[idioma])] : []), cuerpo);
      if (!s.repetible) { pon(); return caja; }
      const { min, max } = s.repetible;
      const mas = nodo('button', { type: 'button', class: 'boton boton-contorno' }, tx.anadir);
      const cuenta = () => {
        mas.hidden = b.filas.length >= max;
        b.filas.forEach((f, i) => {
          const nombre = rellena(tx.fila, { seccion: s.titulo[idioma], n: i + 1 });
          f.nodo.setAttribute('role', 'group');
          f.nodo.setAttribute('aria-label', nombre);
          const quita = f.nodo.querySelector<HTMLButtonElement>('.kyc-quita');
          if (quita) { quita.hidden = b.filas.length <= min; quita.textContent = rellena(tx.quitar, { que: nombre }); }
        });
      };
      const nueva = () => {
        const f = pon();
        const quita = nodo('button', { type: 'button', class: 'kyc-quita' });
        quita.addEventListener('click', () => { b.filas.splice(b.filas.indexOf(f), 1); f.nodo.remove(); cuenta(); alCambiar(); mas.focus(); });
        mete(f.nodo, quita);
        cuenta();
        return f;
      };
      for (let i = 0; i < Math.max(min, 0); i++) nueva();
      mas.addEventListener('click', () => { nueva().controles[0]?.foco(); repasa(); });
      mete(caja, mas);
      cuenta();
      return caja;
    });

    const form = nodo(
      'form', { class: 'kyc-formulario', novalidate: '' },
      nodo('p', { class: 'subtitulo' }, rellena(tx.pide, { empresa })),
      nodo('p', {}, tx.paraQue), nodo('p', {}, rellena(tx.cifrado, { empresa })), nodo('p', {}, tx.noGuarda),
      nodo('p', {}, rellena(tx.plazo, { fecha: new Date(a.caduca_el).toLocaleDateString(idioma, { day: 'numeric', month: 'long', year: 'numeric' }) })),
      ...secciones, nodo('p', {}, tx.noEsFirma), avisoFin, enviar,
    );
    const antesDeSalir = (ev: BeforeUnloadEvent) => { if (tocado) ev.preventDefault(); };
    window.addEventListener('beforeunload', antesDeSalir);

    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (enviar.disabled) return;
      const { respuestas, ficheros } = recoge();
      const yaInsistido = insistido;
      insistido = true;
      const { faltan, malos } = repasa();
      if (malos.length) { avisoFin.textContent = tx.noValido; malos[0]!.foco(); return; }
      if (!Object.values(respuestas).some((x) => (Array.isArray(x) ? x : [x]).some((f) => Object.keys(f).length))) { avisoFin.textContent = tx.vacio; return; }
      if (faltan.length && !yaInsistido) {
        // Se dice una vez; si no tiene ese dato, puede mandar lo demás: lo revisa una persona.
        avisoFin.textContent = rellena(tx.faltan, { n: faltan.length });
        enviar.textContent = tx.enviarIgual;
        faltan[0]!.foco();
        return;
      }
      if (ficheros.length > MAX_FICHEROS || ficheros.reduce((n, f) => n + f.size, 0) > MAXIMO - 512 * 1024) { avisoFin.textContent = tx.demasiadoGrande; return; }
      enviar.disabled = true;
      void (async () => {
        try {
          const resultado = await envia(a, respuestas, ficheros, (t) => { avisoFin.textContent = t; });
          if (resultado !== null) { avisoFin.textContent = resultado; return; }
          tocado = false;
          window.removeEventListener('beforeunload', antesDeSalir);
          const fin = nodo('h2', { tabindex: '-1' }, tx.hecho);
          raiz.replaceChildren(fin, nodo('p', { role: 'status' }, rellena(tx.hechoTexto, { empresa })));
          fin.focus();
        } catch {
          avisoFin.textContent = tx.falloEnvio;
        } finally {
          enviar.disabled = false;
        }
      })();
    });
    raiz.replaceChildren(form);
    repasa();
  }

  /** null = el buzón lo ha confirmado; un texto = por qué no se ha enviado. */
  async function envia(a: Abierto, respuestas: Respuestas, elegidos: File[], di: (t: string) => void): Promise<string | null> {
    di(tx.cifrando);
    const ficheros: Fichero[] = [];
    for (const f of elegidos) {
      const datos = new Uint8Array(await f.arrayBuffer());
      if (!ficheroVale(datos)) return rellena(tx.ficheroMalo, { nombre: f.name });
      ficheros.push({ nombre: f.name, tipo: f.type, datos });
    }
    const sobre = await cierra(a.llave_publica, a.enlace, { respuestas, ficheros });
    /** Un corte o un fallo del servicio se vuelve a intentar; un no, no. */
    const insiste = async (ruta: string, cuerpo: () => BodyInit): Promise<Response | null> => {
      for (let i = 0; ; i++) {
        const r = await manda(ruta, cuerpo()).catch(() => null);
        if ((r && r.status < 500 && r.status !== 429) || i >= ESPERAS.length) return r;
        await espera(ESPERAS[i]!);
      }
    };
    for (const [i, t] of sobre.trozos.entries()) {
      di(rellena(tx.enviando, { hechos: i, total: sobre.trozos.length }));
      const r = await insiste(`trozo/${i}`, () => new Blob([testigo, codigo, t as unknown as ArrayBuffer]));
      if (!r?.ok) return r && r.status < 500 ? porEstado(r.status) : tx.falloEnvio;
    }
    let veces = 0;
    const r = await insiste('cierra', () => {
      veces++;
      return JSON.stringify({ testigo, codigo, efimera: sobre.efimera, total: sobre.trozos.length });
    });
    if (r?.ok) return null;
    if (r?.status !== 409) return r && r.status < 500 ? porEstado(r.status) : tx.falloEnvio;
    const { error } = (await r.json()) as { error?: string };
    // «Ya está enviado» tras un corte es este mismo envío: el buzón lo cerró y la respuesta se perdió.
    if (error === 'enviado') return veces > 1 ? null : tx.yaEnviado;
    return tx.falloEnvio;
  }
}
