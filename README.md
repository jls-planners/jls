# JLS Planners & Constructions landing page

Landing page for Er. Gorantala Jagadeeshwar, GWMC and KUDA Licensed Technical Person, Hanumakonda.
Built with React 18 and Vite 5.

## Commands

```
npm install
npm run dev       # http://localhost:5174
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Project structure

```
brand/                      original source files (not served)
  visiting-card.jpeg          business details came from here
  logo-reference.png          logo source
  jagadeeshwar-original.png   full resolution portrait
public/                     served as is
  favicon.png, apple-touch-icon.png, og-image.jpg
  images/                     logo, mark and engineer photos (generated)
scripts/
  prepare-images.py         regenerates public/ images from brand/
src/
  main.jsx                  entry point
  App.jsx                   routes: /, /privacy, /terms, anything else shows 404
  content/site.js           ALL business facts and copy in English (phone, address, services, FAQ)
  content/site.te.js        Telugu text for the same content, matched to site.js by position
  i18n/                     LanguageContext (routing and toggle), strings.js (interface text), pages.js (legal pages)
  components/
    layout/                 Nav, Footer, MobileBar, WhatsAppFab
    sections/               Hero, CredStrip, Why, Services, Tagline, Process, About, Location, Faq, Contact
    ui/                     Icon, FormField, PlanDrawing
  pages/                    Home, Privacy, Terms, NotFound
  hooks/                    useRevealAll, useActiveSection, useInView
  lib/                      motion, validation
  styles/global.css         design tokens, text styles and all component styles
archive/static-html/        earlier plain HTML version, kept for reference
```

## Languages

English lives at `/`, Telugu at `/te` (also `/te/privacy`, `/te/terms`). The toggle in the top bar swaps
language without reloading and the choice is remembered in the browser. Telugu text was drafted for review:
have a native speaker read `src/content/site.te.js`, `src/i18n/strings.js` (the `te` block) and
`src/i18n/pages.js` before going live.

When you change English copy, change the Telugu next to it in the same commit.

## Editing content

Change phone numbers, address, services, FAQ answers and the engineer's details in
`src/content/site.js`. Components read from there, so nothing else needs to change.

To replace a photo or the logo, swap the file in `brand/` and run `python scripts/prepare-images.py`.

## Hosting

The site uses real paths (`/privacy`, `/terms`), so the host must serve `index.html` for unknown paths:
a Netlify `_redirects` line `/* /index.html 200`, a Vercel rewrite, or the equivalent on your server.
