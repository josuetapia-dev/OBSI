# 001 — Sitio inicial de OBSI con Astro

**Fecha:** 2026-12-01 · **Sprint:** 1 *(confirmar)* · **Módulo:** sitio-web · **Rama:** sin git todavía

## ¿Qué se implementó?
La primera versión del sitio de OBSI: una sola página con encabezado fijo, portada animada, servicios,
cómo trabajamos, proyectos, equipo, preguntas frecuentes, llamado final y pie con botón flotante de WhatsApp.
También el isotipo de OBSI (la nube con la "O") recoloreado a la paleta azul rey, en SVG y en PNG para Gemini.

## ¿Por qué?
OBSI necesitaba presencia en internet con la misma estructura que deltatasker.com, pero con su identidad:
el azul rey de la camisa del equipo en lugar del morado de la referencia.

## ¿Para qué?
Para que un cliente entienda en segundos qué hace OBSI y escriba por WhatsApp con un clic.
Cada botón de "Cotizar" abre WhatsApp con un mensaje ya escrito según el servicio.

## ¿Por qué se escogió esta forma? (alternativas descartadas)
| Opción | Ventajas | Desventajas | ¿Elegida? |
|---|---|---|---|
| Astro | Rápido, HTML estático, componentes, poco JS | Menos conocido que React | ✅ |
| Next.js | Muy popular | Más pesado para un sitio de contenido | ❌ |
| HTML sin framework | Simple | Difícil de mantener; el equipo pidió framework | ❌ |

Detalle en [ADR-001](../decisiones/ADR-001-astro-como-framework.md).

Otra decisión: **los textos viven en `src/data/sitio.ts`** y no dentro de cada componente.
Así, cambiar un número de WhatsApp o un servicio se hace en un solo archivo sin tocar el diseño.

## ¿Qué hace el código?
1. `src/pages/index.astro` acomoda las secciones en orden.
2. Cada sección (`src/components/*.astro`) lee sus textos de `src/data/sitio.ts` y tiene sus estilos dentro.
3. `src/styles/global.css` define la paleta como variables (`--azul-600`, `--acento`…) y piezas comunes (`.boton`, `.vidrio`, `.etiqueta`).
4. `src/scripts/aparecer.ts` hace que los elementos con `.aparecer` entren suavemente al hacer scroll.
5. `npm run build` convierte todo en HTML/CSS/JS estático en `dist/`.

```mermaid
flowchart TD
  sitio[data/sitio.ts] --> C[Componentes]
  css[styles/global.css] --> C
  C --> I[pages/index.astro]
  I --> B[layouts/Base.astro<br/>head, fuentes, script]
  B --> D[dist/index.html]
```

Detalle del menú de celular: el encabezado usa `backdrop-filter` (efecto vidrio). Esa propiedad hace que
un hijo con `position: fixed` se posicione respecto al encabezado y no a la pantalla. Por eso el menú
tiene `height: calc(100dvh - 76px)` en lugar de `bottom: 0`. Se descubrió probando en vista de celular.

## Archivos creados o modificados
| Archivo | Qué contiene / qué hace |
|---|---|
| `package.json`, `astro.config.mjs` | Proyecto Astro y scripts `dev`, `build`, `preview` |
| `src/pages/index.astro` | Página de inicio: orden de las secciones |
| `src/layouts/Base.astro` | `<head>`, fuentes de Google, ícono, script de aparición |
| `src/styles/global.css` | Paleta, tipografía, botones, tarjetas de vidrio, animación de aparición |
| `src/scripts/aparecer.ts` | Aparición al hacer scroll con IntersectionObserver |
| `src/data/sitio.ts` | Todos los textos y datos de contacto |
| `src/components/Encabezado.astro` | Menú fijo + menú de celular |
| `src/components/Portada.astro` | Hero con franjas de luz animadas solo con CSS |
| `src/components/Servicios.astro` | 4 servicios + franja "a la medida" |
| `src/components/Proceso.astro` | 3 pasos |
| `src/components/Proyectos.astro` | Portafolio con maquetas de relleno |
| `src/components/Equipo.astro` | Tarjetas con foto recortada en forma de nube |
| `src/components/Preguntas.astro` | Acordeón con `<details>` |
| `src/components/Llamado.astro` | Llamado final a la acción |
| `src/components/Pie.astro` | Pie de página + botón flotante de WhatsApp |
| `src/components/Logo.astro`, `Icono.astro` | Logo e íconos SVG reutilizables |
| `public/marca/obsi-icono.svg` | Isotipo en azul rey |
| `public/marca/obsi-logo-horizontal.svg` | Isotipo + palabra OBSI |
| `marca-para-gemini/` | PNG del logo y prompt para mejorarlo con Gemini |
| `.claude/launch.json` | Configuración para levantar la vista previa desde Claude |

## Conceptos nuevos
- **Componente de Astro (`.astro`):** archivo con dos partes. Arriba, entre `---`, código que corre al construir el sitio (importar datos, calcular). Abajo, el HTML y un `<style>` que solo afecta a ese componente.
- **Estilos con alcance (scoped):** el `<style>` de un componente Astro no se "escapa" a otros. Para estilizar algo que viene de otro componente (como el `<svg>` de `Icono`) se usa `:global(svg)`.
- **Variables CSS (tokens):** `--azul-600: #2147D6` se define una vez y se usa como `var(--azul-600)`. Cambiar el color de marca es cambiar una línea.
- **Efecto vidrio:** fondo semitransparente + `backdrop-filter: blur()` que desenfoca lo de atrás.
- **clip-path con forma propia:** las fotos del equipo se recortan con la misma forma de la nube del logo, definida una sola vez como `<clipPath>` en SVG.
- **Enlace de WhatsApp:** `https://wa.me/<número>?text=<mensaje>` abre el chat con el mensaje ya escrito. El texto se codifica con `encodeURIComponent` para que acentos y espacios viajen bien en la URL.
- **`prefers-reduced-motion`:** preferencia del sistema operativo para quien se marea con animaciones; el sitio las apaga si está activa.

## Cómo probarlo
```bash
npm install
npm run dev        # abre http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/ para revisarlo como en producción
```
Revisión hecha: vista de escritorio (800 px) y celular (375 px), menú de celular (abre, cierra y lleva a la sección),
botones de WhatsApp con mensaje, acordeón de preguntas, build de producción sin errores y sin scroll horizontal.

## Supuestos y pendientes
- `SUPUESTO` Número de WhatsApp, correo, teléfono y redes son de relleno (`src/data/sitio.ts`).
- `SUPUESTO` Dominio `obsi.mx` en `astro.config.mjs`.
- `SUPUESTO` Proyectos y equipo son de relleno; faltan nombres, roles, fotos e imágenes reales.
- `SUPUESTO` El acento es cian `#3EE0F0`; el verde del logo anterior se dejó fuera.
- Pendiente: logo mejorado con Gemini y reemplazarlo en `public/marca/`.
- Pendiente: aviso de privacidad (obligatorio en México si se recaban datos personales).
- Pendiente: no se probó en Safari/iPhone real ni en Firefox.
