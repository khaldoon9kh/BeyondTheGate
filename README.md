# Beyond the Gate

Website for Beyond the Gate, a worker-led route to remedy for garment workers in Pakistan and Cambodia, run by Global Rights Compliance with local trade unions and labour rights organisations.

Built with React (JavaScript), Vite, React Router and Tailwind CSS.

## Requirements

- [Node.js](https://nodejs.org/) 22 or newer (includes npm; TinaCMS needs 22+)

## Getting started

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the site at http://localhost:5173 and the editor at http://localhost:5173/admin/index.html
```

In development the editor saves straight to the files in `content/` on your computer (no sign-in).

## Scripts

| Command               | What it does                                                                     |
| --------------------- | -------------------------------------------------------------------------------- |
| `npm run dev`         | Start the site and the TinaCMS editor with live reload                           |
| `npm run dev:site`    | Start the site only (no editor)                                                  |
| `npm run build`       | Build the site and the editor into `dist/` (needs the TinaCloud keys, see below) |
| `npm run build:local` | Build without TinaCloud (the editor won't be able to save)                       |
| `npm run preview`     | Serve the production build locally to check it                                   |
| `npm run lint`        | Check the code with ESLint                                                       |
| `npm run format`      | Format the code with Prettier                                                    |

## Project structure

```
content/                Site text and image choices, one JSON file per page (edited with TinaCMS)
tina/config.js          What the editor shows: every editable field, with labels
public/                 Static files served as-is (favicon.ico, robots.txt)
  uploads/              Images used by the content (line drawings, logos, team photos)
scripts/tina.mjs        Runs the TinaCMS tool (works around spaces in the folder path)
src/
  main.jsx              Entry point
  router.jsx            List of pages and their URLs
  styles.css            Tailwind CSS and the site's design tokens
  routes/               One file per page (__root.jsx is the shared layout)
  components/site/      Site components (header, footer, cards…)
  content/              Loads the content (site.js), menu order, links kept in code (links.js)
  lib/                  Helpers: page titles, class names
```

## Editing content (TinaCMS)

All text and images on the site are edited at **`<site address>/admin/index.html`** with [TinaCMS](https://tina.io). Click any text on the page preview to jump to its field. Saving commits the change to the `main` branch on GitHub, which redeploys the site (live in about 1–2 minutes).

- Lists (partners, figures, steps…) have a fixed number of items; pages can't be added or deleted.
- Line drawings are SVG files in `public/uploads/illustrations/`; any of them can be swapped for another image in the editor.
- Not editable on purpose (change them in code): page titles/descriptions for search engines (`useHead` in each page), image alt text, the 404 and error pages, and the links in `src/content/links.js` (dashboard address, GRC website, cookie policy, enquiries email).

**TinaCloud setup (one time):** create a project at [app.tina.io](https://app.tina.io) connected to this GitHub repository, add the site address to its allowed site URLs, then add two repository secrets on GitHub (**Settings → Secrets and variables → Actions**): `TINA_CLIENT_ID` (the project's Client ID) and `TINA_TOKEN` (a read-only token). Never put these in a file in the repository.

## Deploying (GitHub Pages)

The site is published to GitHub Pages by `.github/workflows/deploy.yml`, which runs on every push to `main` (and can be run by hand from the **Actions** tab).

One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The workflow works out the site's address by itself, whether it's served from `https://<user>.github.io/<repo-name>/` or from a custom domain. GitHub Pages can't send every URL to `index.html`, so the workflow also publishes the app as `404.html`. That makes direct links such as `/countries/pakistan` load correctly.

To test a sub-folder build locally: `BASE_PATH=/repo-name/ TINA_PUBLIC_BASE_PATH=/repo-name npm run build:local && npm run preview`.

GitHub Pages is only available for public repositories on a free GitHub plan (private repositories need a paid plan).
