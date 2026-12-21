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
    codigo: 'PASO 1',
    titulo: 'Relevamiento',
    descripcion:
      'Charlamos sobre tu negocio, quién va a usar la página y qué necesitás mostrar. Te paso una propuesta con alcance, plazos y presupuesto antes de escribir una línea de código.',
    entregable: 'Propuesta y presupuesto',
  },
  {
    numero: '02',
    codigo: 'PASO 2',
    titulo: 'Diseño',
    descripcion:
      'Armo el diseño pensando primero en el celular. Vos ves cómo va a quedar y lo aprobás antes de que empiece a programar.',
    entregable: 'Diseño para aprobar',
  },
  {
    numero: '03',
    codigo: 'PASO 3',
    titulo: 'Desarrollo',
    descripcion:
      'Programo la página con código limpio, rápido y fácil de mantener. Te comparto un enlace de prueba para que veas los avances en tiempo real.',
    entregable: 'Enlace de prueba',
  },
  {
    numero: '04',
    codigo: 'PASO 4',
    titulo: 'Lanzamiento',
    descripcion:
      'Conecto tu dominio, hago las pruebas finales en computadora y celular, y la publico. Te explico cómo usarla y quedo disponible para lo que necesites.',
    entregable: 'Página publicada',
  },
];

export interface EtapaTrayectoria {
  codigo: string;
  periodo: string;
  titulo: string;
  descripcion: string;
  estado: string;
}

// Tarjetas de "Sobre mí": cómo trabajo con cada cliente
export const TRAYECTORIA: EtapaTrayectoria[] = [
  {
    codigo: '01',
    periodo: 'Antes de diseñar',
    titulo: 'Te escucho primero',
    descripcion:
      'Antes de dibujar una sola pantalla, entiendo tu negocio, a tus clientes y lo que necesitás mostrar.',
    estado: 'ESCUCHAR',
  },
  {
    codigo: '02',
    periodo: 'Durante el proyecto',
    titulo: 'Hablás conmigo',
    descripcion:
      'Sin intermediarios ni vueltas: la misma persona que te escucha es la que diseña y programa tu página.',
    estado: 'DIRECTO',
  },
  {
    codigo: '03',
    periodo: 'Después de publicar',
    titulo: 'Sigo disponible',
    descripcion:
      'Tu página no queda sola. Estoy para cambios, mejoras y cualquier consulta que te surja.',
    estado: 'RESPALDO',
  },
];

export const TECNOLOGIAS_CINTA: string[] = [
  'DISEÑO A MEDIDA',
  'LISTA PARA EL CELULAR',
  'APARECE EN GOOGLE',
  'DOMINIO PROPIO',
  'CARGA RÁPIDA',
  'BOTÓN DE WHATSAPP',
  'TRATO DIRECTO',
];
