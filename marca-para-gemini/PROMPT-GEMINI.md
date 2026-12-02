# Logo OBSI: archivos y prompt para Gemini

## Archivos
| Archivo | Para qué |
|---|---|
| `obsi-icono-fondo-oscuro-1024.png` | **Este es el que conviene subir a Gemini** (se ven mejor los brillos) |
| `obsi-icono-fondo-blanco-1024.png` | Para ver cómo queda en fondo claro |
| `obsi-icono-transparente-1024.png` | Sin fondo, para usar donde sea |
| `../public/marca/obsi-icono.svg` | Versión vectorial (la que usa la web) |
| `../public/marca/obsi-logo-horizontal.svg` | Isotipo + palabra OBSI |

Pueden subir también la foto de la tarjeta de presentación como referencia del estilo 3D que ya tenían.

## Prompt sugerido (copiar y pegar)

> Mejora este logo manteniendo exactamente la misma idea: una forma orgánica tipo nube con una letra "O" gruesa al centro. Hazlo con acabado 3D suave y brillante, como gel o vidrio translúcido, con reflejos de luz en la parte superior izquierda y una sombra suave debajo. Colores: la nube en azul rey `#2147D6` con degradado hacia `#4D74F0` en las luces y `#11236E` en las sombras; la "O" en blanco con un ligero tono azul claro `#C9D6FC`. Puedes agregar un brillo sutil cian `#3EE0F0` en los bordes. Fondo azul muy oscuro `#060B1F`. Estilo moderno, limpio, de empresa de tecnología. Sin texto, centrado, formato cuadrado 1024×1024.

Variantes que pueden pedir después:
- "La misma versión pero con fondo transparente / fondo blanco."
- "Versión plana (sin 3D) en un solo color azul `#2147D6`, para sellos e íconos pequeños."
- "Versión horizontal con la palabra OBSI a la derecha en una tipografía ancha y geométrica, en blanco."

## Cuando tengan el logo nuevo
1. Guárdenlo en `public/marca/` (por ejemplo `obsi-icono.png`).
2. En `src/components/Logo.astro` y `src/components/Llamado.astro`, cambien `/marca/obsi-icono.svg` por la ruta nueva.
3. Para el ícono de la pestaña del navegador (`src/layouts/Base.astro`) conviene una versión plana y simple, porque se ve muy chica.

**Importante:** Gemini entrega PNG. Para imprenta (tarjetas, lonas, camisas) pidan a un diseñador o usen una herramienta para vectorizar el resultado final a SVG.
