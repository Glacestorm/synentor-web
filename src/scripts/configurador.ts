// El configurador de Precios (diseño §8, plan tarea 4). Pinta los controles y el presupuesto, y recalcula con cada cambio.
// Toda cuenta es la de `calcula`: aquí no se suma nada. Los textos llegan en `data-textos` (solo los de su idioma) y la
// dirección del formulario en `data-contacto`. «Envía mi selección» lleva al formulario con el resumen, sin pago. Si el pago
// con tarjeta está encendido, `alPintar` recibe la selección cada vez que se pinta (src/scripts/pago.ts).
import { calcula, resuelveDependencias, usuariosMinimosDe, type ModuloId, type Paquete, type Pais, type Seleccion } from '../lib/precios/calcula';
import { estadoModulo, PAISES } from '../lib/precios/disponibilidad';
import { MODULOS, TARIFA } from '../lib/precios/tarifa';
import { valoresMuvDespacho } from '../lib/precios/muvDespacho';
import { euros, porcentaje } from '../lib/formato';
import { rellena } from '../i18n/rellena';
import type { Idioma } from '../i18n/idiomas';
import type { TextosConfigurador } from '../lib/textosConfigurador';
import type { ClaveIncluye } from '../i18n/incluye';
import { svgIcono, type NombreIcono } from '../lib/iconos';
import { enviaEvento } from './eventos';
import { lineasCondiciones } from '../lib/precios/textoCondiciones';
import { aplicaCambiosPais } from '../lib/precios/incluyePorPais';
import { condicionesDe } from '../lib/precios/condicionesPais';

const MAX_EMPRESAS = 20;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

interface EmpresaEstado {
  modulos: ModuloId[];
  personas: number;
  /** Tiendas con TPV (AP6): la primera va en la cuota del módulo. */
  tiendas: number;
}

export function montaConfigurador(
  raiz: HTMLElement,
  idioma: Idioma,
  paisInicial: Pais,
  alPintar?: (sel: Seleccion, zona: HTMLElement) => void,
): void {
  const tx = JSON.parse(raiz.dataset.textos ?? '{}') as TextosConfigurador;
  const c = tx.conf;
  const contacto = raiz.dataset.contacto ?? '#';
  const eur = (n: number) => euros(n, idioma);

  type Estado = Omit<Seleccion, 'empresas'> & { empresas: EmpresaEstado[] };
  /** El punto de partida: el mismo al abrir la página y al pulsar «Empezar de nuevo». */
  const inicial = (): Estado => ({
    pais: (PAISES as readonly string[]).includes(paisInicial) ? paisInicial : 'OTRO',
    modalidad: 'A',
    pago: 'anual',
    suite: true,
    paquete: 'ninguno',
    empresas: [{ modulos: [], personas: 0, tiendas: 1 }],
    usuarios: TARIFA.usuariosMinimos,
    muvUsuarios: 0,
  });
  const estado: Estado = inicial();

  const numero = (v: string) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  };

  const conCompleto = () => estado.suite && estado.paquete === 'completo';
  const conObrador = () => estado.suite && estado.paquete === 'obrador';
  const conGestion = () => estado.suite && estado.paquete === 'gestion';
  const conMicro = () => estado.suite && estado.paquete === 'micro';
  /** Usuarios del programa: el mínimo de la opción elegida (1; 5 en Gestión, Obrador y Completo). */
  const minimoUsuarios = () => usuariosMinimosDe(estado.suite ? estado.paquete : 'ninguno');
  let usuariosAntes: number | null = null;

  /** Los módulos de cada empresa: los que la persona marcó, los del paquete y los que se añaden por dependencia. */
  function resuelto(i: number) {
    const incluidos: readonly ModuloId[] =
      i !== 0
        ? []
        : conCompleto()
          ? TARIFA.paquete.incluye
          : conObrador()
            ? TARIFA.paqueteObrador.incluye
            : conGestion()
              ? TARIFA.paqueteGestion.incluye
              : conMicro()
                ? TARIFA.paqueteMicro.incluye
                : [];
    const pedidos = estado.empresas[i].modulos;
    const r = resuelveDependencias([...new Set([...pedidos, ...incluidos])]);
    return { modulos: r.modulos, incluidos, anadidos: r.modulos.filter((m) => !pedidos.includes(m) && !incluidos.includes(m)) };
  }

  const nombreEmpresa = (i: number) => (i === 0 ? c.principal : rellena(c.empresa, { n: i + 1 }));

  /** Un número con botones − y + (data-k del campo; los botones, «menos-…» y «mas-…»). */
  const numeroConPasos = (k: string, etiqueta: string, valor: number, min: number) =>
    `<label class="conf-campo">${esc(etiqueta)}
      <span class="conf-numero">
        <button type="button" class="conf-paso" data-k="menos-${k}" aria-label="${esc(c.menos)}">−</button>
        <input type="number" min="${min}" inputmode="numeric" data-k="${k}" value="${valor}">
        <button type="button" class="conf-paso" data-k="mas-${k}" aria-label="${esc(c.mas)}">+</button>
      </span></label>`;

  function controles(): string {
    const paises = PAISES.map(
      (p) => `<option value="${p}"${p === estado.pais ? ' selected' : ''}>${esc(c.paises[p])}</option>`,
    ).join('');
    const radio = (grupo: string, valor: string, texto: string, actual: string) =>
      `<label class="conf-op"><input type="radio" name="conf-${grupo}" data-k="${grupo}-${valor}" value="${valor}"${valor === actual ? ' checked' : ''}> ${esc(texto)}</label>`;
    const interruptor = (k: string, marcado: boolean, titulo: string, detalle = '') =>
      `<label class="interruptor"><input type="checkbox" role="switch" data-k="${k}"${marcado ? ' checked' : ''}>
        <span><strong>${esc(titulo)}</strong>${detalle ? `<small>${esc(detalle)}</small>` : ''}</span></label>`;

    let html = `<div class="conf-panel"><div class="conf-fila">
      <label class="conf-campo">${esc(c.pais)}<select data-k="pais">${paises}</select></label>
      <fieldset class="conf-grupo"><legend>${esc(c.modalidad)}</legend>
        ${radio('modalidad', 'A', c.modalidadA, estado.modalidad)}
        ${radio('modalidad', 'B', rellena(c.modalidadB, { precio: eur(TARIFA.modalidadB) }), estado.modalidad)}
      </fieldset>
      <fieldset class="conf-grupo"><legend>${esc(c.pago)}</legend>
        ${radio('pago', 'anual', c.anual, estado.pago)}
        ${radio('pago', 'mensual', rellena(c.mensual, { porcentaje: porcentaje(TARIFA.recargoMensual, idioma) }), estado.pago)}
      </fieldset>
    </div></div>
    <div class="conf-panel">${interruptor('suite', estado.suite, c.suite)}`;

    if (estado.suite) {
      const o = TARIFA.paqueteObrador;
      const opcion = (valor: Paquete, titulo: string, detalle: string) =>
        `<label class="conf-op conf-paquete"><input type="radio" name="conf-paquete" data-k="paquete-${valor}" value="${valor}"${valor === estado.paquete ? ' checked' : ''}>
          <span><strong>${esc(titulo)}</strong>${detalle ? `<small>${esc(detalle)}</small>` : ''}</span></label>`;
      html +=
        `<fieldset class="conf-grupo conf-paquetes"><legend>${esc(c.paqueteTitulo)}</legend>
          ${opcion('ninguno', c.sinPaquete, '')}
          ${opcion('micro', c.paqueteMicro, rellena(c.paqueteMicroTexto, { usuario: eur(TARIFA.usuarioAdicional),  precio: eur(TARIFA.paqueteMicro.cuota) }))}
          ${opcion('gestion', c.paqueteGestion, rellena(c.paqueteGestionTexto, { usuarios: TARIFA.paqueteGestion.usuariosMinimos, usuario: eur(TARIFA.usuarioAdicional),  precio: eur(TARIFA.paqueteGestion.cuota) }))}
          ${opcion('completo', c.paquete, rellena(c.paqueteTexto, { usuarios: TARIFA.paquete.usuariosMinimos, usuario: eur(TARIFA.paquete.usuarioAdicional), precio: eur(TARIFA.paquete.cuota) }))}
          ${opcion('obrador', c.paqueteObrador, rellena(c.paqueteObradorTexto, { usuarios: TARIFA.paqueteObrador.usuariosMinimos, usuario: eur(TARIFA.usuarioAdicional),  precio: eur(o.cuota), conCostes: eur(o.conCostes) }))}
        </fieldset>` +
      numeroConPasos('usuarios', c.usuarios, estado.usuarios, minimoUsuarios()) +
      (minimoUsuarios() > 1 ? `<p class="conf-nota-usuarios" data-k="minimo-usuarios">${esc(notaMinimo())}</p>` : '');
    }
    html += '</div>';

    if (estado.suite) {
      estado.empresas.forEach((empresa, i) => {
        const r = resuelto(i);
        const factor = i === 0 ? 1 : TARIFA.empresaAdicional.factorModulos;
        const casillas = MODULOS.map((m) => {
          const marcado = r.modulos.includes(m);
          const incluido = r.incluidos.includes(m);
          const anadido = r.anadidos.includes(m);
          const est = estadoModulo(estado.pais, m);
          // Con el Obrador, el control de costes de la empresa principal cuesta la diferencia hasta `conCostes`.
          const costesObrador = i === 0 && m === 'costes' && conObrador();
          const nota = incluido ? c.incluidoPaquete : anadido ? c.anadidoPor : costesObrador ? c.conObrador : '';
          const precio = incluido
            ? ''
            : costesObrador
              ? `+${eur(TARIFA.paqueteObrador.conCostes - TARIFA.paqueteObrador.cuota)} ${c.alMes}`
              : `${eur(TARIFA.modulos[m].cuota * factor)} ${c.alMes}`;
          return `<label class="conf-modulo${marcado ? ' marcado' : ''}">
              <input type="checkbox" data-k="modulo-${i}-${m}"${marcado ? ' checked' : ''}${incluido || anadido ? ' disabled' : ''}>
              <span class="conf-check">${svgIcono('check', 14)}</span>
              ${svgIcono(m as NombreIcono, 26)}
              <span class="conf-nombre">${esc(tx.modulos[m])}</span>
              <span class="conf-precio">${esc(precio)}</span>
              <span class="conf-estado estado-${est}">${esc(c.estados[est])}</span>
              ${nota ? `<span class="conf-nota">${esc(nota)}</span>` : ''}
            </label>`;
        }).join('');
        const personas = r.modulos.includes('rrhh') ? numeroConPasos(`personas-${i}`, c.personas, empresa.personas, 0) : '';
        const tiendas = r.modulos.includes('tpv') ? numeroConPasos(`tiendas-${i}`, c.tiendas, empresa.tiendas, 1) : '';
        const quitar = i > 0 ? `<button type="button" class="conf-quitar" data-k="quitar-${i}">${esc(c.quitarEmpresa)}</button>` : '';
        const estBase = estadoModulo(estado.pais, 'base');
        html += `<fieldset class="conf-empresa"><legend>${esc(nombreEmpresa(i))}</legend>
            <div class="conf-base">${svgIcono('base', 22)}<span class="conf-nombre">${esc(tx.base)}</span>
              <span class="conf-estado estado-${estBase}">${esc(c.estados[estBase])}</span></div>
            <div class="conf-modulos">${casillas}</div>${personas}${tiendas}${quitar}</fieldset>`;
      });
      if (estado.empresas.length < MAX_EMPRESAS) {
        html += `<button type="button" class="boton boton-contorno" data-k="anadir">+ ${esc(c.anadirEmpresa)}</button>`;
      }
    }

    if (!conCompleto()) {
      html += `<div class="conf-panel">${numeroConPasos('muv', c.muvUsuarios, estado.muvUsuarios, 0)}
        <p class="pequeno">${esc(rellena(c.muvDespacho, valoresMuvDespacho(idioma)))}</p></div>`;
    }
    return html;
  }

  function seleccion(): Seleccion {
    return { ...estado, empresas: estado.empresas.map((e) => ({ modulos: [...e.modulos], personas: e.personas, tiendas: e.tiendas })) };
  }

  function etiquetaLinea(clave: string, empresa: number | null): string {
    const base = clave.startsWith('modulo:')
      ? tx.modulos[clave.slice('modulo:'.length) as ModuloId]
      : clave === 'muv-usuarios'
        ? tx.muv
        : (c.lineas as Record<string, string>)[clave] ?? clave;
    return empresa !== null && empresa > 0 ? `${base} · ${nombreEmpresa(empresa)}` : base;
  }

  /** El resumen en texto que viaja al formulario: la selección y los importes de calcula, sin datos de ninguna persona. */
  function textoPedido(): string {
    const p = calcula(seleccion());
    const filas = [`${c.pais}: ${c.paises[estado.pais]}`];
    if (estado.suite) {
      filas.push(`${c.modalidad}: ${estado.modalidad === 'A' ? c.modalidadA : rellena(c.modalidadB, { precio: eur(TARIFA.modalidadB) })}`);
      if (estado.paquete !== 'ninguno') {
        const nombres = { completo: c.paquete, obrador: c.paqueteObrador, gestion: c.paqueteGestion, micro: c.paqueteMicro } as const;
        filas.push(`${c.paqueteTitulo}: ${nombres[estado.paquete]}`);
      }
      filas.push(`${c.usuarios}: ${estado.usuarios}`);
      estado.empresas.forEach((e, i) => {
        const r = resuelto(i);
        const mods = [tx.base, ...r.modulos.map((m) => tx.modulos[m])].join(', ');
        filas.push(`${nombreEmpresa(i)}: ${mods}${r.modulos.includes('rrhh') ? ` · ${c.personas}: ${e.personas}` : ''}${r.modulos.includes('tpv') ? ` · ${c.tiendas}: ${e.tiendas}` : ''}`);
      });
    }
    if (!conCompleto() && estado.muvUsuarios > 0) filas.push(`${c.muvUsuarios}: ${estado.muvUsuarios}`);
    filas.push(`${c.pago}: ${estado.pago === 'anual' ? c.anual : rellena(c.mensual, { porcentaje: porcentaje(TARIFA.recargoMensual, idioma) })}`);
    filas.push(...p.lineas.map((l) => `- ${etiquetaLinea(l.clave, l.empresa)}${l.cantidad > 1 ? ` × ${l.cantidad}` : ''}: ${eur(l.importe)}`));
    filas.push(`${c.cuota}: ${eur(p.cuotaMensual)} (${c.sinImpuestos})`);
    if (p.igi !== null) filas.push(`${rellena(c.igi, { porcentaje: porcentaje(TARIFA.igiAndorra, idioma) })}: ${eur(p.igi)}`);
    filas.push(`${c.total}: ${eur(p.totalMensual)}`);
    if (p.implantacionDesde > 0) filas.push(rellena(c.implantacion, { precio: eur(p.implantacionDesde) }));
    return filas.join('\n');
  }

  function resumen(): string {
    const p = calcula(seleccion());
    const lineas = p.lineas
      .map(
        (l) =>
          `<li><span>${esc(etiquetaLinea(l.clave, l.empresa))}${l.cantidad > 1 ? ` × ${l.cantidad}` : ''}</span><span>${esc(eur(l.importe))}</span></li>`,
      )
      .join('');
    const avisos = p.avisos
      .map((a) => {
        const valores = { max: a === 'muv-a-medida' ? TARIFA.muv.maxSinPropuesta : TARIFA.maxEmpresasSinPropuesta };
        return `<li>${esc(rellena(c.avisos[a], valores))}</li>`;
      })
      .join('');
    const cta = p.requierePropuesta ? c.botonPropuesta : c.botonDemo;
    const asunto = p.requierePropuesta ? 'precios' : 'demostracion';
    const pedido = `${contacto}?asunto=pedido&seleccion=${encodeURIComponent(textoPedido())}`;
    return `<h2>${esc(c.resumen)}</h2>
      <ul class="conf-lineas">${lineas}</ul>
      ${clavesIncluye().length > 0 ? `<a class="conf-ver-incluye" data-k="ver-incluye" href="#incluye-configurador">${esc(tx.incluye.titulo)} ↓</a>` : ''}
      <dl class="conf-totales">
        <div><dt>${esc(c.cuota)} <small>(${esc(c.sinImpuestos)})</small></dt><dd>${esc(eur(p.cuotaMensual))}</dd></div>
        ${p.igi !== null ? `<div><dt>${esc(rellena(c.igi, { porcentaje: porcentaje(TARIFA.igiAndorra, idioma) }))}</dt><dd>${esc(eur(p.igi))}</dd></div>` : ''}
        <div class="conf-total"><dt>${esc(c.total)}</dt><dd data-k="total">${esc(eur(p.totalMensual))}</dd></div>
      </dl>
      ${p.implantacionDesde > 0 ? `<p class="conf-implantacion">${esc(rellena(c.implantacion, { precio: eur(p.implantacionDesde) }))}</p>` : ''}
      ${avisos ? `<ul class="conf-avisos">${avisos}</ul>` : ''}
      ${condiciones()}
      <a class="boton boton-oro" data-k="cta"${asunto === 'demostracion' ? ' data-evento="demostracion"' : ''} href="${esc(`${contacto}?asunto=${asunto}`)}">${esc(cta)}</a>
      <a class="boton boton-contorno" data-k="pedido" data-evento="pedido-calculadora" href="${esc(pedido)}">${esc(c.botonPedido)}</a>
      <p class="conf-nota-pedido">${esc(c.pedidoNota)}</p>
      <button type="button" class="conf-reiniciar" data-k="reiniciar">${esc(c.reiniciar)}</button>`;
  }

  /**
   * Gerencia (16/12/2026, 02:30): junto al mínimo del Completo se ve la permanencia del país y el pago elegidos (la
   * primera línea de las condiciones), para que el precio de salida no se lea sin el compromiso.
   */
  function notaMinimo(): string {
    const minimo = rellena(c.usuariosMinimo, { n: minimoUsuarios() });
    if (!condicionesDe(estado.pais).ventaWeb) return minimo;
    const k = lineasCondiciones(
      { pais: estado.pais, pago: estado.pago, modalidad: estado.modalidad, nombrePais: c.paises[estado.pais] },
      tx.condiciones,
      idioma,
    );
    return `${minimo} ${k.lineas[0]}`;
  }

  /** Las condiciones del país elegido (estudio de jurisdicciones, 16/12/2026): permanencia, revisión, impuesto. */
  function condiciones(): string {
    const k = lineasCondiciones(
      { pais: estado.pais, pago: estado.pago, modalidad: estado.modalidad, nombrePais: c.paises[estado.pais] },
      tx.condiciones,
      idioma,
    );
    return `<div class="conf-condiciones" data-k="condiciones"><h3>${esc(k.titulo)}</h3>
      <ul>${k.lineas.map((l) => `<li>${esc(l)}</li>`).join('')}</ul><p class="pequeno">${esc(k.nota)}</p></div>`;
  }

  /** Lo que cubre la selección (gerencia, 16/12/2026): la Base, cada módulo de cualquier empresa y MUV, en ese orden. */
  function clavesIncluye(): ClaveIncluye[] {
    const claves: ClaveIncluye[] = [];
    if (estado.suite) {
      claves.push('base');
      const enUso = new Set(estado.empresas.flatMap((_, i) => resuelto(i).modulos));
      claves.push(...MODULOS.filter((m) => enUso.has(m)));
    }
    if (estado.muvUsuarios > 0 || conCompleto()) claves.push('muv');
    return claves;
  }

  const nombreIncluye = (k: ClaveIncluye) => (k === 'base' ? tx.base : k === 'muv' ? tx.muv : tx.modulos[k]);

  /** Todo lo que se puede elegir en la calculadora, en el mismo orden (Carlos, 16/12/2026: el detalle de todos). */
  const TODAS_INCLUYE: ClaveIncluye[] = ['base', ...MODULOS, 'muv'];

  function incluye(claves: ClaveIncluye[]): string {
    const inc = tx.incluye;
    const bloque = (k: ClaveIncluye, grupo: 'sel' | 'otros') =>
      `<details data-incluye="${k}" data-grupo="${grupo}"><summary>${esc(nombreIncluye(k))}</summary><ul>${aplicaCambiosPais(inc.puntos[k], tx.incluyePais, estado.pais, k)
        .map((p) => `<li>${esc(p)}</li>`)
        .join('')}</ul></details>`;
    const resto = TODAS_INCLUYE.filter((k) => !claves.includes(k));
    const sel = claves.length > 0 ? `<h3>${esc(inc.titulo)}</h3>${claves.map((k) => bloque(k, 'sel')).join('')}` : '';
    const otros = resto.length > 0 ? `<h4>${esc(inc.otros)}</h4>${resto.map((k) => bloque(k, 'otros')).join('')}` : '';
    return `${sel}${otros}<p class="conf-incluye-nota">${esc(inc.nota)}</p>`;
  }

  raiz.innerHTML =
    '<div class="conf-controles"></div><aside class="conf-resumen" id="resumen-configurador">' +
    '<div class="conf-resumen-cuerpo" aria-live="polite"></div><div class="conf-pago"></div></aside>' +
    '<section class="conf-incluye" id="incluye-configurador"></section>' +
    '<div class="conf-barra" aria-hidden="true"></div>';
  const zonaControles = raiz.querySelector<HTMLElement>('.conf-controles')!;
  const zonaResumen = raiz.querySelector<HTMLElement>('.conf-resumen-cuerpo')!;
  const zonaPago = raiz.querySelector<HTMLElement>('.conf-pago')!;
  const barra = raiz.querySelector<HTMLElement>('.conf-barra')!;
  const zonaIncluye = raiz.querySelector<HTMLElement>('.conf-incluye')!;
  let totalAnterior: number | null = null;
  let incluyeAnterior = '';

  function pinta(todo: boolean) {
    if (todo) {
      const foco = (document.activeElement as HTMLElement | null)?.dataset?.k;
      zonaControles.innerHTML = controles();
      if (foco) zonaControles.querySelector<HTMLElement>(`[data-k="${foco}"]`)?.focus();
    }
    zonaResumen.innerHTML = resumen();
    alPintar?.(seleccion(), zonaPago);
    // Solo se vuelve a pintar si cambian las opciones. Cada bloque sale abierto (gerencia, 16/12/2026: el detalle de
    // cada módulo tiene que verse sin buscarlo); lo que la persona haya cerrado sigue cerrado.
    const claves = clavesIncluye();
    if (`${estado.pais}|${claves.join()}` !== incluyeAnterior) {
      // Lo elegido sale abierto y lo demás cerrado; si un bloque sigue en el mismo grupo, se queda como la persona lo dejó.
      const antes = new Map(
        [...zonaIncluye.querySelectorAll<HTMLDetailsElement>('details')].map((d) => [`${d.dataset.grupo}:${d.dataset.incluye}`, d.open]),
      );
      zonaIncluye.innerHTML = incluye(claves);
      zonaIncluye
        .querySelectorAll<HTMLDetailsElement>('details')
        .forEach((d) => (d.open = antes.get(`${d.dataset.grupo}:${d.dataset.incluye}`) ?? d.dataset.grupo === 'sel'));
      incluyeAnterior = `${estado.pais}|${claves.join()}`;
    }
    const total = calcula(seleccion()).totalMensual;
    // En móvil, el total siempre a la vista (repite lo del resumen: por eso no se anuncia a los lectores de pantalla).
    barra.innerHTML = `<div><small>${esc(c.total)}</small><strong>${esc(eur(total))}</strong></div>
      <a class="boton boton-oro" href="#resumen-configurador" tabindex="-1">${esc(c.verResumen)}</a>`;
    // El total «late» cuando cambia (solo visual; prefers-reduced-motion lo apaga en marca.css).
    if (totalAnterior !== null && totalAnterior !== total) {
      const fila = zonaResumen.querySelector('.conf-total');
      fila?.classList.add('cambia');
      setTimeout(() => fila?.classList.remove('cambia'), 600);
    }
    totalAnterior = total;
  }

  // «calculadora»: una sola vez por visita, en el primer cambio (enviaEvento no lanza nunca).
  let contado = false;
  const cuentaUso = () => {
    if (contado) return;
    contado = true;
    enviaEvento('calculadora');
  };

  function aplica(el: HTMLElement): boolean {
    const k = el.dataset.k ?? '';
    const input = el as HTMLInputElement;
    if (k === 'pais') estado.pais = input.value as Pais;
    else if (k.startsWith('modalidad-')) estado.modalidad = input.value as 'A' | 'B';
    else if (k.startsWith('pago-')) estado.pago = input.value as 'anual' | 'mensual';
    else if (k === 'suite') estado.suite = input.checked;
    else if (k.startsWith('paquete-')) {
      // Precio por usuario (16/12/2026): el Completo cobra al menos sus usuarios mínimos; se ponen a la vista al elegirlo.
      // Al salir del Completo, si la persona no había tocado los usuarios, vuelven a los que tenía (Carlos, 16/12/2026).
      // Desde el 16/12/2026 (02:37) vale para cada paquete con mínimo (Gestión, Obrador y Completo).
      const nuevo = input.value as Paquete;
      const minAntes = usuariosMinimosDe(estado.paquete);
      const minNuevo = usuariosMinimosDe(nuevo);
      if (estado.usuarios < minNuevo) {
        if (usuariosAntes === null) usuariosAntes = estado.usuarios;
        estado.usuarios = minNuevo;
      } else if (usuariosAntes !== null && minNuevo < minAntes) {
        if (estado.usuarios === minAntes) estado.usuarios = Math.max(minNuevo, usuariosAntes);
        usuariosAntes = null;
      }
      estado.paquete = nuevo;
    }
    else if (k === 'usuarios') {
      const nuevos = Math.max(minimoUsuarios(), numero(input.value));
      if (nuevos !== estado.usuarios) usuariosAntes = null;
      estado.usuarios = nuevos;
    }
    else if (k === 'muv') estado.muvUsuarios = numero(input.value);
    else if (k.startsWith('personas-')) estado.empresas[Number(k.split('-')[1])].personas = numero(input.value);
    else if (k.startsWith('tiendas-')) estado.empresas[Number(k.split('-')[1])].tiendas = Math.max(1, numero(input.value));
    else if (k.startsWith('modulo-')) {
      const [, i, m] = k.split('-') as [string, string, ModuloId];
      const e = estado.empresas[Number(i)];
      e.modulos = input.checked ? [...new Set([...e.modulos, m])] : e.modulos.filter((x) => x !== m);
    } else return false;
    return true;
  }

  raiz.addEventListener('change', (ev) => {
    if (aplica(ev.target as HTMLElement)) {
      cuentaUso();
      pinta(true);
    }
  });
  raiz.addEventListener('input', (ev) => {
    const el = ev.target as HTMLInputElement;
    if (el.type === 'number' && aplica(el)) {
      cuentaUso();
      pinta(false);
    }
  });
  raiz.addEventListener('click', (ev) => {
    const boton = (ev.target as HTMLElement).closest<HTMLElement>('[data-k]');
    const k = boton?.dataset.k ?? '';
    const paso = k.match(/^(menos|mas)-(.+)$/);
    if (paso) {
      const campo = zonaControles.querySelector<HTMLInputElement>(`input[data-k="${paso[2]}"]`);
      if (!campo) return;
      const min = Number(campo.min || '0');
      campo.value = String(Math.max(min, numero(campo.value) + (paso[1] === 'mas' ? 1 : -1)));
      if (aplica(campo)) {
        cuentaUso();
        pinta(true);
      }
    } else if (k === 'anadir' && estado.empresas.length < MAX_EMPRESAS) {
      estado.empresas.push({ modulos: [], personas: 0, tiendas: 1 });
      cuentaUso();
      pinta(true);
    } else if (k === 'reiniciar') {
      // Vuelve a los valores de partida, como al abrir la página (sin recargarla ni contar otro uso).
      Object.assign(estado, inicial());
      usuariosAntes = null;
      pinta(true);
      zonaControles.querySelector<HTMLElement>('[data-k="pais"]')?.focus();
    } else if (k.startsWith('quitar-')) {
      estado.empresas.splice(Number(k.split('-')[1]), 1);
      cuentaUso();
      pinta(true);
    }
  });

  pinta(true);
}
