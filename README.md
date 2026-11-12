# Green Acres — Harvest Market Price Board

A responsive, single-page harvest market board for a fictional farm stand. It retains the sample produce/egg prices, browser-generated update date, sample delivery areas, and tap-to-call links. The wheat, harvest-red and dark-soil art direction evokes a hand-painted market board.

## Run locally

No build step or package installation is required. Open `index.html` directly for the board, or serve this folder over localhost to enable service-worker/PWA behavior:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Features

- Responsive, keyboard-accessible harvest market layout with reduced-motion support.
- Local-only price editor: select **Edit prices**, change an amount, then save; values persist in this browser only and can be reset to the sample prices.
- Browser date display, sample delivery areas, and placeholder tap-to-call links.
- Installable PWA with app manifest, custom icons, cached app shell and offline fallback.
- Online/offline status indicator. No accounts, sync, APIs, or backend services.

## Sample-data notice

Green Acres, prices, product descriptions, delivery areas, and telephone number `(555) 014-0286` are fictional demonstration data. Confirm and replace them with the real business information before use. Prices do not update from a live source; only the displayed date is generated automatically. The Call buttons open the visitor's phone handler and use the placeholder number. Price edits are stored only in the current browser's local storage and are not transmitted.

## Technology

Plain HTML, CSS and vanilla JavaScript. No backend, build tools, or package dependencies. Google Fonts are an optional externally hosted font enhancement; system fallbacks are included. Nothing is submitted or synchronized.

## Hosting recommendation

The site can be published as static files with HTTPS; Vercel, Netlify or Manus static hosting are suitable. A secure origin (HTTPS or localhost) is required for service-worker and install support.
