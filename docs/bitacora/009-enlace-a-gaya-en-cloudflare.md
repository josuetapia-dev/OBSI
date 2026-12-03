# 009 — "Conoce el proyecto" lleva a Gaya en Cloudflare

**Fecha:** 2026-12-03 · **Sprint:** 1 *(confirmar)* · **Módulo:** sitio-web · **Rama:** main · **Decisión:** [ADR-003](../decisiones/ADR-003-cloudflare-en-lugar-de-netlify.md)

## ¿Qué se implementó?
- En la sección de Proyectos, el botón **"Conoce el proyecto"** de Gaya Calidad ahora lleva a https://gayacalidad.0bsi.workers.dev/, la versión final de la página, ya en Cloudflare.
- Se agregó `.node-version` con `24`, para cuando OBSI también se publique en Cloudflare.

## ¿Por qué?
Netlify se quedó sin créditos y la versión final de la página de Gaya no se podía subir. Se publicó en Cloudflare con un QR nuevo ([ADR-003](../decisiones/ADR-003-cloudflare-en-lugar-de-netlify.md)). Si el enlace siguiera apuntando a Netlify, el sitio de OBSI llevaría a la versión anterior, sin los productos de regalo.

## ¿Para qué?
Que quien visite el sitio de OBSI vea la versión final de Gaya Calidad.

## ¿Qué hace el código?
- `src/data/sitio.ts`: el campo `enlace` del proyecto Gaya Calidad tiene la dirección nueva. El componente `Proyectos.astro` no cambió, porque lee el enlace de los datos.
- `.node-version`: Cloudflare lee este archivo para saber qué versión de Node usar al construir. Astro 7 pide Node 22.23 o más nuevo.

## Archivos creados o modificados
| Archivo | Qué contiene / qué hace |
|---|---|
| `src/data/sitio.ts` | Enlace nuevo a Gaya Calidad |
| `.node-version` | **Nuevo.** Node 24 para el build en Cloudflare |
| `docs/decisiones/ADR-003-cloudflare-en-lugar-de-netlify.md` | **Nuevo.** La decisión de cambiar de hosting |

## Conceptos nuevos
- **`.node-version`:** archivo de una línea que les dice a los servicios de build (y a herramientas como `fnm` o `nvm`) qué versión de Node usar.
- **Subdominio de Workers:** cada cuenta de Cloudflare tiene uno (`<algo>.workers.dev`). Aquí se cambió a `0bsi`, y cada sitio queda como `<nombre>.0bsi.workers.dev`.

## Cómo probarlo
- Con `npm run build`, `dist/index.html` debe contener `https://gayacalidad.0bsi.workers.dev/`.
- En el sitio, ir a Proyectos y presionar "Conoce el proyecto": abre la página de Gaya con la vela y el extracto.

Verificado: el build pasa y el enlace aparece en `dist/index.html`.

## Supuestos y pendientes
- **Este cambio se verá en `0bsi.netlify.app` hasta el 14 de diciembre,** cuando se renueven los créditos, o cuando OBSI ya esté en Cloudflare.
- **Pendiente:** mover OBSI a Cloudflare y luego:
  - detener los deploys automáticos de `0bsi` en Netlify;
  - cambiar `site` en `astro.config.mjs`.
- **Pendiente (14 de diciembre):** redirección de `gayacalidad.netlify.app` a la dirección nueva, para las tarjetas ya impresas.
