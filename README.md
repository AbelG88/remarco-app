# Remarco

Calculadora para remarcar precios en Argentina. Cargás el costo de tus productos en dólares y te muestra el precio sugerido en pesos, con el dólar MEP del día y el margen que elijas.

**Probala:** https://remarco-app.vercel.app

## Qué hace

- Trae el **dólar MEP** del día (DolarAPI, con ArgentinaDatos de respaldo).
- Muestra la **inflación del último mes** (INDEC, vía ArgentinaDatos).
- **Margen global** editable (por defecto 30 %).
- Lista de productos con costo en USD y **precio sugerido en pesos**.
- Los productos se guardan en Supabase.

## Cómo correrla

```bash
npm install
npm run dev
```

Abrí http://localhost:3000.

Variables de entorno (archivo `.env.local`):

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

Necesita una tabla `products` en Supabase.

## Hecha con

Next.js, React, Tailwind y Supabase. Desplegada en Vercel.

Parte de las apps de [Conurbia](https://apps.conurbia.ar).
