# Beyond the Gate

Website for Beyond the Gate, a worker-led route to remedy for garment workers in Pakistan and Cambodia, run by Global Rights Compliance with local trade unions and labour rights organisations.

Built with React (JavaScript), Vite, React Router and Tailwind CSS.

## Requirements

- [Node.js](https://nodejs.org/) 20.19 or newer (includes npm)

## Getting started

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the development server at http://localhost:5173
```

## Scripts

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the development server with live reload  |
| `npm run build`   | Build the production site into `dist/`         |
| `npm run preview` | Serve the production build locally to check it |
| `npm run lint`    | Check the code with ESLint                     |
| `npm run format`  | Format the code with Prettier                  |

## Project structure

```
public/                 Static files served as-is (favicon.ico, robots.txt)
src/
  main.jsx              Entry point
  router.jsx            List of pages and their URLs
  styles.css            Tailwind CSS and the site's design tokens
  routes/               One file per page (__root.jsx is the shared layout)
  components/site/      Site components (header, footer, illustrations…)
  content/              Site text and data: countries, partners, resources, menu items
  lib/                  Helpers: page titles, class names
  assets/               Images imported by the code
```

Most text on the site lives in `src/content/`, so it can be edited without touching the page layouts.

## Deploying (GitHub Pages)

The site is published to GitHub Pages by `.github/workflows/deploy.yml`, which runs on every push to `main` (and can be run by hand from the **Actions** tab).

One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The workflow works out the site's address by itself, whether it's served from `https://<user>.github.io/<repo-name>/` or from a custom domain. GitHub Pages can't send every URL to `index.html`, so the workflow also publishes the app as `404.html`. That makes direct links such as `/countries/pakistan` load correctly.

To test a sub-folder build locally: `BASE_PATH=/repo-name/ npm run build && npm run preview`.
