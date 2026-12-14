// Lista centralizada de proyectos ("Misiones").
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
  imagenAlt: string;
  imagenAncho: number;
  imagenAlto: number;
  esPlaceholderVisual: boolean;
  colorCliente: string;
  destacado: boolean;
}

export const PROYECTOS: Proyecto[] = [
  {
    codigo: 'MSN-01',
    nombre: 'Instituto Orígenes',
    rubro: 'Educación · Sitio institucional',
    estado: 'En desarrollo',
    // TODO: Confirmar copy final y reemplazar la vista previa SVG por captura real en /public/proyectos/origenes.webp (1200x750)
    resumen:
      'Plataforma institucional para un instituto preuniversitario de ciencias exactas orientado a estudiantes secundarios y adultos.',
    desafio:
      'Construir una presencia digital con identidad propia que hable con claridad tanto a jóvenes que terminan el secundario como a adultos que retoman estudios superiores, respetando la paleta azul de la marca.',
    solucion:
      'Aplicación modular desarrollada en React y Vite, optimizada para carga rápida en móviles y preparada para integrar en una segunda etapa un panel administrativo con base de datos.',
    stack: ['React', 'Vite', 'JavaScript', 'Cloudflare'],
    url: 'https://instituto-origenes-web.vercel.app/',
    urlEtiqueta: 'Ver sitio en vivo',
    imagen: '/proyectos/origenes-preview.svg',
    imagenAlt: 'Vista previa de interfaz del sitio web de Instituto Orígenes',
    imagenAncho: 1200,
    imagenAlto: 750,
    esPlaceholderVisual: true,
    colorCliente: '#2f5bff',
    destacado: true,
  },
];
