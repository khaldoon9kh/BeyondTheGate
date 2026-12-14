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

## Deploying

`npm run build` produces a static site in `dist/` that can be hosted anywhere (Netlify, Vercel, GitHub Pages, any web server).

The site uses client-side routing, so the host must serve `index.html` for every URL (for example `/countries/pakistan`). Most hosts call this an "SPA fallback" or "rewrite all routes to index.html".
