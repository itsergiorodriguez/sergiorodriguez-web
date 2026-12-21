import { defineConfig } from 'astro/config';

export default defineConfig({
  // Dominio propio del sitio
  site: 'https://smr-dev.com.ar',
  build: {
    inlineStylesheets: 'always',
  },
});
