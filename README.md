# Remarco

Calculadora para remarcar precios en Argentina. Cargás el costo de tus productos en dólares y te da el precio sugerido en pesos, con el dólar MEP del día y el margen que elijas.

**Probala:** https://abelg88.github.io/remarco-app/

## Qué hace

- Trae **todos los dólares** (MEP, CCL, oficial, blue, mayorista, cripto, tarjeta) de DolarAPI. Elegís cuál usar con un toque, o lo escribís a mano.
- Muestra **indicadores de referencia** (IPC del último mes, IPC interanual, UVA) de ArgentinaDatos. Son informativos y no vinculantes: no entran en el cálculo.
- Cada producto puede tener el costo **en dólares, en pesos o en ambos** (suma las dos partes).
- Podés cargar el **precio actual de venta** y cada producto te dice si **hay que remarcar** (▲), si queda **sin cambio** o si **baja** (▼). "Marcar remarcado" lo deja como precio actual.
- **Margen** y **redondeo** (a $10, $100 o $1.000) a tu gusto.
- Precio sugerido = (costo USD × dólar + costo $) × (1 + margen).
- **Compartir o copiar la lista** de precios por WhatsApp.

## Todo queda en tu celu

No hay cuentas ni servidor: los productos se guardan en el navegador de tu teléfono. Para no perderlos, usá **Descargar copia** (guarda un archivo `.json`) y **Restaurar copia** si cambiás de celu o se borran los datos.

## Cómo está hecha

Un solo `index.html` sin dependencias, instalable como app (PWA) y con modo sin conexión. Se publica con GitHub Pages. Para probarla en tu compu:

```bash
python3 -m http.server 8000
```

Parte de las apps de [Conurbia](https://apps.conurbia.ar).
