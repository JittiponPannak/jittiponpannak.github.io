# jittiponpannak.github.io

Personal resume and portfolio website for Jittipon Pannak, built with [Astro](https://astro.build/) and deployed to GitHub Pages.

## Routes & Internationalization

- `/` — Thai (default locale)
- `/en/` — English

## Development

```bash
npm install
npm run dev
```

## Build & Check

```bash
npm run check
npm run build
npm run preview
```

## Deployment

Pushes to `main` trigger `.github/workflows/pages.yml`, which builds the static Astro output (`dist/`) and deploys it to GitHub Pages.
