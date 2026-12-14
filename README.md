# Remarco

Calculadora para remarcar precios en Argentina. Cargás el costo de tus productos en dólares y te da el precio sugerido en pesos, con el dólar MEP del día y el margen que elijas.

**Probala:** https://remarco.newbiegnu.workers.dev

## Cómo se usa

1. Arriba elegís el **dólar** (tocás y elegís MEP, CCL, oficial, blue, etc., o escribís uno propio), la **ganancia sobre el costo** y el **redondeo**.
2. Tocás **+ Agregar** y cargás el producto: nombre, costo (en dólares, en pesos o en ambos) y, si querés, a cuánto lo vendés hoy.
3. Cada producto muestra su costo, el precio de hoy con su ganancia y margen, y un **botón con el precio nuevo**. Lo tocás y queda en la lista para remarcar; si no lo tocás, queda el precio viejo. Con **otro precio** remarcás a un precio tuyo.
4. Cuando terminás, **Guardar precios** (abajo) guarda todos los que elegiste. **Elegir todos los sugeridos** los marca de una.
5. **Compartís o copiás la lista** por WhatsApp.

Los **indicadores de referencia** (IPC del último mes, interanual, UVA) son solo informativos: no entran en el cálculo.

Precio sugerido = (costo USD × dólar + costo $) × (1 + ganancia) ÷ (1 − comisiones e impuestos).

## Todo queda en tu celu

No hay cuentas ni servidor: los productos se guardan en el navegador de tu teléfono. Para no perderlos, usá **Descargar copia** (guarda un archivo `.json`) y **Restaurar copia** si cambiás de celu o se borran los datos.

## Cómo está hecha

Un solo `index.html` sin dependencias, instalable como app (PWA) y con modo sin conexión. Se publica en Cloudflare Workers. Para probarla en tu compu:

```bash
python3 -m http.server 8000
```

Parte de las apps de [Conurbia](https://apps.conurbia.ar).
