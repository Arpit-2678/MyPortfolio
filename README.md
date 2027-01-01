# Arpit Dwivedi: iOS engineer portfolio

Source for [arpit-2678.github.io/MyPortfolio](https://arpit-2678.github.io/MyPortfolio/), a single-page portfolio for remote iOS contract work.

Built with Vite, React, TypeScript and Tailwind CSS.

## Run locally

```bash
npm ci
npm run dev        # http://localhost:8080
```

## Before pushing

```bash
npm run check      # content guard + lint + production build
```

`npm run check:content` (`scripts/check-content.mjs`) fails the build if public copy leaks employer-internal details, quotes a rate, uses low-contrast text or ships an unreviewed résumé. Run `node scripts/check-content.mjs --self-test` after changing its rules.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/site.ts` | All copy: hero, services, case studies, experience, contact. Edit text here, not in components. |
| `src/components/` | One component per page section. `PhoneWatchlist.tsx` is the animated hero iPhone. |
| `src/index.css` | Design tokens, section backdrops and animations (all respect `prefers-reduced-motion`). |
| `scripts/og-image.html` | Source of `public/og-image.png`, the social preview card. Re-render command is in the file. |
| `docs/superpowers/` | Design spec and implementation plan for the current version. |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: `npm ci`, the content guard, then a production build published to GitHub Pages. The site is served from `/MyPortfolio/`, set by `base` in `vite.config.ts` and the router `basename` in `src/App.tsx`.
