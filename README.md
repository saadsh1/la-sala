# LA SALA — Next.js project

A conversion of the supplied **la-sala(2).html** into a standalone Next.js App Router application, retaining the source's design and content.

## Getting started

Requires Node.js **20.9+** and npm. From the extracted project directory:

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

Run the included source/asset checks with `npm test`.

## Routes

| URL | Page |
|---|---|
| / | Home |
| /about | Our story |
| /menu | Menu |
| /kitchen | Kitchen |
| /visit | Visit / reservation request |

## Project structure

```
app/                    App Router layout, favicon, individual JSX pages
components/             Shared navigation, header, footer, client animation lifecycle
lib/dishes.js           Homepage dish data
lib/images.js           Homepage image map
lib/effects/            GSAP/ScrollTrigger, interactive dish selector, form, scroll effects
styles/                 Original per-page styling and shared footer styles
public/images/          Original extracted local image assets
tests/                  Source and asset checks
package-lock.json       Locked npm dependencies
```

## Implementation notes

- The pages are actual server-rendered React JSX, not iframes or embedded HTML documents. Navigation uses normal page links so that each page's original global styles and scroll effects stay isolated. No hash-router wrapper is needed.
- Shared header and footer render the route's active navigation link. The original animated LA SALA wordmark, heading scales, arrow icons and scroll effects are retained.
- GSAP and ScrollTrigger are installed locally through npm rather than loaded from a CDN. The original responsive styles are kept, with a small horizontal-overflow guard on Home. Images were extracted from the supplied HTML without re-encoding; identical images are deduplicated. Plain image tags preserve the original crop, sizing and dynamic animation behavior.
- The original Big Shoulders Display and Manrope typefaces are bundled locally as WOFF2 files from Fontsource (licenses included in public/fonts), avoiding an external Google Fonts request. 
- The Visit reservation form validates input and generates a copyable request and mailto draft. It does **not** submit or confirm a real reservation. The source's sample email `ciao@lasala.example` and address must be replaced with the restaurant's real details before deployment. Add an authenticated booking service/API if you want reservations submitted online.
- Page metadata and the original favicon are included. The app can deploy to Vercel or another Node.js host using the production commands above. The package intentionally excludes node_modules and build output; install with npm ci on your machine.

## Editing

Change content in the corresponding `app/**/page.jsx` file; the home pasta selection data lives in `lib/dishes.js`. Edit the page's CSS in `styles/`; shared navigation and footer live in `components/`. The original JS animation timings and interactions are in `lib/effects/`.
