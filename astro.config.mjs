// Configuración de Astro para sti.net.pe
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sti.net.pe',
  // BASE_PATH='/sti-web' para la vista previa en GitHub Pages; vacío cuando el dominio sti.net.pe apunte a GitHub.
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
