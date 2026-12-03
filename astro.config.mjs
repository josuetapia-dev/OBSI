// Configuración de Astro para el sitio de OBSI.
// Es un sitio estático: `npm run build` genera HTML/CSS/JS en dist/.
import { defineConfig } from 'astro/config';

export default defineConfig({
  // El sitio se publica en Cloudflare (wrangler.jsonc). Antes estaba en 0bsi.netlify.app.
  site: 'https://obsi.0bsi.workers.dev',
});
