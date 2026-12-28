# Keel Studio

Marketing site for **Keel Studio** — a minimal furniture & object design studio based in Hackney Wick, East London. Oak, steel, and restraint since 2016.

Live: https://keel-studio.vercel.app

## Pages

- `index.html` — home
- `collection.html` — furniture/object collection
- `studio.html` — studio info
- `journal.html` — journal/updates
- `contact.html` — contact

## Tech stack

Plain static site — no build step, no framework:

- HTML5
- CSS (`css/style.css`, `css/pages.css`)
- Vanilla JavaScript (`js/main.js`)
- [Outfit](https://fonts.google.com/specimen/Outfit) via Google Fonts

## Local preview

No dependencies or build tooling required. From the repo root, serve the files with any static server, e.g.:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Deployment

Deployed automatically to [Vercel](https://vercel.com) as a static site at https://keel-studio.vercel.app. Pushes to `main` trigger a new deployment — no build command or environment variables are needed since the site has no build step.
