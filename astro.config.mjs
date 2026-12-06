import { defineConfig } from 'astro/config';

// GitHub Pages: apna username aur repo name yahan daalein.
// Agar custom domain hai (jaise hinditype.in) to `base` line hata dein aur site me domain daalein.
export default defineConfig({
  site: 'https://ayushmancarddownload.github.io',
  base: '/typing',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true
});
