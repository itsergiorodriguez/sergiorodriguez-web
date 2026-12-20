import { defineConfig } from 'astro/config';

export default defineConfig({
  // TODO: Actualizar con el dominio definitivo al publicar en Cloudflare Pages
  site: 'https://smr-dev.com.ar',
  build: {
    inlineStylesheets: 'always',
  },
});
