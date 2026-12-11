# WSLP-2027

Website for the 3rd Workshop on Sign Language Processing (WSLP 2027), co-located with ACL 2027 in Kyoto, Japan, deployed to https://exploration-lab.github.io/WSLP-2027.

Most content lives in `src/config/site_config.json.ts` and the `.mdx` files in `src/pages/`.

```bash
npm install
npm run dev     # http://localhost:4321/WSLP-2027
npm run build
```

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
