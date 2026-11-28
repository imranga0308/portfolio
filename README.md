# Rangaswamy H

Personal site for Rangaswamy H, a Java backend developer in Bengaluru. Static Astro build. This repository is the staging review: open questions stay visible, and every page sends `noindex`.

## Vercel

Import this GitHub repository. Use these settings:

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |

`npm run build` is the staging build. It writes `X-Robots-Tag: noindex, nofollow` into `vercel.json`, refreshes the two Google previews from the live sites, draws the share images, and fails if a developer note ships.

Turn on Vercel Deployment Protection with a password for the staging deployment. That setting lives in the project dashboard, not in this repo.

## Production

When the markers in the amber boxes are resolved and removed from the pages, change the build command to:

```bash
npm run build:production
```

That command fails while any `[CONFIRM` or `[NEED` marker remains, and it omits the `noindex` header.

## Domain

Canonical URLs and JSON-LD read one value:

```ts
export const DOMAIN = "DOMAIN";
```

in `src/config.ts`. `public/robots.txt` uses the same placeholder in the sitemap URL.
