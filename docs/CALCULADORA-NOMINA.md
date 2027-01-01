# Calculadora de sueldo neto en Andorra (29/12/2026)

Páginas `/es/calculadora-sueldo-neto-andorra/` y `/ca/calculadora-sou-net-andorra/`. La cuenta se hace en el navegador: no
guarda ni envía lo que se escribe, y el formulario y el resultado van tapados para Microsoft Clarity (`data-clarity-mask`).

## Las reglas (`src/lib/nominaAndorra.ts`)

Son las mismas que usa Synentor en sus nóminas. Fuentes consultadas el 01/01/2027.

| Regla | Valor | Fuente |
| --- | --- | --- |
| CASS de la persona asalariada | 6,5 % del bruto | cass.ad/cotitzacions-recarrecs-sancions |
| CASS de la empresa | 15,5 % del bruto | la misma |
| Gastos deducibles del trabajo | la CASS de la persona y el 3 % del bruto, este con un máximo de 2.500 € | Llei 5/2014, art. 13.2; guía del Govern |
| Mínimo que no paga | 24.000 €; 30.000 € con incapacidad; 40.000 € si el cónyuge no tiene ninguna renta | art. 35.1; guía del Govern |
| Tipo | 10 % | art. 43 |
| Bonificación | 50 % de la cuota calculada sobre 24.000 €, máximo 800 € | art. 46 |

La bonificación se calcula siempre sobre el mínimo general, también con cónyuge sin renta o incapacidad, como hace Synentor.

## Lo que no calcula, y la página lo dice

Reducciones por hijos o ascendientes, vivienda y planes de pensiones, otras rentas, pagos en especie, embargos, bajas,
autónomos y quien ya cobra una jubilación. La retención mensual de una nómina real puede ser otra.

## Cada enero, y al cambiar la ley

1. Mirar la página de cotizaciones de la CASS y la guía del IRPF.
2. Si algo cambia, cambiarlo en `src/lib/nominaAndorra.ts` con su prueba (`pruebas/calculadora.test.ts`).
3. Poner al día `NOMINA_CONSULTADA`, que es la fecha que enseña la página, y la tabla de arriba.

## Revisión del 1/1/2027

Sin cambios en las cifras. El presupuesto de 2027 aún no está aprobado (la prensa sitúa la votación el 14 o el 21 de enero). Su
proyecto permite pagar el IRPF en tres plazos y no toca el mínimo. Al aprobarse: volver a mirar y cambiar la pregunta «¿Vale para 2027?».
