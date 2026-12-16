export const profile = {
  name: 'Jair Andre Coronado Melgarejo',
  shortName: 'Jair Coronado',
  role: 'Desarrollador frontend',
  email: 'jaircoronadoxv@gmail.com',
  phone: '+51 959 073 110',
  phoneRaw: '51959073110',
  github: 'https://github.com/JairCoronado22',
  location: 'Perú',
  education: 'Ingeniería de Software · 9.º ciclo',
}

export const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
]

export const skillGroups = [
  {
    title: 'Frontend',
    description: 'Construcción de interfaces modernas y mantenibles.',
    skills: ['HTML5', 'CSS3', 'JavaScript ES6+', 'TypeScript', 'React', 'React Router', 'Tailwind CSS'],
  },
  {
    title: 'UI y responsive',
    description: 'Experiencias claras en escritorio, tablet y móvil.',
    skills: ['Flexbox', 'CSS Grid', 'Bootstrap', 'Diseño responsivo', 'Accesibilidad', 'UI/UX', 'Figma'],
  },
  {
    title: 'Integración y estado',
    description: 'Flujos de datos, navegación y comunicación con servicios.',
    skills: ['REST APIs', 'Fetch', 'Async/Await', 'Context API', 'Redux Toolkit', 'Manejo de errores'],
  },
  {
    title: 'Herramientas',
    description: 'Flujo de trabajo y entrega de proyectos frontend.',
    skills: ['Git', 'GitHub', 'Vite', 'npm', 'Visual Studio Code', 'Netlify', 'Render'],
  },
]

export const strengths = [
  'Interfaces responsivas',
  'Componentes reutilizables',
  'Integración de APIs REST',
  'Estados de carga y error',
  'Navegación entre páginas',
  'Git, GitHub y despliegues',
]

export const projects = [
  {
    id: 'karen',
    title: 'Karen Coronado — Nutricionista pediátrica',
    category: 'Landing page profesional',
    description:
      'Landing de 9–10 secciones: inicio, perfil, atención, planes, ubicación y contacto. Incluye tema claro/oscuro, mapa y pagos con Yape, Plin, BCP e Interbank con botones para copiar los datos.',
    contribution:
      'Desarrollé por completo la interfaz responsive, el selector de tema, las opciones de pago, el mapa y los accesos de contacto por WhatsApp.',
    estimate: 'S/ 400 – 600',
    url: 'https://karencoronadonutricionista.netlify.app/',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive', 'Netlify'],
    accent: 'teal',
    number: '01',
  },
  {
    id: 'jholvi',
    title: 'Dra. Jholvi Bermejo — Pediatra',
    category: 'Sitio web profesional',
    description:
      'Página de 13 secciones: perfil, servicios, etapas por edad, dos consultorios con mapas, ocho especialistas referidos, galerías de 3 y 12 fotos y orientación sobre vacunación.',
    contribution:
      'Desarrollé una interfaz responsive con navegación por secciones y acceso directo a la coordinación de citas por WhatsApp.',
    estimate: 'S/ 500 – 700',
    url: 'https://jholvibermejopediatra.netlify.app/',
    tags: ['Landing page', 'Diseño responsive', 'WhatsApp', 'Netlify'],
    accent: 'rose',
    number: '02',
  },
  {
    id: 'barreto',
    title: 'Dr. Barreto — Endodoncia',
    category: 'Sitio web multipágina',
    description:
      'Inicio y siete páginas: tratamientos, casos, galería, cursos, sobre mí, preguntas frecuentes y privacidad. Incluye cinco tratamientos con antes/después y videos, galería con filtros, FAQ de 10 preguntas y espacios de fotos aún pendientes de material real.',
    contribution:
      'Desarrollé la estructura multipágina, las secciones de tratamientos, las imágenes antes y después, los videos, los filtros de galería y el asistente de contacto por WhatsApp.',
    estimate: 'S/ 1,200 – 2,500',
    url: 'https://drbarreto.netlify.app/',
    tags: ['Sitio multipágina', 'Galería y filtros', 'Videos', 'WhatsApp'],
    accent: 'blue',
    number: '03',
  },
]

export const websiteOptions = [
  {
    title: 'Landing page',
    description: 'Una página para presentar un negocio o servicio, con varias secciones, ubicación y contacto directo.',
    estimate: 'S/ 400 – 600',
    message: 'Hola Jair, quisiera conversar sobre una landing page para mi negocio.',
  },
  {
    title: 'Web con contenido y secciones',
    description: 'Una página extensa con contenido organizado y elementos como pestañas, mapas, especialistas o galerías.',
    estimate: 'S/ 500 – 700',
    message: 'Hola Jair, quisiera conversar sobre una web con varias secciones e interacciones.',
  },
  {
    title: 'Sitio web multipágina',
    description: 'Varias páginas con navegación propia y funciones como casos clínicos, filtros de galería, cursos y videos.',
    estimate: 'S/ 1,200 – 2,500',
    message: 'Hola Jair, quisiera conversar sobre un sitio web multipágina.',
  },
]
