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
Subir `dist/` a Netlify, Vercel o GitHub Pages (los tres detectan Astro automáticamente si se conecta el repositorio).

## Dónde cambiar cosas
- Textos, contacto, servicios, equipo y proyectos: `src/data/sitio.ts`
- Colores: inicio de `src/styles/global.css`
- Logo: `public/marca/`
- Logo para mejorar con Gemini: `marca-para-gemini/`

Documentación completa en [docs/README.md](docs/README.md).
