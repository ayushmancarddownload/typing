import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Apni domain yahan daalein (SEO / sitemap ke liye)
  site: 'https://softhindi.in',
  integrations: [sitemap()],
});
