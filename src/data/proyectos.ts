// Lista centralizada de proyectos.
// Para sumar un proyecto nuevo: agregá un objeto al arreglo PROYECTOS.
// Colocá las capturas en /public/proyectos/ y referencialas desde la raíz (ej. '/proyectos/mi-proyecto.webp').

export interface Proyecto {
  codigo: string;
  nombre: string;
  rubro: string;
  estado: string;
  resumen: string;
  desafio: string;
  solucion: string;
  stack: string[];
  url: string;
  urlEtiqueta: string;
  imagen: string;
  imagenSrcset?: string;
  imagenAlt: string;
  imagenAncho: number;
  imagenAlto: number;
  esPlaceholderVisual: boolean;
  colorCliente: string;
  destacado: boolean;
}

export const PROYECTOS: Proyecto[] = [
  {
    codigo: 'PROYECTO 01',
    nombre: 'Instituto Orígenes',
    rubro: 'Educación · Sitio institucional',
    estado: 'En línea',
    resumen:
      'Sitio web para un instituto preuniversitario de ciencias que prepara a jóvenes y adultos para el ingreso a la universidad.',
    desafio:
      'Construir una presencia digital con identidad propia que hable con claridad tanto a jóvenes que terminan el secundario como a adultos que retoman estudios superiores, respetando la paleta azul de la marca.',
    solucion:
      'Desarrollé un sitio en React y Vite, rápido en el celular y preparado para sumar más adelante un panel de administración con base de datos.',
    stack: ['React', 'Vite', 'JavaScript', 'Cloudflare'],
    url: 'https://instituto-origenes-web.vercel.app/',
    urlEtiqueta: 'Ver sitio en vivo',
    imagen: '/proyectos/origenes.webp',
    imagenSrcset:
      '/proyectos/origenes-800.webp 800w, /proyectos/origenes-1200.webp 1200w, /proyectos/origenes.webp 1600w',
    imagenAlt: 'Captura de la página de inicio del sitio web de Instituto Orígenes',
    imagenAncho: 1600,
    imagenAlto: 1000,
    esPlaceholderVisual: false,
    colorCliente: '#2f5bff',
    destacado: true,
  },
];
