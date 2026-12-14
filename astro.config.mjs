import { defineConfig } from 'astro/config';

export default defineConfig({
  // TODO: Actualizar con el dominio definitivo al publicar en Cloudflare Pages
  site: 'https://sergiorodriguez-web.it-sergiorodriguez.workers.dev',
  build: {
    inlineStylesheets: 'always',
  },
});
