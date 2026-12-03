# Módulo: Sitio web

## Para qué sirve
Presentar a OBSI a clientes potenciales: qué hace, cómo trabaja y quiénes son. La meta es que escriban
por WhatsApp. La estructura está inspirada en deltatasker.com, con la paleta azul rey de OBSI.

## Pantallas
Una sola página (`src/pages/index.astro`) con estas secciones en orden:

| Sección | Componente | Ancla |
|---|---|---|
| Encabezado fijo + menú | `Encabezado.astro` | — |
| Portada | `Portada.astro` | `#contenido` |
| Servicios | `Servicios.astro` | `#servicios` |
| Cómo trabajamos | `Proceso.astro` | `#proceso` |
| Proyectos | `Proyectos.astro` | `#proyectos` |
| Equipo | `Equipo.astro` | `#equipo` |
| Preguntas frecuentes | `Preguntas.astro` | `#preguntas` |
| Llamado final | `Llamado.astro` | — |
| Pie + botón flotante de WhatsApp | `Pie.astro` | — |

Piezas compartidas: `Logo.astro`, `Icono.astro`, `layouts/Base.astro`, `styles/global.css`, `scripts/animaciones.ts`.

## Flujo completo
```mermaid
flowchart LR
  datos[src/data/sitio.ts<br/>textos y contacto] --> comp[Componentes .astro]
  estilos[global.css<br/>paleta y botones] --> comp
  comp --> pagina[pages/index.astro]
  pagina -->|npm run build| dist[dist/ HTML estático]
  dist -->|npx wrangler deploy| hosting[Cloudflare<br/>obsi.0bsi.workers.dev]
```

## Cómo cambiar cosas comunes
- **Número de WhatsApp, correo o redes:** `src/data/sitio.ts` → `contacto`.
- **Servicios, pasos, proyectos, equipo, preguntas:** `src/data/sitio.ts`.
- **Avatar de un integrante:** en `sitio.ts`, cambiar los números de `avatar` (cabello, ropa, boca, lentes, barba). Son variantes del estilo Notionists de DiceBear: https://www.dicebear.com/styles/notionists/
- **Animar algo nuevo:** agregarle `data-anim="subir"` (o `titulo`, `cortina`, `escalonado`, `telon`, `abrir`). La lista y qué hace cada uno está al inicio de `src/scripts/animaciones.ts`.
- **Ver las animaciones completas con Windows en "reducir movimiento":** abrir el sitio con `?movimiento=completo`.
- **Agregar un proyecto:** crear `public/proyectos/<nombre>/` con capturas en `.webp` y agregar un objeto a `proyectos` en `sitio.ts`, copiando la forma del de Gaya Calidad (cliente, reto, puntos, tecnologías, imágenes, enlace).
- **Redes sociales:** poner el enlace en `contacto.redes`; las que sigan con `'#'` no se muestran.
- **Publicar:** hacer `git push` a `main`. Cloudflare lo construye y lo publica en https://obsi.0bsi.workers.dev (configuración en `wrangler.jsonc`; el nombre del Worker debe coincidir con el del panel). Cada push es un build; el plan gratis permite muchos, pero conviene juntar cambios.
- **Colores:** variables al inicio de `src/styles/global.css`.
- **Logo:** el isotipo es `public/marca/obsi-isotipo.webp` (sin fondo). Para cambiarlo, reemplazar ese archivo y `favicon-64.png` / `apple-touch-icon.png`. Si cambia la proporción, ajustar `442 / 486` en `Logo.astro`. Ver `marca-para-gemini/PROMPT-GEMINI.md`.

## Paleta
| Nombre | Color | Uso |
|---|---|---|
| azul-950 | `#060B1F` | Fondo general |
| azul-900 | `#0A1640` | Fondos de sección |
| azul-800 | `#11236E` | Degradados oscuros |
| azul-700 | `#1A34A8` | Degradados |
| **azul-600** | `#2147D6` | **Color de marca (la camisa)**, botones |
| azul-400 | `#4D74F0` | Hover, brillos |
| azul-200 | `#C9D6FC` | Texto claro sobre azul |
| acento | `#3EE0F0` | Detalles y palabras resaltadas |

## Patrones de diseño
- **Separar datos de presentación:** los componentes no tienen textos fijos, los leen de `sitio.ts`.
- **Componentes:** cada sección es independiente y se puede mover o quitar desde `index.astro`.
- **Mejora progresiva:** sin JavaScript todo se ve; el JS solo agrega el menú del celular y las animaciones (si no carga en 6 s, se desactivan solas).
- **Animaciones declarativas:** el HTML dice *qué* se anima (`data-anim`) y `animaciones.ts` decide *cómo*.

## Historial
- [001 — Sitio inicial de OBSI con Astro](../bitacora/001-sitio-inicial-astro.md)
- [002 — Datos reales del equipo y caso Gaya Calidad](../bitacora/002-datos-reales-y-caso-gaya.md)
- [003 — Avatares ilustrados del equipo](../bitacora/003-avatares-ilustrados-equipo.md)
- [004 — Animaciones tipo cortina, avatares DiceBear y menos espacio](../bitacora/004-animaciones-cortina-y-avatares-dicebear.md)
- [005 — Portada más sobria y un solo botón protagonista](../bitacora/005-portada-sobria-y-un-solo-boton.md)
- [006 — Recargar la página vuelve al inicio](../bitacora/006-recargar-vuelve-al-inicio.md)
- [007 — El botón de WhatsApp ya no se encima con la etiqueta de Netlify](../bitacora/007-boton-whatsapp-sobre-etiqueta-netlify.md)
- [008 — Logo nuevo: cristal azul](../bitacora/008-logo-nuevo-cristal-azul.md)
- [009 — "Conoce el proyecto" lleva a Gaya en Cloudflare](../bitacora/009-enlace-a-gaya-en-cloudflare.md)
- [010 — El sitio de OBSI se publica en Cloudflare](../bitacora/010-obsi-en-cloudflare.md)
