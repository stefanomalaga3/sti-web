// Configuración de Astro para sti.net.pe
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sti.net.pe',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
