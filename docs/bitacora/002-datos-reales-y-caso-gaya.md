# 002 — Datos reales del equipo y caso Gaya Calidad

**Fecha:** 2026-12-01 · **Sprint:** 1 *(confirmar)* · **Módulo:** sitio-web · **Rama:** sin git todavía

## ¿Qué se implementó?
- Contacto real: WhatsApp **782 166 3819** y correo **contacto.obsi@gmail.com**.
- Equipo real con nombre, puesto y descripción de cada integrante.
- La sección Proyectos dejó de mostrar ejemplos inventados. Ahora presenta **Gaya Calidad** como caso destacado:
  cliente, reto, solución, tecnologías, capturas (tablero, celular, tableta y panel web) y enlace a su página pública.
- Llamado "Tu proyecto puede ser el siguiente", con un mensaje de WhatsApp que menciona Gaya.
- Las redes sociales sin enlace ya no se muestran en el pie (antes eran íconos que no llevaban a ningún lado).
- Configuración para publicar en Netlify (`netlify.toml`).

## ¿Por qué?
Un portafolio con proyectos inventados resta confianza; un caso real con capturas es la mejor prueba
de lo que OBSI sabe hacer. Los datos de contacto de relleno impedían publicar el sitio.

## ¿Para qué?
Para que el sitio ya pueda publicarse: cada botón de WhatsApp llega al número del equipo y el visitante
ve un sistema real hecho por OBSI.

## ¿Por qué se escogió esta forma? (alternativas descartadas)
| Opción | Ventajas | Desventajas | ¿Elegida? |
|---|---|---|---|
| Caso destacado (texto + capturas) | Cuenta la historia completa: reto, solución y resultado | Ocupa más espacio | ✅ |
| Rejilla de tarjetas pequeñas | Compacta | Con un solo proyecto se ve vacía | ❌ |
| Dejar ejemplos de relleno junto a Gaya | Se ve "más lleno" | Sería presentar trabajo que no existe | ❌ |

Las capturas se convirtieron de PNG a **WebP**: pasaron de 100–900 KB a 4–29 KB cada una, sin pérdida visible.

## ¿Qué hace el código?
1. `src/data/sitio.ts` → `proyectos` ahora guarda por proyecto: cliente, estado, reto, puntos, tecnologías, logo, imagen principal, imagen de celular y galería.
2. `Proyectos.astro` recorre esa lista y arma, por cada uno, dos columnas: texto a la izquierda y capturas a la derecha.
   El celular se monta sobre la pantalla con `position: absolute`. En celular las columnas se apilan y las capturas van primero (`order: -1`).
3. `Equipo.astro` calcula las iniciales con nombre + apellido paterno (la penúltima palabra del nombre completo).
4. `Pie.astro` filtra las redes cuyo enlace es `'#'`.

## Archivos creados o modificados
| Archivo | Qué contiene / qué hace |
|---|---|
| `src/data/sitio.ts` | Contacto real, equipo real, proyecto Gaya Calidad |
| `src/components/Proyectos.astro` | Rehecho como caso destacado |
| `src/components/Equipo.astro` | Iniciales con apellido paterno |
| `src/components/Pie.astro` | Oculta redes sin enlace |
| `astro.config.mjs` | Dominio de Netlify |
| `netlify.toml` | Comando de build y carpeta a publicar |
| `public/proyectos/gaya/*.webp` | Capturas y logo de Gaya (tomados de `C:/dev/gaya/gaya-vainilla/docs/`) |

## Conceptos nuevos
- **WebP:** formato de imagen de Google que pesa mucho menos que PNG o JPG con la misma calidad. Todos los navegadores actuales lo soportan.
- **`loading="lazy"`:** el navegador descarga la imagen solo cuando el usuario se acerca a ella al hacer scroll; la primera pantalla carga más rápido.
- **`width`/`height` en `<img>`:** aunque luego CSS cambie el tamaño, le dicen al navegador la proporción para reservar el espacio y evitar que la página "brinque" al cargar.
- **`netlify.toml`:** archivo que Netlify lee al conectar el repositorio para saber qué comando correr y qué carpeta publicar.
- **Formato de wa.me:** número con código de país y sin `+` ni espacios: `52` + 10 dígitos → `527821663819`.

## Cómo probarlo
```bash
npm run dev     # revisar #proyectos y #equipo
npm run build   # debe terminar sin errores
```
Revisado en 1280 px y 375 px: el caso Gaya se acomoda en dos columnas y en una; las iniciales salen JP, AC y ÁA;
12 botones de WhatsApp apuntan al número real; sin scroll horizontal; build sin errores.

## Supuestos y pendientes
- `SUPUESTO` Subdominio `obsi.netlify.app`: se confirma al crear el sitio en Netlify (si está ocupado, cambiar `astro.config.mjs`).
- `SUPUESTO` Gaya Vainilla y Especias está de acuerdo en aparecer con su nombre y logo en el portafolio de OBSI.
- `SUPUESTO` El enlace "Conoce el proyecto" lleva a `https://gayacalidad.netlify.app/` (la página de presentación del proyecto).
- Pendiente: logo final de OBSI.
- Pendiente: fotos del equipo y redes sociales.
- Pendiente: aviso de privacidad.
