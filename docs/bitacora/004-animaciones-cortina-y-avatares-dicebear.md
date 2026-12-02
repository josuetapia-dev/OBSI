# 004 — Animaciones tipo cortina, avatares DiceBear y menos espacio entre secciones

**Fecha:** 2026-12-01 · **Sprint:** 1 *(confirmar)* · **Módulo:** sitio-web · **Rama:** sin git todavía

## ¿Qué se implementó?
1. **Avatares de librería:** los avatares dibujados a mano se reemplazaron por avatares de **DiceBear** (estilo Notionists, CC0).
2. **Menos espacio entre secciones:** el relleno de cada sección pasó de hasta 140 px a hasta 80 px
   (entre Equipo y Preguntas había ~280 px vacíos; ahora ~150 px en escritorio y ~100 px en celular).
3. **Animaciones al hacer scroll con GSAP:**
   - Portada: al cargar, el título sube línea por línea, luego el texto, los botones y las cifras; al bajar, parallax del fondo.
   - Títulos de sección: cada línea sube desde una máscara (cortina del texto).
   - Tarjetas (servicios, equipo, preguntas, pasos): se descubren de abajo hacia arriba, una tras otra.
   - Capturas de Gaya: un **telón azul** las barre y las deja al descubierto con un leve zoom.
   - Caja final: se **abre desde el centro** hacia los lados.
   - Cómo trabajamos: una línea de progreso se llena conforme bajas.
   - Avatares: entran con un pequeño rebote.

Detalle en [ADR-002](../decisiones/ADR-002-gsap-y-dicebear.md).

## ¿Por qué?
El equipo pidió avatares de una librería, menos espacio vacío y animaciones "como cortinas" al bajar.

## ¿Para qué?
Que el sitio se sienta moderno y vivo, como la referencia, sin sacrificar velocidad ni accesibilidad.

## ¿Por qué se escogió esta forma? (alternativas descartadas)
| Opción | Ventajas | Desventajas | ¿Elegida? |
|---|---|---|---|
| GSAP con `data-anim` en el HTML | Toda la lógica en un archivo; agregar una animación es poner un atributo | ~45 KB comprimidos | ✅ |
| Seguir con CSS + IntersectionObserver | Cero dependencias | Telones, escalonados y scrub serían mucho código a mano | ❌ |
| Animar `transform` en las tarjetas | Más común | Las tarjetas ya usan `transform` en el hover: la transición CSS "pelea" con GSAP y se ve lento | ❌ (se anima `clip-path`) |

## ¿Qué hace el código?
```mermaid
flowchart TD
  head["&lt;head&gt; script inline"] -->|pone .anim y, si aplica, .anim-suave| css["global.css<br/>[data-anim] oculto"]
  head -->|6 s sin respuesta → quita .anim| css
  js[animaciones.ts] -->|pone .anim-listo| head
  js -->|anim-suave| suave[solo desvanecimientos]
  js -->|normal| fuentes[espera fuentes] --> todo[portada + cortinas + telones + scrub]
```
1. Un script pequeño en el `<head>` pone la clase `.anim` antes de pintar la página. Con ella, todo lo que tenga
   `data-anim` empieza oculto y no "parpadea".
2. `animaciones.ts` busca cada `data-anim` y le aplica su animación con ScrollTrigger (se dispara una vez al entrar al 85% de la pantalla).
3. Si el sistema tiene "reducir movimiento", se usa `.anim-suave`: solo desvanecimientos.
4. Si el script no carga en 6 s, se quita `.anim` y todo se ve normal (nada queda oculto para siempre).
5. Los avatares se generan **al construir** el sitio en `Equipo.astro` con `createAvatar(...).toDataUri()`.

## Errores encontrados al probar
- **Todo oculto en modo suave:** `iniciarSuave()` usaba `alEntrar`, que era un `const` declarado más abajo.
  En JavaScript un `const` no existe antes de su línea ("zona muerta temporal"). Se cambió a `function`.
- **El respaldo de 2.5 s se adelantaba:** en modo desarrollo el script tarda ~3.3 s; se subió a 6 s.
- **Las franjas de la portada no se animaban con `scaleX`:** ya tienen una animación CSS sobre `transform`, que
  gana sobre GSAP. Se animó su opacidad en su lugar.

## Archivos creados o modificados
| Archivo | Qué contiene / qué hace |
|---|---|
| `src/scripts/animaciones.ts` | **Nuevo.** Todas las animaciones (reemplaza a `aparecer.ts`, que se borró) |
| `src/layouts/Base.astro` | Script inline que activa `.anim` / `.anim-suave` y el respaldo de 6 s |
| `src/styles/global.css` | Menos relleno por sección; estilos de `[data-anim]`, `.telon`, `.linea-mascara` |
| `src/components/*.astro` | Atributos `data-anim`; sin `transition` de opacidad que pelee con GSAP |
| `src/components/Proceso.astro` | Línea de progreso |
| `src/components/Equipo.astro` | Avatares con DiceBear generados al construir |
| `src/data/sitio.ts` | `avatar: { cabello, ropa, boca, lentes?, barba? }` por integrante |
| `public/equipo/` | **Borrada** (eran los SVG dibujados a mano) |
| `package.json` | `gsap`, `@dicebear/core`, `@dicebear/collection` |

## Conceptos nuevos
- **ScrollTrigger:** plugin de GSAP que dispara o controla una animación según la posición del scroll.
- **Scrub:** la animación avanza y retrocede "pegada" al scroll (la línea de progreso), en vez de correr sola.
- **SplitText con máscara:** parte un texto en líneas y envuelve cada una en una caja que recorta; al mover la línea hacia arriba desde abajo de esa caja, parece que sale de detrás de una cortina.
- **clip-path `inset()`:** recorta un elemento como un rectángulo con márgenes; animar de `inset(100% 0 0 0)` a `inset(0)` lo descubre de abajo hacia arriba.
- **Zona muerta temporal (TDZ):** un `let`/`const` no se puede usar antes de su línea, aunque esté en el mismo archivo. Las `function` sí.
- **prefers-reduced-motion:** preferencia del sistema operativo (en Windows, "Efectos de animación" desactivado) que pide menos movimiento.
- **Data URI:** una imagen escrita dentro del propio `src` (`data:image/svg+xml;...`), sin archivo aparte.

## Cómo probarlo
```bash
npm run dev
```
- Abrir `http://localhost:4321/?movimiento=completo` para ver las animaciones completas aunque Windows tenga
  las animaciones desactivadas.
- Abrir `http://localhost:4321/` para ver el comportamiento real según la configuración del sistema.

Revisado: en 1280 px y 375 px las 31 animaciones terminan en su estado final (nada queda oculto), sin scroll horizontal;
modo suave muestra todo; build sin errores. **No se pudo ver la fluidez a velocidad real** porque el navegador de
pruebas estaba en segundo plano (frena las animaciones); falta que el equipo lo vea en su navegador.

## Supuestos y pendientes
- Pendiente: que el equipo revise la velocidad y la intensidad de las animaciones en su navegador.
- Pendiente: logo final, aviso de privacidad, redes sociales.
