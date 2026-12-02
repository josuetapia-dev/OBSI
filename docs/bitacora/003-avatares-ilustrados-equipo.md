# 003 — Avatares ilustrados del equipo

**Fecha:** 2026-12-01 · **Sprint:** 1 *(confirmar)* · **Módulo:** sitio-web · **Rama:** sin git todavía

## ¿Qué se implementó?
Tres avatares ilustrados en SVG para la sección Equipo, uno por integrante, en lugar de fotos reales.
Estilo vectorial semi-plano (no Pixar), con polo azul rey `#2147D6` y fondo con los azules de la paleta.

## ¿Por qué?
El equipo decidió no usar sus fotos y pidió perfiles animados profesionales. También descartó el estilo Pixar.

## ¿Para qué?
Para que la sección Equipo tenga rostros sin mostrar fotos personales, y que los tres se vean iguales en estilo.

## ¿Por qué se escogió esta forma? (alternativas descartadas)
| Opción | Ventajas | Desventajas | ¿Elegida? |
|---|---|---|---|
| SVG dibujado a mano | Pesa ~3 KB, nítido a cualquier tamaño, mismo estilo exacto en los tres, se edita como código | Menos detalle que una ilustración generada | ✅ |
| Imágenes generadas con IA (Gemini) | Más detalle | Difícil que los tres salgan con el mismo estilo; PNG pesado | ❌ por ahora |
| Solo iniciales | Cero trabajo | Se ve impersonal | ❌ |

Si después generan avatares con Gemini, basta con guardarlos en `public/equipo/` y cambiar la ruta en `foto`.

## ¿Qué hace el código?
1. `public/equipo/josue.svg`, `andrey.svg` y `angel.svg` comparten la misma base (fondo, polo, cara, ojos, boca).
   Cambian el tono de piel, el cabello y los detalles (lentes para Andrey, barba ligera para Ángel).
2. En `src/data/sitio.ts`, cada integrante apunta a su avatar en `foto`.
3. `Equipo.astro` muestra la imagen recortada con la forma de nube del logo y le da un `transform: scale(1.2)`
   centrado en la cara, porque el recorte de nube quita las orillas.

## Archivos creados o modificados
| Archivo | Qué contiene / qué hace |
|---|---|
| `public/equipo/josue.svg` | Avatar: cabello negro ondulado |
| `public/equipo/andrey.svg` | Avatar: cabello corto con raya y lentes |
| `public/equipo/angel.svg` | Avatar: cabello rizado arriba y barba ligera |
| `src/data/sitio.ts` | Rutas de los avatares |
| `src/components/Equipo.astro` | Avatar más grande (172 px), zoom a la cara, texto alternativo |

## Conceptos nuevos
- **SVG como ilustración:** un dibujo hecho de formas (círculos, elipses, curvas `path`) escritas como texto. Por eso pesa poco y no se pixelea.
- **`transform-origin`:** el punto desde el que se aplica un `scale`. Con `50% 40%` el zoom se acerca a la cara y no al centro exacto de la imagen.
- **Texto alternativo (`alt`):** lo leen los lectores de pantalla. Dice "Avatar ilustrado de…" para no dar a entender que es una foto.

## Cómo probarlo
`npm run dev` → sección Equipo. Revisado en 1280 px y 375 px; build sin errores; los tres SVG se copian a `dist/equipo/`.

## Supuestos y pendientes
- `SUPUESTO` Los rasgos de cada avatar (cabello, lentes, barba) son ilustrativos; si alguien quiere otro peinado o accesorio, se ajusta en su SVG.
