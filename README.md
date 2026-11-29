# A-Z Ecosystem

The project showcase is at `/`, with Latvian at `/portfolio/lv/` and Russian at
`/portfolio/ru/`. The old English route `/portfolio/` redirects to `/`. GitHub Pages
serves the checked-in HTML directly.

- Update the project entries and translations in `scripts/portfolio-content.mjs`.
- Run `npm run build:portfolio` to regenerate the showcase and A-Z Care redirect documents.
- Run `npm test` and `npm run test:e2e` to verify the generated site.
- For a local preview, serve the repository with `python3 -m http.server 4173 --bind 127.0.0.1`
  and open `http://127.0.0.1:4173/`.

The A-Z Care pages and recognized legacy homepage fragments redirect to the separate A-Z Care demo. The browser suite intercepts those
destinations with a local fixture, so it can verify the redirect without a published demo.
