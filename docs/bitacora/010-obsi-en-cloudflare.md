# 010 — El sitio de OBSI se publica en Cloudflare

**Fecha:** 2026-12-03 · **Sprint:** 1 *(confirmar)* · **Módulo:** sitio-web · **Rama:** main · **Decisión:** [ADR-003](../decisiones/ADR-003-cloudflare-en-lugar-de-netlify.md)

## ¿Qué se implementó?
El sitio queda listo para publicarse en Cloudflare, en **https://obsi.0bsi.workers.dev**, conectado al repositorio de GitHub: cada `git push` a `main` lo vuelve a publicar.

## ¿Por qué?
Netlify se quedó sin créditos y no deja actualizar el sitio hasta el 14 de diciembre. Cloudflare no usa créditos para sitios estáticos ([ADR-003](../decisiones/ADR-003-cloudflare-en-lugar-de-netlify.md)).

## ¿Para qué?
Poder publicar cambios cuando se necesiten, empezando por el enlace a la versión final de Gaya ([bitácora 009](009-enlace-a-gaya-en-cloudflare.md)).

## ¿Qué hace el código?
- **`wrangler.jsonc`:** configuración de Cloudflare.
  - `name: "obsi"` es el nombre del Worker. Con el subdominio de la cuenta (`0bsi`) da la dirección `obsi.0bsi.workers.dev`, y **debe coincidir** con el nombre que se le pone en el panel.
  - `assets.directory: "./dist"` le dice qué carpeta subir.
  - No hay archivo `main`: es un Worker solo de archivos estáticos.
- **En Cloudflare,** con cada push corre `npm run build` (Astro genera `dist/`) y luego `npx wrangler deploy` (sube `dist/`).
- **`astro.config.mjs`:** `site` es la dirección nueva.
- **`.gitignore`:** se ignora `.wrangler/`, la caché que crea wrangler al usarlo en local.

## Archivos creados o modificados
| Archivo | Qué contiene / qué hace |
|---|---|
| `wrangler.jsonc` | **Nuevo.** Configuración de Cloudflare |
| `astro.config.mjs` | `site: 'https://obsi.0bsi.workers.dev'` |
| `.gitignore` | `.wrangler/` |
| `README.md`, `docs/modulos/sitio-web.md`, `ADR-003` | Cómo se publica ahora |

## Conceptos nuevos
- **Wrangler:** la herramienta de línea de comandos de Cloudflare para Workers. `wrangler deploy` publica y `wrangler deploy --dry-run` revisa la configuración sin publicar nada.
- **`compatibility_date`:** la fecha que fija cómo se comporta el entorno de Cloudflare, para que una actualización suya no cambie el sitio sin aviso.

## Cómo probarlo
1. `npm run build` y luego `npx wrangler deploy --dry-run`: debe decir *"Read 15 files from the assets directory … dist"* y terminar sin publicar.
2. Ya publicado: abrir https://obsi.0bsi.workers.dev, ir a Proyectos y presionar "Conoce el proyecto"; debe abrir la página de Gaya en Cloudflare.

Verificado: el build pasa y `wrangler deploy --dry-run` (wrangler 4.170.0) lee los 15 archivos de `dist/` sin errores.

## Supuestos y pendientes
- **En Netlify:** detener los deploys automáticos de `0bsi` (*Deploys → Lock to stop auto publishing*). El sitio viejo puede seguir en línea o borrarse, porque no está impreso en ninguna tarjeta.
- **Por decidir:** borrar `netlify.toml` cuando ya no se use Netlify para OBSI.
- **Pendiente:** la lógica de `Pie.astro` para la etiqueta de Netlify ([bitácora 007](007-boton-whatsapp-sobre-etiqueta-netlify.md)) ya no hace nada en Cloudflare. Se puede quitar más adelante.
