// La calculadora de la nómina en el navegador: repinta el resultado que ya trae la página. No guarda ni envía nada.
import type { Idioma } from '../i18n/idiomas';
import { euros } from '../lib/formato';
import { calculaNomina, leeImporte, SITUACIONES, type Nomina, type Situacion } from '../lib/nominaAndorra';

export function montaCalculadora(raiz: HTMLElement, idioma: Idioma): void {
  const formulario = raiz.querySelector('form')!;
  const sueldo = raiz.querySelector<HTMLInputElement>('[name="sueldo"]')!;
  const periodo = raiz.querySelector('[name="periodo"]') as unknown as { value: string };
  const situacion = raiz.querySelector('[name="situacion"]') as unknown as { value: string };
  const error = raiz.querySelector<HTMLElement>('[data-error]')!;
  const resultado = raiz.querySelector<HTMLElement>('[data-resultado]')!;

  const pinta = () => {
    const importe = leeImporte(sueldo.value);
    error.hidden = importe !== null;
    // Sin un importe que valga no se enseña el resultado anterior: sería de otro sueldo.
    resultado.hidden = importe === null;
    sueldo.setAttribute('aria-invalid', String(importe === null));
    if (importe === null) return;
    const s = SITUACIONES.includes(situacion.value as Situacion) ? (situacion.value as Situacion) : 'general';
    const n = calculaNomina(periodo.value === 'anio' ? importe : importe * 12, s);
    for (const el of raiz.querySelectorAll<HTMLElement>('[data-valor]')) el.textContent = euros(n[el.dataset.valor as keyof Nomina], idioma);
  };
  formulario.addEventListener('submit', (e) => e.preventDefault());
  formulario.addEventListener('input', pinta);
  formulario.addEventListener('change', pinta);
  pinta();
}
