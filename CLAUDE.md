# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (Edgar Tinkamanyire) built with Create React App (react-scripts 5, React 18, TypeScript with some legacy `.js` components), Bootstrap 5 / react-bootstrap, and deployed to GitHub Pages at https://edgar256.github.io/.

## Commands

- `npm start` — dev server
- `npm run build` — production build to `build/`
- `npm test` — Jest via react-scripts (watch mode); single test: `npm test -- -t "name"` or `npm test -- src/App.test.tsx`. Use `CI=true npm test` for a one-off run.
- `npm run deploy` — builds (via `predeploy`) and publishes `build/` to the `gh-pages` branch with `gh-pages`. `master` holds source; `gh-pages` is generated output, so don't edit it by hand.

No custom lint script; ESLint runs through CRA (`react-app` config).

## Architecture

- **Routing** ([src/App.tsx](src/App.tsx)): `BrowserRouter` with `basename={process.env.PUBLIC_URL}`. Routes: `/` → `pages/Landing`, `/project/:id` → `pages/Project`, everything else → `pages/Error`. A `GoogleAnalyticsTracker` component sends `gtag("config", …)` on every location change; the gtag script itself and the measurement ID are hard-coded in both [public/index.html](public/index.html) and App.tsx.
- **GitHub Pages SPA fallback**: [public/404.html](public/404.html) redirects unknown paths to `/?/path` (the spa-github-pages trick); deep links to `/project/:id` depend on it and on the matching decoder script in `public/index.html`.
- **Landing page** ([src/pages/Landing.tsx](src/pages/Landing.tsx)) is a single long page composed of section components from `src/components/` (Hero, About, Skills, Technologies, Project cards, ReviewsSection, ContactForm, ContactDetails). Navigation is done by scrolling to section refs held in Landing, not by routes. The project grid is filtered by `techStack` categories.
- **Content is data-driven**: portfolio content lives in `src/data/*.js`. `projects.js` is an array of project objects (`id`, `name`, `description`, `descriptionFull`, `tech[]`, `profilePhoto`, `photos[]`, `websiteURL`, …); `Project.tsx` looks up a project by the `:id` route param. `techStack.js` and the per-category files (frontend, backend, devops, …) drive the tech filters/skills sections. To add a project or skill, edit the data files rather than components. Images are served from `public/images/`.
- **Theme**: `ThemeProvider` in [src/contexts/ContextProvider.tsx](src/contexts/ContextProvider.tsx) exposes `{ isDark, toggleTheme }` via `useThemeContext()`; components branch on `isDark` for styling (default dark).
- **Contact form** uses `@formspree/react` (`useForm` with a hard-coded form ID in `ContactForm.tsx`).
- **Mixed TS/JS**: pages and some components are `.tsx`; many components and all data files are `.js`. `src/declaration.d.ts` / `global.d.ts` hold ambient types (e.g. `window.gtag`).
