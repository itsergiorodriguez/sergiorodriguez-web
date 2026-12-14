// Configuración centralizada del portfolio.
// Editá este archivo para actualizar datos personales y canales de contacto.

export const SITE = {
  nombrePublico: 'Sergio M. Rodríguez',
  nombreCompleto: 'Sergio Martín Rodríguez',
  iniciales: 'SMR',
  rolCorto: 'Full Stack Dev',
  rol: 'Full Stack Developer',
  ciudad: 'Villa Mercedes, San Luis',
  titulo: 'Sergio M. Rodríguez · Full Stack Developer',
  descripcion:
    'Desarrollo sitios web profesionales, plataformas administrables y sistemas a medida. Ingeniería frontend y backend orientada a resultados reales para tu negocio.',

  // Contacto (TODO: completar LinkedIn y dominio definitivo cuando estén disponibles)
  whatsapp: '5492657620824',
  whatsappMensaje:
    'Hola Sergio, vi tu portfolio y quiero consultarte por un desarrollo web.',
  email: 'it.sergiorodriguez@gmail.com',
  linkedin: '', // TODO: agregar URL de LinkedIn si querés mostrar el enlace
  dominio: 'https://sergiorodriguez-web.it-sergiorodriguez.workers.dev', // TODO: reemplazar por dominio final en Cloudflare Pages
} as const;

export function getWhatsappUrl(mensajePersonalizado?: string): string {
  const texto = encodeURIComponent(mensajePersonalizado ?? SITE.whatsappMensaje);
  return `https://wa.me/${SITE.whatsapp}?text=${texto}`;
}
