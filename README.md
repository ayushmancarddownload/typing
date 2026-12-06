# Hindi Typing Tool (Astro) - GitHub Pages

## Chalane ke liye
```
npm install
npm run dev
npm run build
```

## GitHub par deploy
1. `astro.config.mjs` me `site` (https://USERNAME.github.io) aur `base` (/REPO-NAME) badlo.
   Custom domain ho to `base` line hata do.
2. Code `main` branch par push karo.
3. GitHub -> Settings -> Pages -> Source: **GitHub Actions**.
4. Har push par `.github/workflows/deploy.yml` site deploy kar dega.

## Kya kahan badlein
- `src/data/site.json` -> naam, domain, hero text, menu, email, AdSense client
- `src/components/Article.astro` -> neeche wala 1500+ word ka post
- `src/components/Tool.astro` -> typing box + tool ka JS
- `src/styles/global.css` -> colors `:root` me

## Languages (alag alag file)
- Data: `src/data/languages.json` (naam, Google Input code `itc`, translate pair, hero text, SEO title)
- Pages: `src/pages/index.astro` (Hindi), `telugu-typing.astro`, `tamil-typing.astro`, `nepali-typing.astro`
- Articles: `src/components/articles/Hindi.astro`, `Telugu.astro`, `Tamil.astro`, `Nepali.astro`
- Nayi language: languages.json me entry + `src/pages/xxx-typing.astro` + article file banao, aur `site.json` ke `nav` me link daalo.
