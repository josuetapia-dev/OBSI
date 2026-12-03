# 007 — El botón de WhatsApp ya no se encima con la etiqueta de Netlify

**Fecha:** 2026-12-02 · **Sprint:** 1 *(confirmar)* · **Módulo:** sitio-web · **Rama:** main

## ¿Qué se implementó?
En el sitio publicado (0bsi.netlify.app), el botón flotante de WhatsApp sube por encima de la etiqueta "Powered by Netlify". El pie deja espacio abajo para que la etiqueta no tape el texto legal.

## ¿Por qué?
En el plan gratis, Netlify agrega a cada página su etiqueta en la esquina inferior derecha. Es el mismo lugar del botón de WhatsApp, y en el celular se tapaban uno al otro. La etiqueta no se puede quitar en ese plan: el propio script de Netlify ignora que el visitante la oculte.

## ¿Para qué?
Que el botón de WhatsApp, la acción principal del sitio, siempre se vea completo y se pueda tocar.

## ¿Por qué se escogió esta forma? (alternativas descartadas)
| Opción | Ventajas | Desventajas | ¿Elegida? |
|---|---|---|---|
| Detectar la etiqueta y subir el botón solo cuando existe | En local y en un plan sin etiqueta, el botón queda en su lugar normal | Depende de cómo marca Netlify su script | ✅ |
| Subir el botón siempre | Más simple | Queda flotando alto sin motivo donde no hay etiqueta | ❌ |
| Esconder la etiqueta con CSS | El sitio se ve limpio | Es saltarse una condición del plan gratis | ❌ |

## ¿Qué hace el código?
- **`Pie.astro`, script:** Netlify inserta `<script data-nf-variant="public">` al final de la página. Si ese elemento existe, se agrega la clase `con-sello-netlify` al `<html>`.
- **`Pie.astro`, estilos:** con esa clase, `.flotante` pasa de `bottom: 22px` a `bottom: 90px`, y `.pie` tiene `padding-bottom: 100px`.

## Archivos creados o modificados
| Archivo | Qué contiene / qué hace |
|---|---|
| `src/components/Pie.astro` | Detección de la etiqueta y nueva posición del botón |

## Conceptos nuevos
- **Inyección de HTML del hosting:** algunos servicios agregan código a tus páginas al servirlas. No aparece en el repositorio, solo en el sitio publicado; se ve con "Ver código fuente" o con `curl`.
- **Clase de estado en `<html>`:** una clase en la raíz para que el CSS de cualquier componente reaccione a una condición, aquí "hay etiqueta de Netlify".

## Cómo probarlo
- En el celular, abrir 0bsi.netlify.app y bajar hasta Servicios. El botón verde queda arriba de la etiqueta, con unos 29 px de separación.
- En local (`npm run dev`) no hay etiqueta y el botón queda en su lugar de siempre.

Verificado en 375 px cargando el script real de Netlify en la página local. La etiqueta ocupa de y 751 a 799 y el botón termina en 722. El build no da errores.

## Supuestos y pendientes
- **SUPUESTO:** que Netlify mantenga `data-nf-variant="public"` en su script. Si lo cambia, el botón vuelve a encimarse; revisar con `curl` el final del HTML publicado.
