# DE AGRO — Sitio web

Next.js 16 (App Router) + Tailwind CSS v4. Construido siguiendo el
`Sistema Comercial DE AGRO 1.0` y la `Identidad Visual De Agro`.

## Correr en local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Antes de publicar en producción

Estos son datos de ejemplo / placeholder que hay que reemplazar:

- **`src/lib/data/site.ts`** — número real de WhatsApp Business, dominio,
  teléfono, correo y redes sociales.
- **`src/lib/data/marcas.ts`** — está vacío a propósito (el Sistema Comercial
  prohíbe inventar alianzas). Agregar solo las marcas reales con logo en
  `public/brand/marcas/`.
- **`src/lib/data/productos.ts`** — catálogo de ejemplo con productos
  genéricos representativos. Reemplazar por el portafolio real verificado
  (nombres comerciales, registros ICA, presentaciones, precios).
- **`.env.local`** (copiar de `.env.example`) — IDs de Google Analytics y
  Meta Pixel para activar el tracking.
- **`SITE.url`** en `site.ts` — dominio real, para que `sitemap.ts`,
  `robots.ts` y Open Graph generen URLs correctas.

## Estructura de contenido

Todo el contenido editorial vive en `src/lib/data/` como TypeScript tipado:
`categorias.ts`, `soluciones.ts`, `productos.ts`, `marcas.ts`, `confianza.ts`.
Esto permite reemplazarlo más adelante por un CMS real sin tocar los
componentes de UI — solo cambiaría de dónde vienen los datos.

## Sistema de marca

Los tokens de color y tipografía están en `src/app/globals.css` (`@theme`),
extraídos del PDF de identidad visual:

| Token | Hex | Uso |
| --- | --- | --- |
| `cream` | `#FBF8EF` | Fondo |
| `forest` | `#17341B` | Texto / tinta |
| `brand-green` | `#186F22` | Color primario |
| `lime` | `#6CAA2E` | Acento |
| `gold` | `#E8C546` | Acento decorativo (subrayado del logo) |

Tipografías: Poppins/Montserrat para títulos, Open Sans para texto — vía
`next/font/google` en `src/app/layout.tsx`.

## WhatsApp y analítica

- `src/lib/whatsapp.ts` construye enlaces `wa.me` con contexto precargado
  (regla del Sistema Comercial: nunca abrir WhatsApp en blanco).
- `src/lib/analytics.ts` centraliza el tracking de eventos (`whatsapp_click`,
  `product_inquiry_click`, `contact_form_submit`). Actívalo definiendo
  `NEXT_PUBLIC_GA_ID` y/o `NEXT_PUBLIC_META_PIXEL_ID`.

## Deploy

El proyecto es estándar de Next.js — despliega igual en Vercel, o cualquier
plataforma que soporte Node. `npm run build && npm run start` para producción.
