// Configuración de Astro para el sitio de OBSI.
// Es un sitio estático: `npm run build` genera HTML/CSS/JS en dist/ listo para Netlify, Vercel o GitHub Pages.
import { defineConfig } from 'astro/config';

export default defineConfig({
  // El sitio se publica en Netlify. SUPUESTO: el subdominio exacto (obsi.netlify.app) se confirma al crear el sitio.
  site: 'https://obsi.netlify.app',
});
