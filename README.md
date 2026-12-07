# Green Acres — Harvest Market Price Board

A responsive, single-page harvest market board for a fictional farm stand, rebuilt with React, TypeScript and Vite. It preserves the sample produce and egg prices, browser-generated update date, sample delivery areas, and placeholder tap-to-call links. The wheat, harvest-red and dark-soil art direction evokes a hand-painted market board.

## Run locally

```sh
npm install
npm run dev
```

Create the production static site with `npm run build` (output: `dist/`) and serve it over HTTPS or localhost for PWA behavior. `npm run lint` runs the TypeScript check.

## Features

- Responsive, keyboard-accessible harvest market layout with reduced-motion support and lightweight layered depth.
- Local-only price editor: choose **Edit prices**, change an amount, then save; values persist in this browser only and can be reset to sample prices.
- Browser date display, sample delivery areas, and placeholder tap-to-call links.
- Installable PWA with custom harvest icons, manifest, cached app shell and offline fallback.
- Online/offline status indicator. No accounts, sync, APIs, or backend services.

## Sample-data notice

Green Acres, prices, product descriptions, delivery areas, and telephone number `(555) 014-0286` are fictional demonstration data. Confirm and replace them with the real business information before use. Prices do not update from a live source; only the displayed date is generated automatically. The Call buttons open the visitor's phone handler and use the placeholder number. Price edits are stored only in the current browser's local storage and are not transmitted.

## Hosting

Vercel can serve the Vite `dist/` output as a static site. The robots metadata intentionally sets `noindex,nofollow`, while routes and assets remain directly accessible.
