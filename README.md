# Chandigarh — Tourism, Sports & Nearby Getaways

Mobile-first, offline-capable static Progressive Web App (PWA) visitor guide for Chandigarh, built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Verbatim visitor guide covering 10 places in Chandigarh, 10 prominent sports, 10 nearby getaways, official portal directory links, helpline (`1800 180 2116`), and practical visitor notes.
- Exact GPS coordinates and direct map pin links (`https://www.google.com/maps/search/?api=1&query=<lat>,<lng>`) on every spot card.
- Real-time client-side search filtering, sticky section navigation, and distance filter pills (`All (10)`, `Under 50 km (Day Trips)`, `100+ km (Hill & Pilgrimage Trips)`).
- Cache-first Service Worker (`sw.js`) with build-time asset precaching and local bundled fonts (`Newsreader` and `Plus Jakarta Sans`) for 100% offline use after initial load.

## Commands

```bash
npm install
npm run typecheck
npm test
npm run build
npm run preview
```
