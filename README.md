# SoftHindi.in – Astro

## Local
```
npm install      # package-lock.json yahin banega (isse commit karein)
npm run dev
npm run build
```

## GitHub Pages deploy
1. Repo ka naam `USERNAME.github.io` rakhein (ya custom domain use karein).
2. `astro.config.mjs` mein `site` ko apni URL par set karein.
3. Repo > Settings > Pages > Source = **GitHub Actions**.
4. `main` branch par push karein; `.github/workflows/deploy.yml` khud build + deploy karega.

Custom domain ke liye `public/CNAME` file banayein, usme sirf domain likhein (jaise `softhindi.in`).

## Lock file
Pehli deploy par workflow khud `package-lock.json` bana ke repo mein commit kar dega. Locally `npm install` chalane par bhi ban jati hai.
