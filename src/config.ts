// Configuración centralizada del portfolio.
// Editá este archivo para actualizar datos personales y canales de contacto.

export const SITE = {
  nombrePublico: 'Sergio M. Rodríguez',
  nombreCompleto: 'Sergio Martín Rodríguez',
  iniciales: 'SMR',
  rolCorto: 'Desarrollo web',
  rol: 'Desarrollador web',
  ciudad: 'Villa Mercedes, San Luis',
  titulo: 'Páginas web en Villa Mercedes, San Luis · Sergio M. Rodríguez',
  descripcion:
    'Diseño y desarrollo de páginas web en Villa Mercedes, San Luis: sitios rápidos, listos para el celular y con trato directo. Webs personales, administrables y sistemas a medida.',

  // Contacto
  whatsapp: '5492657620824',
  whatsappMensaje:
    'Hola Sergio, vi tu portfolio y quiero consultarte por un desarrollo web.',
  email: 'it.sergiorodriguez@gmail.com',
  linkedin: '', // Opcional: si cargás la URL de LinkedIn, aparece en Contacto
  dominio: 'https://smr-dev.com.ar', // Dominio propio registrado en NIC Argentina
} as const;

export function getWhatsappUrl(mensajePersonalizado?: string): string {
  const texto = encodeURIComponent(mensajePersonalizado ?? SITE.whatsappMensaje);
  return `https://wa.me/${SITE.whatsapp}?text=${texto}`;
}
