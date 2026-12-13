# Tonkla — Personal Site

A React, TypeScript, Vite, Tailwind CSS, and shadcn/ui site with a cinematic footer and a themed Music page.

## Run locally

```bash
pnpm install
pnpm dev
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when changes are pushed to `main`. In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

The Vite base path is selected automatically for GitHub Pages project sites. The Music page uses a hash route so it also works when hosted beneath a repository path.

```bash
pnpm build
```
