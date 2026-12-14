export interface Servicio {
  codigo: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  alcance: string[];
  modalidad: string;
  consultaTexto: string;
}

export const SERVICIOS: Servicio[] = [
  {
    codigo: 'MOD-01',
    titulo: 'Sitio institucional',
    subtitulo: 'Presencia profesional rápida y clara',
    descripcion:
      'Páginas pensadas para presentar tu empresa, estudio o servicio con estructura sólida, lectura cómoda en celular y formulario o contacto directo.',
    alcance: [
      'Diseño a medida alineado con tu marca',
      'Velocidad de carga y SEO técnico base',
      'Publicación en Cloudflare Pages o dominio propio',
    ],
    modalidad: 'Alcance cerrado',
    consultaTexto:
      'Hola Sergio, quiero consultar por el módulo de Sitio institucional para mi proyecto.',
  },
  {
    codigo: 'MOD-02',
    titulo: 'Web administrable',
    subtitulo: 'Contenido actualizable sin depender de nadie',
    descripcion:
      'Sitios con panel privado para cargar novedades, catálogos, cursos o fichas técnicas de manera ordenada y segura desde cualquier navegador.',
    alcance: [
      'Panel de gestión simple para tu equipo',
      'Base de datos y autenticación segura',
      'Capacitación breve para operar el sitio',
    ],
    modalidad: 'Base de datos + Panel',
    consultaTexto:
      'Hola Sergio, necesito una Web administrable para poder actualizar contenidos por mi cuenta.',
  },
  {
    codigo: 'MOD-03',
    titulo: 'Sistema a medida',
    subtitulo: 'Herramientas internas y flujos específicos',
    descripcion:
      'Aplicaciones web diseñadas alrededor de cómo trabaja tu operación: reservas, seguimiento de pedidos, tableros de control o integración con APIs.',
    alcance: [
      'Relevamiento técnico del flujo real',
      'Backend, API REST y persistencia de datos',
      'Arquitectura modular lista para crecer',
    ],
    modalidad: 'A consulta',
    consultaTexto:
      'Hola Sergio, quiero conversar sobre un Sistema a medida para resolver un proceso de mi negocio.',
  },
];

export interface PasoProceso {
  numero: string;
  codigo: string;
  titulo: string;
  descripcion: string;
  entregable: string;
}

export const PROCESO: PasoProceso[] = [
  {
    numero: '01',
    codigo: 'SEQ-01',
    titulo: 'Relevamiento',
    descripcion:
      'Conversamos sobre el objetivo comercial, quién va a usar el sitio y qué información real hace falta mostrar. Definimos alcance, plazos y presupuesto antes de escribir código.',
    entregable: 'Propuesta técnica y mapa de secciones',
  },
  {
    numero: '02',
    codigo: 'SEQ-02',
    titulo: 'Diseño',
    descripcion:
      'Estructuramos la jerarquía visual, la navegación y la versión móvil primero. Validás cómo se ve y cómo se lee el sitio antes de pasar a la programación completa.',
    entregable: 'Estructura visual y prototipo navegable',
  },
  {
    numero: '03',
    codigo: 'SEQ-03',
    titulo: 'Desarrollo',
    descripcion:
      'Programación limpia en frontend y backend con foco en accesibilidad, rendimiento y código mantenible. Vas siguiendo avances reales en un enlace de prueba.',
    entregable: 'Versión funcional en entorno de pruebas',
  },
  {
    numero: '04',
    codigo: 'SEQ-04',
    titulo: 'Lanzamiento',
    descripcion:
      'Configuración de dominio, HTTPS, pruebas finales en escritorio y celular, y puesta en producción. Queda documentado cómo operar y escalar el proyecto.',
    entregable: 'Sitio publicado y guía de uso',
  },
];

export interface EtapaTrayectoria {
  codigo: string;
  periodo: string;
  titulo: string;
  descripcion: string;
  estado: string;
}

// Orden narrativo: 1) +20 años técnico electromecánico, 2) pasión por la informática, 3) Full Stack en Henry
export const TRAYECTORIA: EtapaTrayectoria[] = [
  {
    codigo: 'LOG-01',
    periodo: '+20 años en industria',
    titulo: 'Técnico electromecánico',
    descripcion:
      'Más de dos décadas en mantenimiento electromecánico de máquinas e instalaciones industriales, donde cada equipo tiene que seguir funcionando. Ahí aprendí a buscar la causa raíz antes de tocar una pieza y a construir soluciones que aguanten el uso diario.',
    estado: 'BASE PROBADA',
  },
  {
    codigo: 'LOG-02',
    periodo: 'Transición técnica',
    titulo: 'De las máquinas al código',
    descripcion:
      'Entre máquinas, registros de turno y planillas de mantenimiento nació mi curiosidad por la informática. Empecé a crear mis propias herramientas digitales para el trabajo y a estudiar programación hasta convertir esa pasión en oficio.',
    estado: 'CONVERGENCIA',
  },
  {
    codigo: 'LOG-03',
    periodo: 'Formación Full Stack',
    titulo: 'Egresado de Henry',
    descripcion:
      'Consolidé esa base lógica como Full Stack Developer en Henry, integrando interfaces modernas, servidores, bases de datos y despliegues en la nube. Hoy aplico el mismo rigor del mantenimiento industrial a cada sitio y sistema web.',
    estado: 'OPERATIVO',
  },
];

export const TECNOLOGIAS_CINTA: string[] = [
  'ASTRO',
  'REACT',
  'TYPESCRIPT',
  'NODE.JS',
  'POSTGRESQL',
  'EXPRESS',
  'HTML5 / CSS3',
  'CLOUDFLARE PAGES',
  'VITE',
  'GIT',
];
