// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL y BASE_PATH los pone automáticamente GitHub Actions al publicar
// en GitHub Pages (ver .github/workflows/deploy.yml). En tu computadora no
// necesitas tocar nada.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
