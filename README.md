# DE AGRO — Hub de automatización

Este repositorio es la base técnica de DE AGRO, centro de soluciones agrícolas
en Medellín. La idea no es solo tener una página web: es ir acumulando aquí,
de forma ordenada, las automatizaciones que soportan la operación completa del
negocio — comercial, proveedores, logística, facturación y contabilidad — a
medida que se van construyendo.

## Fase 1 (en curso): sitio web comercial

**[`/web`](./web)** — Next.js + Tailwind, construido sobre dos documentos base:

- `Identidad Visual De Agro` — logo, paleta de color, tipografías.
- `Sistema Comercial DE AGRO 1.0` — arquitectura del sitio, guion de home,
  reglas de copy, integración con WhatsApp/Meta Ads/Google y métricas de éxito.

El enfoque del sitio es **asesoría y acompañamiento**, no un catálogo de venta.
El catálogo existe (`/productos`) pero es un insumo, no el centro de la
experiencia — el usuario entra por su necesidad ("¿qué necesitas resolver?"),
no por una pared de productos.

Ver [`web/README.md`](./web/README.md) para cómo correr el proyecto, editar
contenido y qué falta completar con datos reales antes de publicar (número de
WhatsApp, dominio, marcas aliadas, catálogo verificado, Meta Pixel).

## Roadmap de automatización

El plan es que este repositorio crezca por fases, cada una desacoplada de las
demás:

| Fase | Automatización | Estado |
| --- | --- | --- |
| 1 | Sitio web comercial (asesoría + catálogo) | En construcción |
| 2 | Integración Meta Ads (campañas, pixel, catálogo dinámico) | Planeado |
| 3 | Gestión de proveedores e insumos | Planeado |
| 4 | Logística / transporte | Planeado |
| 5 | Facturación | Planeado |
| 6 | Contabilidad | Planeado |

Cuando una fase arranque, debería vivir en su propia carpeta en la raíz del
repositorio (p. ej. `/proveedores`, `/facturacion`) con su propio README,
igual que `/web`. Esto mantiene cada automatización independiente y evita que
el repositorio se vuelva un monolito difícil de mantener.

## Meta Ads

El sitio ya deja los puntos de integración listos (`src/lib/analytics.ts`,
`AnalyticsScripts`, CTAs de WhatsApp con tracking) para conectar Meta Pixel y
medir clics, conversaciones y conversiones tal como pide el Sistema Comercial
1.0. La conexión real a una cuenta publicitaria de Meta Business (crear
campañas, catálogos de producto, audiencias) requiere autorizar el acceso a
esa cuenta — cuando quieras avanzar en esa fase, se hace desde aquí mismo.
