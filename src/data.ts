// ---------------------------------------------------------------------------
// B-Node — contenido central del portfolio.
// Cambia aquí los textos, enlaces y proyectos sin tocar los componentes.
// ---------------------------------------------------------------------------

export const studio = {
  name: 'B-Node',
  initial: 'B',
  tagline: 'Estudio de desarrollo de software de Bono Martínez',
  location: 'Argentina',
  legalName: 'B-Node Software Studio',
  email: 'bono.martinez03@gmail.com',
  // Número de WhatsApp en formato wa.me: solo dígitos, con código de país (+54 9 11 5112-9329).
  whatsapp: '5491151129329',
  github: 'https://github.com/bonomart03',
  linkedin: 'https://www.linkedin.com/in/bono-martinez-8b638227a/',
}

// CTA principal de contacto: WhatsApp con mensaje pre-cargado pidiendo info.
export const whatsappLink = `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(
  '¡Hola Bono! Vi tu portfolio de B-Node y me gustaría pedir información sobre un proyecto.',
)}`

// Bio del hero — tres párrafos, honestos y orientados a cliente.
export const intro = [
  'Diseño y construyo sistemas de software a medida y agentes de IA que los operan: plataformas de gestión, e-commerce y asistentes que atienden clientes, agendan, cobran y resuelven problemas por vos, 24/7.',
  'Trabajo full-stack de punta a punta — del modelo de datos a la interfaz — con foco en seguridad, código mantenible y despliegues que simplemente funcionan. Cada proyecto se entrega listo para producción.',
  'Los proyectos arrancan con una conversación. Contame qué problema querés resolver y armamos la solución.',
]

// Cita / declaración de la sección "sobre el estudio".
export const statement = {
  quote: 'No entrego maquetas: entrego sistemas que ya están funcionando en producción',
  // Palabra(s) que van en la tipografía serif de acento.
  accent: 'funcionando',
  author: 'Bono Martínez, B-Node',
}

// Servicios (reemplaza a las tarjetas de "pricing" del template).
export const services = [
  {
    variant: 'dark' as const,
    title: 'Sistema a medida',
    description: ['Desarrollo full-stack de punta a punta.', 'Alcance y plazo definidos desde el inicio.'],
    price: 'A medida',
    priceNote: 'Según alcance',
    primaryLabel: 'Iniciar un proyecto',
    secondaryLabel: 'Cómo trabajo',
  },
  {
    variant: 'light' as const,
    title: 'Soporte y evolución',
    description: ['Mantenimiento, mejoras y nuevas features.', 'Para sistemas ya en producción.'],
    price: 'Mensual',
    priceNote: 'Plan continuo',
    primaryLabel: 'Consultar',
  },
]

// Destacados (reemplaza al carrusel de testimonios ficticios).
// Frases reales derivadas de las capacidades técnicas de cada proyecto.
export const highlights = [
  {
    text: 'Despacho just-in-time: el cadete más cercano recibe la oferta para llegar justo cuando el pedido sale de cocina, con tarifa dinámica por distancia, clima y demanda.',
    project: 'La Vieja Estación',
    tag: 'Logística',
  },
  {
    text: 'El cliente ve el plato en 3D y lo apoya a tamaño real sobre su mesa con la cámara del celular, sin instalar nada.',
    project: 'Carta AR',
    tag: 'Realidad aumentada',
  },
  {
    text: 'Autenticación con argon2id, JWT en cookies httpOnly, rate limiting y validación con Zod en cada endpoint. Seguridad de nivel producción por defecto.',
    project: 'Taller Tohan',
    tag: 'Seguridad',
  },
  {
    text: 'Arquitectura full-stack real: React + Spring Boot + MySQL, contenerizada con Docker y desplegada en la nube.',
    project: 'Dr. LabOne',
    tag: 'Full-stack',
  },
  {
    text: 'Buscador inteligente con coincidencia parcial, panel administrativo seguro y control de inventario en tiempo real.',
    project: 'Tohan Imports',
    tag: 'E-commerce',
  },
  {
    text: 'Aplicaciones instalables como PWA en iOS y Android, responsive de celular a desktop, con dashboards de métricas en vivo.',
    project: 'Taller Tohan',
    tag: 'PWA',
  },
  {
    text: 'Plataforma B2C con tienda para clientes y un dashboard dedicado para la gestión de distribuidores.',
    project: 'Domun',
    tag: 'B2B / B2C',
  },
]

export type Project = {
  name: string
  description: string
  tech: string[]
  github: string
  live?: string
  // Screenshot del proyecto: imagen local en /public/shots (capturada con microlink).
  // Si falta, el componente renderiza un mockup con degradado + nombre + tech.
  image?: string
  // Colores del mockup (degradado) para proyectos sin screenshot.
  accentFrom: string
  accentTo: string
}

export const projects: Project[] = [
  {
    name: 'La Vieja Estación',
    description:
      'Sistema de pedidos y cadetería para una rotisería: tienda online con seguimiento en vivo, pantalla de cocina (KDS), PWA para cadetes con ofertas de viaje por GPS, tarifa dinámica, despacho just-in-time, pagos con Mercado Pago y avisos por WhatsApp y Web Push.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'PWA'],
    github: 'https://github.com/bonomart03/servicio-cadeteria',
    live: 'https://la-vieja-estacion-nine.vercel.app',
    image: '/shots/la-vieja-estacion.png',
    accentFrom: '#1c1917',
    accentTo: '#ea580c',
  },
  {
    name: 'Carta AR',
    description:
      'Carta digital para restaurantes: cada plato se ve en 3D y, con la cámara del celular, se coloca a tamaño real sobre la mesa con realidad aumentada. Sin instalar ninguna app (Scene Viewer en Android, AR Quick Look en iPhone).',
    tech: ['Next.js', 'TypeScript', '3D / AR', 'Vercel'],
    github: 'https://github.com/bonomart03/carta-menu-ar',
    live: 'https://carta-ar-next.vercel.app',
    image: '/shots/carta-ar.png',
    accentFrom: '#1f0f0b',
    accentTo: '#dc2626',
  },
  {
    name: 'Scraper de leads',
    description:
      'Herramienta de prospección: busca comercios en Google Maps, los puntúa por probabilidad de conversión, genera un mockup de sitio web para cada uno y redacta el mensaje de venta con un LLM.',
    tech: ['Python', 'Scraping', 'LLM', 'SQLite'],
    github: 'https://github.com/bonomart03/scraper-leads',
    accentFrom: '#1e3a8a',
    accentTo: '#facc15',
  },
  {
    name: 'Agente IA',
    description:
      'Agente de IA en Python con arquitectura de razonar → herramienta → observar: herramientas (búsqueda, cálculo, clima), memoria de conversación y API para integrarlo en otros sistemas.',
    tech: ['Python', 'FastAPI', 'LangGraph', 'Docker'],
    github: 'https://github.com/bonomart03/agente-ia',
    accentFrom: '#0f172a',
    accentTo: '#7c3aed',
  },
  {
    name: 'Tech House',
    description:
      'Landing e-commerce inmersiva para venta de iPhones seminuevos y sellados: animaciones coreografiadas con Anime.js (preloader, parallax 3D, scroll interactivo) y dispositivos dibujados en CSS puro, sin imágenes.',
    tech: ['HTML5', 'Tailwind CSS', 'Anime.js'],
    github: 'https://github.com/bonomart03/tech-house',
    live: 'https://tech-house-pi.vercel.app',
    image: '/shots/tech-house.png',
    accentFrom: '#060504',
    accentTo: '#C89B3C',
  },
  {
    name: 'Estudio Rojas & Asociados',
    description:
      'Landing page para un estudio jurídico: áreas de práctica, formulario de consulta con envío real, contacto directo por WhatsApp y mapa de la oficina.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/bonomart03/estudio-rojas',
    live: 'https://estudio-rojas.vercel.app/',
    image: '/shots/estudio-rojas.png',
    accentFrom: '#3e2a20',
    accentTo: '#b98a3c',
  },
  {
    name: 'Taller Tohan',
    description:
      'Sistema de gestión para taller de motos: clientes, vehículos, órdenes de trabajo, historial y dashboard en tiempo real. Instalable como PWA.',
    tech: ['React', 'TypeScript', 'Node/Express', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/bonomart03/tohan-motorcycle-workshop-manager',
    // El link va directo al /login: la pantalla de acceso ya muestra el diseño del sistema.
    live: 'https://sistema-tohan.vercel.app/login',
    image: '/shots/taller-tohan.png',
    accentFrom: '#0D212C',
    accentTo: '#1e4d5e',
  },
  {
    name: 'Tosqui Motos',
    description:
      'Sistema de gestión para taller de motos con roles Admin/Mecánico: órdenes de trabajo con diagnóstico y costos, impresión de órdenes de servicio e historial por vehículo.',
    tech: ['React', 'TypeScript', 'Node/Express', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/bonomart03/tosqui-motos',
    live: 'https://frontend-bono-s-projects2.vercel.app/login',
    image: '/shots/tosqui-motos.png',
    accentFrom: '#2b1150',
    accentTo: '#eab308',
  },
  {
    name: 'Dr. LabOne',
    description:
      'Sistema full-stack de gestión multimedia para administrar entidades y personajes, con almacenamiento en MySQL y despliegue contenerizado.',
    tech: ['React', 'Spring Boot', 'Java', 'MySQL', 'Docker'],
    github: 'https://github.com/bonomart03/dr-labone-dashboard',
    live: 'https://dr-labone-dashboard.vercel.app',
    image: '/shots/dr-labone.png',
    accentFrom: '#102a37',
    accentTo: '#2a5f7a',
  },
  {
    name: 'Domun',
    description:
      'Plataforma de e-commerce y gestión de revendedores: compra B2C para clientes finales y un dashboard dedicado para distribuidores.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    github: 'https://github.com/bonomart03/tupper-web',
    live: 'https://tupper-web.vercel.app',
    image: '/shots/domun.png',
    accentFrom: '#0b2530',
    accentTo: '#1f6b5a',
  },
  {
    name: 'Tohan Imports',
    description:
      'E-commerce con estética Cyberpunk: buscador inteligente, filtros por categoría, carrito y panel administrativo con control de inventario y logística.',
    tech: ['Python', 'Flask', 'SQLAlchemy', 'Bootstrap 5'],
    github: 'https://github.com/bonomart03/Tohan-Imports',
    live: 'https://tohanimports.pythonanywhere.com/',
    image: '/shots/tohan-imports.png',
    accentFrom: '#1a0b2e',
    accentTo: '#5b1e8a',
  },
  {
    name: 'Agente Golden',
    description:
      'Demo de recepcionista virtual con IA para una barbería: atención automatizada, respuestas naturales y flujo de reservas conversacional.',
    tech: ['IA', 'HTML5', 'JavaScript'],
    github: 'https://github.com/bonomart03/agente-golden-demo',
    // Demo servido desde el propio portfolio (raw.githack metía un intersticial feo).
    live: '/demos/agente-golden.html',
    image: '/shots/agente-golden.png',
    accentFrom: '#2b1e05',
    accentTo: '#a9812a',
  },
]
