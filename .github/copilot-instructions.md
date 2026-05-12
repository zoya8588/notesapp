# Copilot Instructions

This repository is a minimal React + Vite + Tailwind app. The codebase is small and currently centered on a single-page app in `src/App.jsx`.

## Key structure

- `index.html` is the app shell.
- `src/main.jsx` is the client entrypoint. It mounts `<App />` into `#root`.
- `src/App.jsx` is the main application component.
- `src/index.css` enables Tailwind v4 via `@import "tailwindcss";`.
- `eslint.config.js` defines linting for `*.js` / `*.jsx` with React Hooks and Vite refresh support.

## What to edit

- Add new UI components under `src/` and import them into `src/App.jsx` or `src/main.jsx`.
- Prefer Tailwind utility classes in JSX markup over adding large custom CSS files.
- If a component needs scoped styles, use a component-specific CSS file and import it from the component.

## Build / dev workflow

- `npm run dev` — start Vite dev server.
- `npm run build` — create optimized production output.
- `npm run preview` — preview the production build locally.
- `npm run lint` — run ESLint across the project.

## Project conventions

- Use JavaScript + JSX only; there is no TypeScript configuration.
- Use React 19 with `react-dom/client` and `StrictMode`.
- No custom Vite aliases are configured; imports should use relative paths.
- Tailwind is provided by `@tailwindcss/vite`, so there is no `tailwind.config.js` in this template.

## Existing patterns

- The app currently uses a simple layout in `src/App.jsx` with Tailwind classes such as `grid-grid-cols-5` (watch for class typos or missing Tailwind utility names).
- Component state and logic will be added directly in JSX files, as there is no data-service layer or backend integration in this repository.

## What not to assume

- There are no tests configured in the repo.
- There is no backend service or API client code present.
- There is no `.github` workflow file or CI instructions in the repository yet.

## Helpful files

- `package.json` for scripts and dependency versions.
- `eslint.config.js` for linting behavior.
- `vite.config.js` for plugin setup (`@vitejs/plugin-react`, `@tailwindcss/vite`).
