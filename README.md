# Remarco

Calculadora para remarcar precios en Argentina. Cargás el costo de tus productos en dólares y te da el precio sugerido en pesos, con el dólar MEP del día y el margen que elijas.

**Probala:** https://abelg88.github.io/remarco-app/

## Qué hace

- Trae el **dólar MEP** del día (DolarAPI). Si no hay conexión, lo escribís a mano.
- Muestra la **inflación del último mes** (INDEC, vía ArgentinaDatos).
- **Margen** y **redondeo** (a $10, $100 o $1.000) a tu gusto.
- Precio sugerido = costo × dólar MEP × (1 + margen).
- **Compartir o copiar la lista** de precios por WhatsApp.

## Todo queda en tu celu

No hay cuentas ni servidor: los productos se guardan en el navegador de tu teléfono. Para no perderlos, usá **Descargar copia** (guarda un archivo `.json`) y **Restaurar copia** si cambiás de celu o se borran los datos.

## Cómo está hecha

Un solo `index.html` sin dependencias, instalable como app (PWA) y con modo sin conexión. Se publica con GitHub Pages. Para probarla en tu compu:

```bash
python3 -m http.server 8000
```

Parte de las apps de [Conurbia](https://apps.conurbia.ar).
