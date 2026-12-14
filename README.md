# Remarco

Calculadora para remarcar precios en Argentina. Cargás el costo de tus productos en dólares y te da el precio sugerido en pesos, con el dólar MEP del día y el margen que elijas.

**Probala:** https://remarco.newbiegnu.workers.dev

## Cómo se usa

1. Arriba ves el **dólar** del día y cuánto se movió desde tu último remarcado. Tocalo para elegir MEP, CCL, oficial, blue, etc., o escribir uno propio. La ganancia, el redondeo y las comisiones están en **⚙ Ajustes**.
2. **+ Producto** (abajo) para cargar nombre, costo (en dólares, en pesos o en ambos) y a cuánto lo vendés hoy.
3. La pestaña **Para remarcar** muestra solo lo que cambió. En cada producto elegís **Dejar** (precio de hoy), **Subir** (sugerido) u **Otro** (un precio tuyo), cada uno con su ganancia y margen. **Remarcar los N al precio sugerido** los elige todos de una.
4. **Guardar N precios nuevos** (abajo) guarda todo junto. Después **Compartir lista** la manda por WhatsApp o la copia.

Los **indicadores de referencia** (IPC del último mes, interanual, UVA) son solo informativos: no entran en el cálculo.

Precio sugerido = (costo USD × dólar + costo $) × (1 + ganancia) ÷ (1 − comisiones e impuestos).

## Todo queda en tu celu

No hay cuentas ni servidor: los productos se guardan en el navegador de tu teléfono. Para no perderlos, usá **Descargar copia** (guarda un archivo `.json`) y **Restaurar copia** si cambiás de celu o se borran los datos.

## Cómo está hecha

`index.html` (pantalla) + `remarco-core.js` (cálculo, sin pantalla), sin dependencias, instalable como app (PWA) y con modo sin conexión. Se publica en Cloudflare Workers. Para probarla en tu compu:

```bash
python3 -m http.server 8000
```

### Usarla como módulo en otra app de Conurbia

`remarco-core.js` es un módulo ES con toda la lógica: dólar, precio sugerido, ganancia y margen, estado de cada producto, guardado y copia de seguridad.

```js
import { crearRemarco, fm, pct } from "./remarco-core.js";
const R = crearRemarco({ prefijo: "miapp.remarco." }); // datos separados por app
await R.traerDolares();                                 // MEP, CCL, oficial, blue…
R.agregar({ n: "Yerba 1 kg", m: "ars", a: 2500, p: 3200 });
for (const p of R.S.prods) {
  const nuevo = R.precio(p), e = R.econ(p, nuevo);
  console.log(p.n, R.estado(p), "$" + fm(nuevo), "margen " + pct(e.m));
}
const p = R.S.prods[0]; p.nv = R.precio(p); R.guardarElegidos(); // remarcar
```

Funciones: `precio`, `econ` (costo, comisión, ganancia, margen), `estado` (`rem`, `dia`, `na`), `desglose`, `marcar`, `guardarElegidos`, `agregar`, `texto` (lista para compartir), `copia` / `restaurar`, `traerDolares`, `traerIndices`, `usarDolar`. Ajustes en `R.S`: `margen`, `extra` (comisiones %), `red` (redondeo).

Parte de las apps de [Conurbia](https://apps.conurbia.ar).
