# Logo OBSI: archivos y prompts para Gemini

## Logo actual (cristal azul, diciembre 2026)
| Archivo | Para qué |
|---|---|
| `logo_nuevo.jpeg` | Original que entregó Gemini (con cuadritos pintados de fondo) |
| `obsi-logo-fondo-oscuro.png` | Cristal + "OBSI" en blanco, sin fondo. Para fondos oscuros o azules |
| `obsi-logo-fondo-claro.png` | Cristal + "OBSI" en azul marino, sin fondo. Para fondos claros (documentos, presentaciones blancas) |
| `obsi-isotipo-transparente.png` | Solo el cristal, sin fondo. Para íconos y sellos |
| `obsi-perfil-redes-1080.png` | Foto de perfil para redes (1080×1080, fondo azul noche) |
| `obsi-paleta-de-colores.png` | Paleta de colores, usos y tipografías |
| `../public/marca/obsi-isotipo.webp` | El que usa la web (encabezado, pie, caja final) |
| `../public/marca/favicon-64.png` | Ícono de la pestaña del navegador |
| `../public/marca/apple-touch-icon.png` | Ícono al guardar el sitio en la pantalla de inicio del celular |

**Detalle conocido:** Gemini "pintó" el fondo de cuadritos dentro de la imagen en lugar de dejarla transparente. El fondo de afuera se quitó, pero en los pétalos translúcidos todavía se notan un poco los cuadritos si se ve en grande. En los tamaños de la web casi no se nota.

## Prompt para una versión limpia (recomendado)
Suban `logo_nuevo.jpeg` y pidan:

> Usa exactamente este mismo logo, sin cambiar la forma, los colores ni el texto. Entrégalo sobre un fondo blanco puro y liso (#FFFFFF), sin patrón de cuadritos ni sombras en el fondo. Formato cuadrado 2048×2048, centrado y con margen.

Con un fondo liso, el fondo se quita sin dejar rastros. Si Gemini puede dar un PNG con transparencia real, mejor todavía. Para comprobarlo, ábranlo sobre un fondo negro: no deben aparecer cuadritos.

Variantes que pueden pedir después:
- "Versión plana (sin brillos ni transparencias) en azul rey `#2147D6`, para sellos e íconos pequeños."
- "Versión con la palabra OBSI en blanco, para fondos oscuros."

## Cuando tengan la versión limpia
Guárdenla en esta carpeta y avisen. Se regeneran el isotipo, el ícono de la pestaña y el de celular; las rutas de la web no cambian.

**Importante:** Gemini entrega imágenes de pixeles. Para imprenta (tarjetas, lonas, camisas) pidan a un diseñador que lo vectorice a SVG.

## Versión anterior (nube con "O", ya no se usa)
`obsi-icono-fondo-oscuro-1024.png`, `obsi-icono-fondo-blanco-1024.png` y `obsi-icono-transparente-1024.png` son del logo anterior. Se dejan como referencia y se pueden borrar.
