# ADR-002 — GSAP para animaciones y DiceBear para avatares

**Fecha:** 2026-12-01 · **Estado:** Aceptada

## Contexto
El equipo pidió animaciones al bajar por cada sección ("como cortinas y demás") y avatares de una librería
en lugar de ilustraciones dibujadas a mano. El sitio es estático (Astro) y debe seguir cargando rápido.

## Opciones consideradas
### Animaciones
- **GSAP + ScrollTrigger + SplitText** ✅: estándar de la industria para animaciones al hacer scroll; desde 2025
  todos sus plugins son gratuitos, incluso para uso comercial. SplitText parte los títulos en líneas para el
  efecto "cortina" del texto. Pesa ~121 KB sin comprimir (~45 KB comprimido).
- **CSS + IntersectionObserver** (lo que había): ligero, pero las cortinas, telones, escalonados y el scrub
  ligado al scroll se vuelven mucho código a mano.
- **Motion One / AOS**: más ligeras, pero sin partir texto en líneas ni línea de tiempo tan completa.

### Avatares
- **DiceBear, estilo Notionists** ✅: librería de avatares con estilo de línea profesional (tipo Notion),
  licencia **CC0** (uso libre sin atribución). Se genera al construir el sitio: el navegador no carga la librería.
- **Avataaars / Personas / Micah**: más coloridos pero con licencias que piden atribución o con estilos más caricaturescos.
- **Ilustraciones a mano en SVG** (lo que había): el equipo prefirió una librería.

## Decisión
GSAP para todas las animaciones y DiceBear (Notionists) para los avatares.

## Consecuencias
- Cualquier elemento se anima agregando `data-anim="…"` en el HTML; la lógica vive solo en `src/scripts/animaciones.ts`.
- Con "reducir movimiento" activo en el sistema, solo hay desvanecimientos (accesibilidad).
- Cambiar un avatar es cambiar números en `sitio.ts` (variantes de cabello, ropa, boca, lentes, barba).
- Se agregan 3 dependencias: `gsap`, `@dicebear/core`, `@dicebear/collection`.
