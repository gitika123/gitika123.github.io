# Gitika Rath, portfolio

Personal site: https://gitika123.github.io

Static Astro + TypeScript site. Deploys to GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`).

## Run locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + static build into dist/
```

## Edit content

Content lives in `src/data/site.ts` and `src/data/dark.ts`. Components in `src/components/dark` only render it.
The résumé download is `public/assets/Gitika_Rath_Resume.pdf`.
