# La portada que amanece

Gerencia la eligió el 28/12/2026. La primera pantalla de la web es el valle de Andorra la Vella, dibujado con su relieve
real, con la luz y el mensaje de la hora que es en Andorra. El cerebro con sus seis nodos sigue íntegro, justo debajo.

| Desde | Luz | Mensaje (castellano) |
| --- | --- | --- |
| 5 h | Antes de amanecer, una luz encendida | Una sola luz encendida: la de un obrador. |
| 9 h | Mañana | La factura llega. Y se lee sola. |
| 13 h | Mediodía | La nómina de aquí, con las normas de aquí. |
| 18 h | Atardecer | El precio, a la vista. Antes de la reunión. |
| 22 h | Noche, con el valle iluminado | Cierra la tienda. También el papeleo. |

## Piezas

- `src/components/inicio/PortadaAmanece.astro`: la portada. `src/estilos/amanece.css`: su maquetación.
- `src/lib/amanece.ts`: qué luz, qué mensaje y dónde está el anillo en cada minuto. `src/scripts/amanece.ts`: el reloj.
- `src/i18n/amanece.ts`: los cinco mensajes y los textos del reloj, en los siete idiomas.
- `public/imagenes/valle/`: cinco dibujos anchos (`d…`) y cinco altos para el móvil (`m…`). Se descarga solo el de la hora.
  Si se cambia un dibujo, se cambia también su nombre: el navegador guarda el anterior.

## Reglas

- **El H1 no cambia con la hora**: Google lee siempre lo mismo. El mensaje de la hora es un párrafo.
- Un mensaje solo repite algo que la web ya dice y que el programa hace hoy.
- Sin JavaScript se ve la de las nueve, sin reloj. Con «reducir movimiento» no sale la película del día.

## Origen del relieve

Alturas de Terrain Tiles (Mapzen, en AWS Open Data), que en Europa reúne EU-DEM (producido con datos de Copernicus y
financiación de la Unión Europea) y SRTM. El dibujo es propio: ni foto ni imagen de otros.

## Volver atrás

Revertir el cambio guardado que la puso: la portada anterior vuelve entera, sin tocar nada más.
