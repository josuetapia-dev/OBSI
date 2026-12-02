/**
 * Animaciones del sitio con GSAP (ScrollTrigger + SplitText).
 * Responsabilidad: animar la portada al cargar y cada sección al entrar en pantalla.
 * Lo carga src/layouts/Base.astro. Reemplaza al antiguo aparecer.ts.
 *
 * Cómo se usa desde el HTML: se marca un elemento con data-anim="<tipo>".
 *   titulo      → el texto sube línea por línea desde una máscara (efecto "cortina" del texto)
 *   subir       → aparece subiendo y desvaneciéndose
 *   cortina     → se descubre de abajo hacia arriba con clip-path (tarjetas)
 *   escalonado  → igual que cortina, pero para cada hijo directo, uno tras otro
 *   telon       → un panel azul barre la imagen y la deja al descubierto
 *   abrir       → se abre desde el centro hacia los lados (caja del llamado final)
 *   intro       → elementos de la portada; los anima la línea de tiempo inicial
 *
 * Accesibilidad: si el visitante pidió "reducir movimiento" (en Windows: Configuración → Accesibilidad →
 * Efectos visuales → Efectos de animación desactivado), el <head> pone .anim-suave y aquí solo se hacen
 * desvanecimientos, sin desplazamientos, cortinas ni parallax (el movimiento es lo que puede marear).
 * Para ver las animaciones completas aun con esa opción: agregar ?movimiento=completo a la URL.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const raiz = document.documentElement;

if (raiz.classList.contains('anim')) {
  // Avisamos al <head> que el script sí cargó, para que no quite las animaciones por seguridad.
  raiz.classList.add('anim-listo');
  if (raiz.classList.contains('anim-suave')) {
    iniciarSuave();
  } else {
    // Esperamos las fuentes: SplitText necesita medir las líneas con la fuente final.
    document.fonts.ready.then(iniciar);
  }
}

/** Versión para "reducir movimiento": todo aparece con un desvanecimiento, nada se desplaza. */
function iniciarSuave() {
  document.querySelectorAll<HTMLElement>('[data-anim]').forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'none', scrollTrigger: alEntrar(el) });
  });
}

/**
 * Configuración común: la animación corre una vez cuando el elemento entra al 85% de la pantalla.
 * Es "function" y no "const" a propósito: las funciones se pueden usar desde antes de su línea,
 * y iniciarSuave() la llama al cargar, antes de llegar aquí (con const daba ReferenceError).
 */
function alEntrar(trigger: Element, extra: ScrollTrigger.Vars = {}): ScrollTrigger.Vars {
  return { trigger, start: 'top 85%', once: true, ...extra };
}

function iniciar() {
  animarPortada();

  // ---------- Títulos: líneas que suben desde una máscara ----------
  document.querySelectorAll<HTMLElement>('[data-anim="titulo"]').forEach((el) => {
    gsap.set(el, { autoAlpha: 1 });
    const partido = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'linea-mascara' });
    gsap.from(partido.lines, {
      yPercent: 110,
      duration: 0.9,
      ease: 'power4.out',
      stagger: 0.12,
      scrollTrigger: alEntrar(el),
    });
  });

  // ---------- Subir y aparecer ----------
  document.querySelectorAll<HTMLElement>('[data-anim="subir"]').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 36 },
      { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: alEntrar(el) },
    );
  });

  // ---------- Cortina: se descubre de abajo hacia arriba ----------
  // Se anima clip-path y no transform, porque las tarjetas ya usan transform en su efecto hover.
  const cortina = (objetivos: Element | Element[], trigger: Element, stagger = 0) =>
    gsap.fromTo(
      objetivos,
      { autoAlpha: 0, clipPath: 'inset(100% 0% 0% 0% round 20px)' },
      {
        autoAlpha: 1,
        clipPath: 'inset(0% 0% 0% 0% round 20px)',
        duration: 1,
        ease: 'power4.inOut',
        stagger,
        scrollTrigger: alEntrar(trigger),
        // al terminar se borra el clip-path para no recortar sombras ni el hover
        clearProps: 'clipPath',
      },
    );

  document.querySelectorAll<HTMLElement>('[data-anim="cortina"]').forEach((el) => cortina(el, el));

  document.querySelectorAll<HTMLElement>('[data-anim="escalonado"]').forEach((grupo) => {
    gsap.set(grupo, { autoAlpha: 1 });
    cortina(Array.from(grupo.children), grupo, 0.14);
  });

  // ---------- Telón: un panel azul barre la imagen ----------
  document.querySelectorAll<HTMLElement>('[data-anim="telon"]').forEach((el, i) => {
    const panel = document.createElement('div');
    panel.className = 'telon';
    el.appendChild(panel);
    const contenido = el.querySelectorAll('img');
    gsap.set(el, { autoAlpha: 1 });
    gsap.set(contenido, { autoAlpha: 0 });

    gsap
      .timeline({ scrollTrigger: alEntrar(el), delay: (i % 3) * 0.12 })
      .to(panel, { scaleX: 1, duration: 0.55, ease: 'power3.in' })
      .set(contenido, { autoAlpha: 1 })
      .set(panel, { transformOrigin: 'right' })
      .to(panel, { scaleX: 0, duration: 0.65, ease: 'power3.out' })
      .from(contenido, { scale: 1.12, duration: 1.1, ease: 'power3.out' }, '<');
  });

  // ---------- Abrir desde el centro (caja del llamado final) ----------
  document.querySelectorAll<HTMLElement>('[data-anim="abrir"]').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 1, clipPath: 'inset(0% 48% 0% 48% round 32px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 32px)',
        duration: 1.2,
        ease: 'expo.inOut',
        scrollTrigger: alEntrar(el, { start: 'top 80%' }),
      },
    );
  });

  // ---------- Avatares del equipo: aparecen con un pequeño rebote ----------
  document.querySelectorAll<HTMLElement>('[data-anim-avatar]').forEach((el) => {
    gsap.from(el, {
      scale: 0.4,
      rotate: -12,
      duration: 1,
      ease: 'back.out(2)',
      delay: 0.35,
      scrollTrigger: alEntrar(el),
    });
  });

  // ---------- Línea de progreso de "Cómo trabajamos": se llena mientras bajas ----------
  document.querySelectorAll<HTMLElement>('[data-anim-progreso]').forEach((linea) => {
    gsap.fromTo(
      linea,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: linea.parentElement, start: 'top 80%', end: 'bottom 55%', scrub: 0.6 },
      },
    );
  });

  // Las imágenes cambian la altura de la página al cargar: recalculamos dónde empieza cada animación.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/** Línea de tiempo de la portada al cargar + parallax del fondo al hacer scroll. */
function animarPortada() {
  const portada = document.querySelector<HTMLElement>('.portada');
  if (!portada) return;

  const titulo = portada.querySelector<HTMLElement>('h1');
  const elementos = portada.querySelectorAll<HTMLElement>('[data-anim="intro"]');
  gsap.set(elementos, { autoAlpha: 1 });

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  // Los resplandores tienen una animación CSS sobre transform; aquí solo se anima su opacidad para no pelear con ella.
  tl.from(portada.querySelector('.halo'), { scale: 0.5, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0)
    .from(portada.querySelectorAll('.resplandor'), { autoAlpha: 0, duration: 2, stagger: 0.3, ease: 'power2.out' }, 0.2);

  if (titulo) {
    const partido = SplitText.create(titulo, { type: 'lines', mask: 'lines', linesClass: 'linea-mascara' });
    tl.from(partido.lines, { yPercent: 115, duration: 1.1, stagger: 0.14 }, 0.15);
  }
  tl.from(portada.querySelector('.etiqueta'), { y: -20, autoAlpha: 0, duration: 0.7 }, 0.1)
    .from(portada.querySelector('.bajada'), { y: 24, autoAlpha: 0, duration: 0.9 }, 0.55)
    .from(portada.querySelectorAll('.acciones > *'), { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 0.7)
    .from(portada.querySelectorAll('.cifras li'), { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.85);

  // Parallax: el fondo baja más lento que la página y el contenido se desvanece al salir.
  const scrub = { trigger: portada, start: 'top top', end: 'bottom top', scrub: true };
  gsap.to(portada.querySelector('.fondo'), { yPercent: 22, ease: 'none', scrollTrigger: scrub });
  gsap.to(portada.querySelector('.contenido'), { y: -80, autoAlpha: 0.15, ease: 'none', scrollTrigger: scrub });
}
