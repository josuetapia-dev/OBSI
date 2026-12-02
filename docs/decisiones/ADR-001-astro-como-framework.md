# ADR-001 — Astro como framework del sitio

**Fecha:** 2026-12-01 · **Estado:** Aceptada

## Contexto
El equipo pidió usar un framework para la web de OBSI. El sitio es de presentación de la empresa
(una página con secciones, como deltatasker.com): casi todo es contenido que no cambia mientras el
visitante lo ve. Lo importante es que cargue rápido, aparezca bien en Google y sea fácil de publicar
y de mantener entre varios desarrolladores.

## Opciones consideradas
### Astro
- ✅ Genera HTML estático: carga muy rápido y es fácil de encontrar en Google.
- ✅ Solo manda JavaScript al navegador donde hace falta (el menú del celular, la animación al hacer scroll).
- ✅ Se publica gratis en Netlify, Vercel o GitHub Pages.
- ✅ Permite meter componentes de React, Vue o Svelte más adelante si se necesitan.
- ❌ Si en el futuro el sitio se vuelve una aplicación con usuarios y sesiones, Next.js resolvería más cosas desde el inicio.

### Next.js (React)
- ✅ Muy conocido y con mucho ecosistema.
- ❌ Para un sitio de contenido manda más JavaScript del necesario y su configuración es más pesada.

### HTML, CSS y JS sin framework
- ✅ Lo más simple.
- ❌ Sin componentes: repetir encabezados o tarjetas a mano se vuelve difícil de mantener. Además, el equipo pidió un framework.

## Decisión
**Astro**, porque el sitio es de contenido y Astro está hecho justo para eso: rápido por defecto, con
componentes reutilizables y sin JavaScript de más.

## Consecuencias
- Cada sección es un componente `.astro` en `src/components/`.
- Los textos y datos van separados en `src/data/sitio.ts`.
- Si más adelante se necesita una parte interactiva grande (por ejemplo, un cotizador), se agrega como
  componente de React con `npx astro add react` sin rehacer el sitio.
