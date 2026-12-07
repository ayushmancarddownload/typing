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

## 12 languages + trust pages (AdSense ke liye)
- Nayi languages (Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Urdu, Odia): `src/data/languages.json` + `src/data/langs/<naam>.json` (unique content) ; page template `src/pages/[slug].astro`
- Pages: About, Contact, Privacy Policy, Terms, Disclaimer, Guides (5), All Languages
- `sitemap-index.xml`, `robots.txt`, `ads.txt` build me khud ban jate hain
- AdSense approval ke baad `src/data/site.json` me `adsense.client` ("ca-pub-XXXX") daalo: script + ads.txt dono auto ban jayenge
- `site.json` me `domain` aur `contactEmail` apne asli domain/email se badlo (privacy policy aur footer me dikhta hai)

## 52 languages, landing page, author (v3)
- `src/data/languages.json`: har language ki entry (`group`, `itc`, `pair`, `enabled`). Content: `src/data/langs/<naam>.json`
- Pehle `node scripts/check-languages.mjs` chalao (internet chahiye). Jo language FAIL ho use `--fix` se `enabled:false` kar do, wo site se hat jayegi.
- Naya language: languages.json + langs/<naam>.json me entry, bas. Page, menu, directory aur sitemap apne aap ban jate hain.
- Author: `src/data/author.json` (profile page: /author/niraj-sidar/). Home: `src/pages/index.astro`
