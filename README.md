# Adrian Moroz’s homepage

The React homepage for [adrianmoroz.lt](https://adrianmoroz.lt/). Vite builds a static site in `dist/`. The built HTML already contains the intro and the project cards, so both links work before React loads and when JavaScript is disabled. No server-side React runtime is needed on GitHub Pages.

## Update the projects

- **Add or reorder projects:** edit the `projects` array in `src/projects.js`. Give each project a unique `id`, title, category, description, link label, URL, and cover image. Put images in `public/assets/projects/`, with accurate alt text and intrinsic width and height. Add Polish and Lithuanian copy in the `projectTranslations` table in the same file.
- **Change autoplay:** edit `rotationIntervalMs` in the same file. The default is `5000` (5 seconds); use a whole number of at least `1000` milliseconds.
- **Change the page:** `src/App.jsx` owns the intro, `src/ProjectCarousel.jsx` owns the cards and controls, `src/useCarousel.js` owns the carousel behavior, and `src/site.css` owns the styling.

Hovering over or holding a finger on a card temporarily suspends autoplay. Keyboard focus or manual navigation pauses it until the visitor selects **Start autoplay**. It starts paused and skips transitions when the visitor prefers reduced motion.

## Languages

English (/) is the default; Polish (/pl/) and Lithuanian (/lt/) have their own prerendered pages, so the top-right language links work even without JavaScript and can be bookmarked. Project names and destinations stay the same. Edit the interface text and search descriptions in `src/locales.js`, and the project-specific translations in `src/projects.js`. The build emits localized HTML titles, language attributes, canonical URLs, and reciprocal hreflang links. All three pages are listed in the sitemap.

## Preview and test

Use Node.js 22.12 or newer (the workflow uses Node.js 24).

```sh
npm ci
npm run dev       # Development server
npm run build     # Build and prerender dist/
npm run preview   # Serve the production build locally
```

The Playwright suite builds and serves the production site before testing it:

```sh
npx playwright install chromium
npm test
```

## Publish on GitHub Pages

In the repository’s **Settings → Pages**, use **GitHub Actions** as the source and keep `adrianmoroz.lt` as the custom domain. The workflow in `.github/workflows/pages.yml` builds pull requests and deploys `dist/` from `main`. No change to DNS or either project subdomain is needed. The existing root `CNAME` is preserved; the custom domain for an Actions deployment is managed in Pages settings.

## Search appearance

- The homepage declares a 96 × 96 PNG favicon at `/assets/favicon-96.png`, rendered from the existing SVG artwork. Keep its public URL stable and regenerate it from `public/assets/favicon.svg` if the branding changes.
- The canonical homepage, social metadata, and WebSite/Person structured data are in `index.html`. The crawler files are `public/robots.txt` and `public/sitemap.xml`.
- After deployment, verify that the homepage, favicon, robots.txt and sitemap return HTTP 200 on the custom domain. In Google Search Console, submit the sitemap and request indexing for the homepage through URL Inspection. Google may take days or weeks to refresh its favicon and does not guarantee display.

## Image sources

- Lietuvos atlasas: the [atlas’s own seal illustration](https://github.com/AdrianMoroz/Lietuvos-Atlasas-Pilot/blob/45dd44f711e00cbd1acf5ae1368f55bcab2d60d5/src/assets/illustrations/seal-hero.png).
- The Last Disciple: a screenshot of the first playable courtyard from [the browser game](https://spooky.adrianmoroz.lt/), cropped to remove the interface.
- Ingredient Inspector: the [app’s original illustration](https://github.com/AdrianMoroz/ingredient-inspector/blob/56c42c0eaa2b94c3d251b8f2af70e3d64275229b/src/field-kit.svg), framed for the carousel.
- Vilnius Evac Sim: a screenshot of the [browser simulation](https://vilnius-evakuacija.alluringpin2.chatgpt.site/); map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
