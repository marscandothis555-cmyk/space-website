# Stellar Dominion

An interactive astronomy guide built with React and Vite. Explore planets, stars, galaxies, and nebulae, complete with facts, observing tips, and a light/dark theme.

**Live site:** https://marscandothis555-cmyk.github.io/space-website/

## Features

- Sticky navigation with smooth-scrolling and light/dark theme toggle (persisted in `localStorage`)
- Home page with quick facts and topic cards
- Topic overview and subtopic detail pages (`/topic/:slug`, `/topic/:slug/:itemSlug`)
- Keyboard-friendly search with highlighted matches and ARIA live result count
- Breadcrumbs, reading-time metadata, glossary, sources, and next/previous topic navigation
- Image skeleton loading with local fallback assets and optimized WebP topic images
- Modular stylesheet architecture (`base`, `layout`, `components`, `pages`)
- Animated cosmic background and responsive layout

## Tech stack

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/) (`HashRouter`, for static GitHub Pages hosting)
- Plain CSS modules with custom properties for theming

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Available scripts

| Command           | Description                              |
| ------------------ | ----------------------------------------- |
| `npm run dev`      | Start the Vite development server         |
| `npm run build`    | Build the production bundle to `dist/`    |
| `npm run preview`  | Preview the production build locally      |
| `npm run lint`     | Run ESLint across the project             |
| `npm run optimize:images` | Convert `public/images/topics/*.jpg` to optimized `.webp` |

## Deployment

Pushes to `main` automatically trigger the [`gh-pages` workflow](.github/workflows/gh-pages.yml), which builds the site and deploys it to GitHub Pages via GitHub Actions. No manual deploy steps are required.

## Project structure

```
src/
  components/   Shared UI (NavBar, etc.)
    cards/      Reusable card components
  pages/        Route-level pages (HomePage, TopicPage)
  data/         Static content (topics.js)
  styles/       Split stylesheets (base/layout/components/pages)
public/         Static assets served as-is (favicon, etc.)
scripts/        Utility scripts (image optimization)
```
