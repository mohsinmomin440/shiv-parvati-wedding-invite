# Shiv Parvati Wedding Invitation

An animated, responsive wedding invitation website with a Shiv-Parvati and Kailash theme.

Live site: https://mohsinmomin440.github.io/shiv-parvati-wedding-invite/

## Features

- "Tap to Enter" opening, then a scroll-driven story: a camera move from the night sky to Kailash, sideways event cards, a temple doorway that opens to full screen, photos that land one by one
- Smooth scrolling (Lenis), with a calmer version for visitors who prefer reduced motion
- Invitation card and full-screen photo viewer
- Live countdown, venue map with directions, RSVP through WhatsApp
- Ambient music toggle
- Layouts for phones, tablets, laptops and 4K screens

Built with React 19, Vite, Tailwind CSS v4, Framer Motion and Leaflet.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist`.

## Customise

Names, dates, events, venues, the countdown target and the WhatsApp number are all in `src/data/weddingData.js`. The page title and description are in `index.html`. Photos are in `src/assets`.

