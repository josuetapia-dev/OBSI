# 006 — Recargar la página vuelve al inicio

**Fecha:** 2026-12-01 · **Sprint:** 1 *(confirmar)* · **Módulo:** sitio-web · **Rama:** sin git todavía

## ¿Qué se implementó?
Al recargar, la página siempre empieza arriba, en la portada.

## ¿Por qué?
Al recargar, el sitio aparecía a media página. Había dos causas:
1. **Restauración del scroll:** por defecto, el navegador recuerda dónde estabas y te regresa ahí al recargar.
2. **Anclas en la URL:** al usar el menú, la URL cambia a `/#equipo`, `/#servicios`… y al recargar el navegador salta a esa sección.

En una página de presentación con animación de entrada en la portada, conviene empezar siempre arriba.

## ¿Para qué?
Que al recargar (o al presentar el sitio frente a un jurado) se vea primero la portada con su animación.

## ¿Por qué se escogió esta forma? (alternativas descartadas)
| Opción | Ventajas | Desventajas | ¿Elegida? |
|---|---|---|---|
| `scrollRestoration = 'manual'` + quitar el ancla **solo al recargar** | Recargar → inicio; un enlace compartido `#proyectos` sigue funcionando | — | ✅ |
| Quitar siempre el ancla | Más simple | Los enlaces compartidos a una sección dejarían de funcionar | ❌ |
| Que el menú no cambie la URL | Evita la causa 2 | Requiere interceptar cada clic; no resuelve la causa 1 | ❌ |

## ¿Qué hace el código?
En `src/layouts/Base.astro`, un script en línea en el `<head>` corre antes de pintar la página:
1. `history.scrollRestoration = 'manual'` le dice al navegador que no restaure la posición del scroll.
2. `performance.getEntriesByType('navigation')[0].type` dice cómo se llegó a la página: `'navigate'` (enlace o URL escrita) o `'reload'` (recarga).
3. Si es `'reload'` y la URL trae ancla, `history.replaceState` la quita sin recargar.

## Archivos creados o modificados
| Archivo | Qué contiene / qué hace |
|---|---|
| `src/layouts/Base.astro` | Script de restauración del scroll |

## Conceptos nuevos
- **`history.scrollRestoration`:** controla si el navegador recuerda la posición del scroll al recargar o volver atrás (`auto`) o no (`manual`).
- **Navigation Timing (`performance.getEntriesByType('navigation')`):** información de cómo se cargó la página, incluido si fue una recarga.
- **`history.replaceState`:** cambia la URL que se ve en la barra sin recargar ni agregar una entrada al historial.

## Cómo probarlo
1. Bajar a media página y recargar → empieza arriba.
2. Clic en "Equipo" en el menú (URL `/#equipo`) y recargar → empieza arriba y la URL queda sin ancla.
3. Abrir `http://localhost:4321/#proyectos` en una pestaña nueva → lleva a Proyectos.

Los tres casos se verificaron en el navegador (scroll 1500 → 0, 4021 → 0, y Proyectos queda bajo el encabezado).

## Supuestos y pendientes
Ninguno nuevo.
