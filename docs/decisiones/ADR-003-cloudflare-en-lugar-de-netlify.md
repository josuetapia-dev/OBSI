# ADR-003 — Cloudflare en lugar de Netlify para publicar los sitios

**Fecha:** 2026-12-03 · **Estado:** Aceptada · [Bitácora 009](../bitacora/009-enlace-a-gaya-en-cloudflare.md)

## Contexto
- Los sitios de OBSI (`0bsi.netlify.app`) y la página de Gaya Calidad (`gayacalidad.netlify.app`) estaban en la misma cuenta gratis de Netlify.
- Netlify cobra con créditos: el plan gratis da 300 al mes y cada deploy de producción gasta 15. Con 17 deploys en el mes, la cuenta se quedó sin créditos y los deploys se pausaron hasta el 14 de diciembre.
- La página de Gaya tiene un QR impreso para la integradora del 4 de diciembre y necesitaba la versión final.

## Opciones consideradas
| Opción | Ventajas | Desventajas |
|---|---|---|
| Pagar Netlify Personal ($9 USD/mes, 1,000 créditos) | Se conservan las direcciones | Pago mensual; los créditos se pueden volver a acabar |
| Vercel, plan gratis | Muy popular | Solo para uso personal, no comercial |
| GitHub Pages | Gratis | Sus reglas son ambiguas para sitios de empresa |
| **Cloudflare (Workers con archivos estáticos)** | Gratis, sin créditos; Cloudflare no cobra las visitas a sitios estáticos | Cambian las direcciones; su panel confunde (Pages ahora se crea desde Workers) |

## Decisión
- Los sitios se publican en **Cloudflare**, en el subdominio de la cuenta **`0bsi.workers.dev`**.
- **Gaya Calidad:** ya está en https://gayacalidad.0bsi.workers.dev/, con su QR nuevo.
- **OBSI:** https://obsi.0bsi.workers.dev, conectado al repositorio de GitHub (*Create application → From Git repository*), con `wrangler.jsonc` y `.node-version` (Node 24). Ver [bitácora 010](../bitacora/010-obsi-en-cloudflare.md).

## Consecuencias
- Publicar ya no depende de créditos.
- `gayacalidad.netlify.app` **no se borra**: las tarjetas que ya se imprimieron apuntan ahí. Cuando se renueven los créditos se le pondrá una redirección.
- En Netlify hay que detener los deploys automáticos de `0bsi` (*Lock to stop auto publishing*) para que cada push no gaste créditos. `netlify.toml` se puede borrar cuando ya no se use Netlify.
- La lógica de `Pie.astro` que sube el botón de WhatsApp sobre la etiqueta de Netlify ([bitácora 007](../bitacora/007-boton-whatsapp-sobre-etiqueta-netlify.md)) solo se activa si existe esa etiqueta, así que en Cloudflare no estorba.
- **Para los próximos QR:** usar un dominio propio, para poder cambiar de hosting sin reimprimir.
