/**
 * Contenido del sitio de OBSI en un solo lugar.
 * Responsabilidad: guardar textos y datos (contacto, servicios, equipo, proyectos, preguntas)
 * para que los componentes solo se encarguen de cómo se ven.
 * Lo usan todos los componentes de src/components/.
 *
 * Todo lo marcado como SUPUESTO es un dato de relleno que el equipo debe confirmar.
 */

export const contacto = {
  // Formato internacional sin "+" ni espacios: 52 (México) + 10 dígitos.
  whatsapp: '527821663819',
  correo: 'contacto.obsi@gmail.com',
  telefonoVisible: '782 166 3819',
  ciudad: 'Veracruz, México',
  // SUPUESTO: redes sociales por definir; con '#' el ícono aparece pero no lleva a ningún lado.
  redes: {
    instagram: '#',
    facebook: '#',
    linkedin: '#',
    github: '#',
  },
};

/** Arma el enlace de WhatsApp con un mensaje inicial ya escrito. */
export function enlaceWhatsApp(mensaje = 'Hola OBSI, quiero platicar sobre un proyecto.') {
  return `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const servicios = [
  {
    id: 'apps',
    icono: 'movil',
    titulo: 'Apps móviles',
    resumen: 'Aplicaciones para Android e iOS que tus clientes y tu equipo usan todos los días.',
    puntos: ['Android e iOS con una sola base de código', 'Notificaciones, pagos y mapas', 'Publicación en las tiendas'],
  },
  {
    id: 'web',
    icono: 'web',
    titulo: 'Sistemas web',
    resumen: 'Paneles, portales y plataformas a la medida para operar tu negocio desde el navegador.',
    puntos: ['Paneles administrativos', 'Portales para clientes', 'Sitios rápidos y fáciles de encontrar'],
  },
  {
    id: 'automatizacion',
    icono: 'engranes',
    titulo: 'Automatización',
    resumen: 'Quitamos el trabajo repetitivo: reportes, formularios, hojas de cálculo y procesos manuales.',
    puntos: ['Integración entre sistemas', 'Reportes automáticos', 'Bots y flujos con IA'],
  },
  {
    id: 'medida',
    icono: 'codigo',
    titulo: 'Software a la medida',
    resumen: '¿Tu proceso no cabe en un software genérico? Lo diseñamos y lo construimos contigo.',
    puntos: ['Análisis de tu operación', 'Diseño de la solución', 'Soporte después de entregar'],
  },
];

export const pasos = [
  {
    titulo: 'Platicamos',
    texto: 'Nos cuentas tu idea o el problema de tu negocio por WhatsApp, llamada o en persona.',
  },
  {
    titulo: 'Diseñamos y construimos',
    texto: 'Te proponemos la solución, la diseñamos contigo y la desarrollamos en entregas cortas que puedes ver.',
  },
  {
    titulo: 'Lanzamos y acompañamos',
    texto: 'La ponemos en marcha, capacitamos a tu equipo y seguimos dando soporte.',
  },
];

/**
 * Proyectos del portafolio. Las capturas van en public/proyectos/<proyecto>/ (en .webp para que pesen poco).
 * Las capturas de Gaya Calidad usan datos de ejemplo: no muestran información real de la empresa.
 */
export const proyectos = [
  {
    id: 'gaya-calidad',
    titulo: 'Gaya Calidad',
    cliente: 'Gaya Vainilla y Especias',
    ubicacion: 'Gutiérrez Zamora, Veracruz',
    estado: 'En desarrollo · Beta',
    resumen:
      'Sistema de calidad e inocuidad para el beneficiado de la vainilla: del campo al frasco, cada lote queda registrado sin papel.',
    reto: 'El área de Calidad llevaba sus registros en papel y hojas de cálculo sueltas: registros incompletos, lotes difíciles de rastrear y auditorías lentas.',
    puntos: [
      'App en pantalla táctil para registrar los formatos de cada etapa del proceso',
      'Tablero para Dirección con avances, rendimiento y reportes en Excel',
      'Trazabilidad completa de cada lote, desde el productor hasta el peso final',
      'Funciona sin internet y sincroniza al volver la conexión',
    ],
    tecnologias: ['Ionic + Angular', 'Capacitor (Android)', 'Laravel', 'MySQL'],
    logo: '/proyectos/gaya/logo-gaya.webp',
    imagenPrincipal: { src: '/proyectos/gaya/tablero-direccion.webp', alt: 'Tablero de Dirección de Gaya Calidad con lotes en proceso y formatos por día' },
    imagenMovil: { src: '/proyectos/gaya/modulos-celular.webp', alt: 'App de Gaya Calidad en celular mostrando las etapas de un lote' },
    galeria: [
      { src: '/proyectos/gaya/modulos-tableta.webp', alt: 'Etapas del lote en la pantalla táctil de planta' },
      { src: '/proyectos/gaya/panel-empleados.webp', alt: 'Panel web del administrador con la lista de empleados' },
    ],
    // Página de presentación de Gaya Calidad, en Cloudflare (antes en gayacalidad.netlify.app).
    enlace: 'https://gayacalidad.0bsi.workers.dev/',
  },
];

/**
 * Avatares: se generan con la librería DiceBear, estilo "Notionists" (licencia CC0, uso libre).
 * Cada número elige una variante de la librería (cabello, ropa, boca, barba, lentes).
 * Para ver todas las variantes: https://www.dicebear.com/styles/notionists/
 * Si 'avatar' se quita, se muestran las iniciales.
 */
export interface OpcionesAvatar {
  cabello: number;
  ropa: number;
  boca: number;
  lentes?: number;
  barba?: number;
}

export const equipo: { nombre: string; rol: string; bio: string; avatar?: OpcionesAvatar }[] = [
  {
    nombre: 'Josué Pérez Tapia',
    rol: 'Director general (CEO) · Líder de backend',
    bio: 'Dirige OBSI y diseña la arquitectura y las APIs que sostienen cada sistema.',
    avatar: { cabello: 11, ropa: 14, boca: 22 },
  },
  {
    nombre: 'Andrey Emilio Cabriales Ramírez',
    rol: 'Director de producto · Desarrollo web',
    bio: 'Convierte las necesidades del cliente en producto y construye los sistemas y paneles web.',
    avatar: { cabello: 15, ropa: 13, boca: 22, lentes: 3 },
  },
  {
    nombre: 'Ángel de Gabriel Aparicio Maldonado',
    rol: 'Desarrollador móvil',
    bio: 'Construye las apps que el personal y los clientes usan todos los días en su celular o tableta.',
    avatar: { cabello: 22, ropa: 25, boca: 22, barba: 12 },
  },
];

export const preguntas = [
  {
    pregunta: '¿Cuánto cuesta un proyecto?',
    respuesta: 'Depende del alcance. Después de la primera plática te enviamos una propuesta con precio y tiempos, sin compromiso.',
  },
  {
    pregunta: '¿Cuánto tiempo tardan?',
    respuesta: 'Un sitio o automatización sencilla puede estar en semanas; una app o sistema completo, en algunos meses. Trabajamos por entregas para que veas avances desde el inicio.',
  },
  {
    pregunta: '¿Necesito saber de tecnología?',
    respuesta: 'No. Nosotros traducimos tu necesidad a software y te explicamos todo en palabras claras.',
  },
  {
    pregunta: '¿Dan soporte después de entregar?',
    respuesta: 'Sí. Ofrecemos mantenimiento, mejoras y soporte para que tu sistema siga funcionando.',
  },
];
