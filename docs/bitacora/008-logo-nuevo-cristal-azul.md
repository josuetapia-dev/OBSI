# 008 — Logo nuevo: cristal azul

**Fecha:** 2026-12-02 · **Sprint:** 1 *(confirmar)* · **Módulo:** sitio-web · **Rama:** main

## ¿Qué se implementó?
El sitio usa el logo nuevo que hizo el equipo con Gemini, un cristal azul facetado, en lugar de la nube con la "O". Aparece en:
- el encabezado y el pie, junto a la palabra OBSI;
- la caja final ("Empecemos con una plática");
- el ícono de la pestaña del navegador;
- el ícono al guardar el sitio en la pantalla del celular.

## ¿Por qué?
Era el pendiente desde la bitácora 001: el logo de la web era provisional hasta que llegara la versión final.

## ¿Para qué?
Que la marca del sitio sea la misma que usará el equipo en todo lo demás.

## ¿Por qué se escogió esta forma? (alternativas descartadas)
| Opción | Ventajas | Desventajas | ¿Elegida? |
|---|---|---|---|
| Usar solo el cristal y escribir "OBSI" como texto blanco | Se lee sobre el fondo oscuro; la palabra se ve nítida en cualquier tamaño | No es la imagen completa del logo | ✅ |
| Usar la imagen completa (cristal + "OBSI") | Idéntica al original | El texto es azul marino y no se lee sobre el fondo azul oscuro del sitio | ❌ |
| Esperar una versión limpia de Gemini | Sin rastros de cuadritos | Retrasa el cambio; en los tamaños de la web casi no se nota | ❌ (por ahora) |

## ¿Qué hace el código?
- **Quitar el fondo:** el archivo de Gemini es un JPEG sin transparencia; los cuadritos grises y blancos están pintados en la imagen. Un script de un solo uso (no está en el repositorio) hace esto:
  1. Marca como fondo los pixeles grises o blancos sin color que tocan el borde de la imagen, y también los huecos de las letras.
  2. Borra las manchas sueltas.
  3. Suaviza la orilla.
  4. Recorta el cristal y el logo completo.
- **`Logo.astro`:** usa `/marca/obsi-isotipo.webp`. El ancho se calcula con la proporción del cristal (442:486) para que no se deforme.
- **`Llamado.astro`:** el mismo isotipo a 87×96.
- **`Base.astro`:** `favicon-64.png` como ícono de la pestaña y `apple-touch-icon.png` (con fondo azul oscuro) para iPhone.

## Archivos creados o modificados
| Archivo | Qué contiene / qué hace |
|---|---|
| `public/marca/obsi-isotipo.webp` | Cristal sin fondo (29 KB) |
| `public/marca/favicon-64.png`, `apple-touch-icon.png` | Íconos de pestaña y de celular |
| `public/marca/obsi-icono.svg`, `obsi-logo-horizontal.svg` | **Borrados** (logo anterior) |
| `src/components/Logo.astro`, `Llamado.astro`, `src/layouts/Base.astro` | Rutas al logo nuevo |
| `marca-para-gemini/obsi-isotipo-transparente.png`, `obsi-logo-completo-transparente.png` | Versiones sin fondo para el equipo |
| `marca-para-gemini/PROMPT-GEMINI.md` | Qué archivo usar para qué, y el prompt para pedir una versión limpia |

## Conceptos nuevos
- **Transparencia falsa:** algunas IA dibujan el patrón de cuadritos en lugar de guardar transparencia real (canal alfa). Para notarlo, abrir la imagen sobre un fondo negro: si se ven los cuadritos, son falsos.
- **Canal alfa:** el cuarto valor de cada pixel (además de rojo, verde y azul), que dice qué tan opaco es. Los JPEG no lo tienen; los PNG y WebP sí.
- **Isotipo:** la parte gráfica del logo, sin texto.

## Cómo probarlo
`npm run dev`: el cristal aparece en el encabezado, en el pie y en la caja final, y en la pestaña del navegador.

Verificado en el navegador: las 3 imágenes cargan con sus tamaños (35×38, 87×96, 40×44) y los dos íconos responden 200. El build no da errores.

## Supuestos y pendientes
- **Pendiente:** pedir a Gemini el logo sobre un fondo blanco liso (el prompt está en `marca-para-gemini/PROMPT-GEMINI.md`). Así se quita el rastro de cuadritos de los pétalos translúcidos, que se nota en tamaños grandes.
- **Pendiente:** versión vectorial (SVG) para imprenta.
