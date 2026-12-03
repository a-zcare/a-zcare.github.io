# A-Z Portfolio

The [A-Z Portfolio](https://a-zcare.github.io/) is an English, dark-theme static
site for A-Z projects. It links to independently deployed demos and public
source repositories.

## Develop

Use Node.js 24 and Python 3.

```sh
npm ci
npm run build:portfolio
npm test
npx playwright install chromium
npm run test:e2e
```

Preview with `python3 -m http.server 4173 --bind 127.0.0.1` and open
`http://127.0.0.1:4173/`. Run `npm run check:links` to check public destinations.
The browser suite uses local fixtures for cross-site redirects.

Edit `scripts/portfolio-content.mjs` to update project copy or media. It lists
the public fields used by the homepage, project pages and sitemap. Commit the
generated pages with their source changes. The registry check rejects unknown
fields and links outside the public allowlists. Add only approved public assets
and review screenshots for personal or operational information.

## Pages and rollback

GitHub Pages serves the root of `main`. Review the generated files, CI results
and browser screenshots before approving a merge. The four demo repositories
keep their existing Pages configuration:

- [A-Z Platform](https://a-zcare.github.io/az-platform-demo/)
- [A-Z Care and Device Lab](https://a-zcare.github.io/az-care-demo/device-lab.html)
- [TaxSolutions](https://a-zcare.github.io/taxsolutions/en/)
- [Flower Paradise](https://a-zcare.github.io/FlowerParadise/)

After an approved merge, confirm Pages serves the merged commit. Open the
homepage, every project page and each demo link, including the legacy Device Lab
redirect. If a change breaks navigation or a public route, open a revert PR for
the portfolio merge and repeat the same checks after approval.

## Media

The homepage uses small WebP previews with responsive sources. The Platform
and AI Center thumbnails show selected regions of their original captures.
The full captures remain on the project pages.

Portfolio captures come from the public demos and the public documentation for
[AZ AI Center](https://github.com/a-zcare/az-local-ai) and
[Chrome Tabdeck](https://github.com/a-zcare/chrome-tabdeck). The Azella concept
illustration on its project page uses fictional catalog entries. Product marks come from the
public demos or source repositories where available. Geist is bundled under
the [SIL Open Font License](portfolio/assets/OFL-geist.txt).
