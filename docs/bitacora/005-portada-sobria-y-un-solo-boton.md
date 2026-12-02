# 005 — Portada más sobria y un solo botón protagonista

**Fecha:** 2026-12-01 · **Sprint:** 1 *(confirmar)* · **Módulo:** sitio-web · **Rama:** sin git todavía

## ¿Qué se implementó?
Ajustes a partir de una revisión de diseño (retroalimentación de Gemini que el equipo aceptó):
1. **Un solo botón protagonista en la portada:** "Platiquemos por WhatsApp" pasó de verde a **azul rey**, con el ícono de WhatsApp como pista.
2. **"Contacto" discreto** en la barra superior: contorno fino translúcido que lleva a la caja final (`#contacto`), en lugar del botón verde "Escríbenos".
3. **Botón flotante de WhatsApp** oculto mientras se ve la portada; aparece al bajar y se esconde al volver arriba.
4. **Fondo de la portada:** se quitaron los trazos diagonales tipo láser y quedaron dos resplandores radiales que flotan despacio, más la cuadrícula tenue.
5. Caja final: el botón de WhatsApp es **blanco** sobre el azul; el menú del celular usa el botón azul rey.

## ¿Por qué?
- En la primera pantalla había 3 botones verdes al mismo tiempo: dividían la atención y se percibían insistentes.
- Los trazos cruzaban justo detrás del titular, ensuciaban la lectura y daban un aire "gaming" genérico.
- El equipo se presentará con guayabera azul rey y pantalón caqui: el sitio debe sentirse sobrio y elegante, con el azul rey como protagonista.

## ¿Para qué?
Que el ojo vaya directo al titular y a una sola acción, y que el sitio se vea serio, coherente con la vestimenta del equipo y con su lema "Tecnología hecha en Veracruz".

## ¿Por qué se escogió esta forma? (alternativas descartadas)
| Opción | Ventajas | Desventajas | ¿Elegida? |
|---|---|---|---|
| Quitar los trazos y dejar resplandores radiales | Fondo sobrio, el titular gana presencia | Menos "llamativo" | ✅ |
| Solo bajar la opacidad de los trazos | Cambio mínimo | Seguían cruzando el titular | ❌ |
| Botones principales en azul rey; verde solo en el flotante | Coherente con la marca; el verde del flotante ayuda a reconocer WhatsApp | El flotante sigue siendo verde | ✅ |
| Todo en verde WhatsApp | Se reconoce al instante | Compite con la marca y satura | ❌ |

## ¿Qué hace el código?
- `Portada.astro`: `.resplandor.r1` y `.r2` son círculos con `radial-gradient` muy desenfocados (`filter: blur(70px)`) que se mueven despacio con una animación CSS.
- `Encabezado.astro`: el botón de escritorio es `.boton-contorno` y apunta a `#contacto`.
- `Llamado.astro`: la sección tiene `id="contacto"`; el botón es `.boton-claro` (blanco).
- `Pie.astro`: un `IntersectionObserver` vigila `.portada`; si se ve menos del 15%, agrega `.visible` al botón flotante (que por defecto está oculto con `opacity`, `visibility` y un pequeño `translateY`).
- `global.css`: nuevos estilos `.boton-contorno` y `.boton-claro`; `.boton-whatsapp` queda reservado.
- `animaciones.ts`: la entrada de la portada anima los resplandores en vez de las franjas.

## Archivos creados o modificados
| Archivo | Qué contiene / qué hace |
|---|---|
| `src/components/Portada.astro` | Botón azul rey; resplandores en lugar de trazos |
| `src/components/Encabezado.astro` | "Contacto" con contorno; botón azul en el menú del celular |
| `src/components/Llamado.astro` | `id="contacto"`, botón blanco |
| `src/components/Pie.astro` | Botón flotante que aparece al salir de la portada |
| `src/styles/global.css` | `.boton-contorno`, `.boton-claro` |
| `src/scripts/animaciones.ts` | Animación de entrada de los resplandores |

## Conceptos nuevos
- **Jerarquía visual:** en cada pantalla debe haber una acción principal clara; si varias compiten con el mismo color fuerte, ninguna destaca.
- **`filter: blur()`:** desenfoca un elemento completo; con un degradado radial crea manchas de luz suaves.
- **`visibility` además de `opacity`:** con `opacity: 0` el botón seguiría recibiendo clics y el foco del teclado; `visibility: hidden` lo saca de ambos mientras está oculto.

## Cómo probarlo
`npm run dev` (o `?movimiento=completo` si Windows tiene las animaciones desactivadas):
- En la portada no hay ningún botón verde; solo el azul "Platiquemos por WhatsApp" y "Ver servicios".
- Al bajar a Servicios aparece el botón flotante; al volver arriba desaparece.
- "Contacto" lleva a la caja final.

Revisado en escritorio y en 375 px, sin scroll horizontal; build sin errores.

## Supuestos y pendientes
- Pendiente: logo final, aviso de privacidad, redes sociales.
