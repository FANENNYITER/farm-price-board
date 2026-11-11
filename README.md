# Green Acres — Daily Farm Price Board

A polished, responsive, single-page price board for a fictional farm stand. It features a clearly itemized produce/egg price list, the browser's current date as the update date, sample delivery areas, and tap-to-call links.

## Run locally

No build step or package installation is required. Open `index.html` directly in a browser, or start a local static server from this folder:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Key features

- Responsive layouts for desktop and mobile.
- Price table for eggs, tomatoes, and peppers with per-item descriptions.
- Update date automatically rendered from the visitor's browser date.
- Delivery areas and prominent call links using a placeholder telephone number.
- Original inline SVG produce illustration; no image assets or external image dependencies.
- Semantic sections, descriptive links, and reduced-motion support.

## Sample-data notice

Green Acres, prices, product descriptions, delivery areas, and telephone number `(555) 014-0286` are fictional demonstration data. Confirm and replace them with the real business information before use. Prices do not update from a live source; only the displayed date is generated automatically. The Call buttons open the visitor's phone handler and use the placeholder number.

## Technology

Plain HTML, CSS, and vanilla JavaScript. No backend, build tools, package dependencies, or browser storage are needed. Nothing is submitted or persisted.

## Hosting recommendation

**Netlify** is recommended for this static project: it can publish the folder as-is without a build pipeline, with straightforward HTTPS and custom-domain support. Vercel or Manus static hosting are also suitable.
