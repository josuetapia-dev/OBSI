# OBSI — Sitio web

Sitio de presentación de OBSI, hecho con [Astro](https://astro.build). Tecnología hecha en Veracruz.

## Arrancar
```bash
npm install
npm run dev       # http://localhost:4321
```

## Publicar
```bash
npm run build     # genera la carpeta dist/
```
Se publica en **Cloudflare** (https://obsi.0bsi.workers.dev): con cada `git push` a `main`, Cloudflare corre `npm run build` y `npx wrangler deploy`, que sube `dist/`. La configuración está en `wrangler.jsonc`.

## Dónde cambiar cosas
- Textos, contacto, servicios, equipo y proyectos: `src/data/sitio.ts`
- Colores: inicio de `src/styles/global.css`
- Logo: `public/marca/`
- Logo para mejorar con Gemini: `marca-para-gemini/`

Documentación completa en [docs/README.md](docs/README.md).
