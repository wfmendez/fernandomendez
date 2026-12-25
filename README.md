# Fernando Mendez — Portfolio

A developer portfolio built with **Next.js (App Router) + TypeScript**. The home page is a ride:
one railway in 3D, driven by scroll, that crosses a real place for each project (Miami, Lima, Utah,
Madrid, the Andes, Cambridge, Caracas) and then shows the project in its own colours. The other
pages are a working notebook ("Cuaderno"): ruled paper, ink, a red margin line and handwritten
notes, with a logbook of how each project was built.

```
├── ride/                  # The home page: a page of its own, in plain HTML, CSS and JavaScript
│   ├── src/shell.html     # Its words, one section for each stop
│   ├── src/style.css      # Its styles, with a panel in the colours of each project
│   ├── src/places/        # One file for each place on the line
│   ├── src/*.js           # The engine (three.js), the ride, the passages, the sound
│   ├── img/               # Screenshots in the panels, and a still of each stop for browsers without WebGL
│   ├── build.mjs          # Joins it all into public/ride/<hash>/ and .ride/home.html
│   └── stills.mjs         # Makes the stills again after a place changes
├── app/
│   ├── route.ts           # Home: answers with the ride and adds the site's metadata
│   ├── layout.tsx         # Layout of the other pages: fonts, shared metadata, page effects
│   ├── globals.css        # Styles of the other pages (responsive, reduced motion, touch)
│   ├── about/page.tsx     # About: bio, skills, experience, education, service
│   ├── archive/           # Full project + work history tables (page.tsx, archive.css)
│   ├── work/[slug]/       # Project logbooks (case studies) generated from data/cases.ts
│   ├── not-found.tsx      # Branded 404
│   ├── robots.ts          # /robots.txt
│   └── sitemap.ts         # /sitemap.xml
├── components/            # Navbar, Footer, CommandPalette, CodeBlock, HandNote, icons…
├── data/                  # Page content: projects, case logbooks, experience, skills, site constants
├── assets/projects/       # Project screenshots (imported by data/cases.ts)
├── lib/                   # Scroll effects and small helpers
├── public/assets/         # Favicon + social share image
└── next.config.ts         # Security/cache headers and redirects from the old *.html URLs
```

### Changing the ride

`npm run dev` and `npm run build` join the ride first. After editing something in `ride/` while the
dev server runs, run `npm run ride` and reload.

After changing how a place looks, make its stills again (needs Edge or Chrome installed):

```bash
node ride/build.mjs --out ride/.preview/viaje.html
node ride/stills.mjs --page ride/.preview/viaje.html
```

For the other pages most edits happen in `data/`: add a project to `data/projects.ts` or a role to
`data/experience.ts` and the pages pick it up.

### Adding a project logbook

1. Add screenshots to `assets/projects/`.
2. Add an entry to `data/cases.ts`: facts, stats, the week index and the dated log entries.
   A good first draft comes from the project's history:
   `git log --reverse --date=short --format='%ad %s'`. Keep the entries that tell a decision or a
   visible change, and rewrite them in plain language.
3. Link it from the project's panel in `ride/src/shell.html`.
4. Optionally give an entry a `code` excerpt (file, language, caption and the real source). It is
   highlighted at build time with Shiki, so the page ships no highlighting JavaScript.

---

## 🖥️ Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

---

## 🖼️ Social image

`public/assets/og-image.png` (1200×630) is generated from `og-image.svg`. If you edit the SVG,
re-export it:
`npx sharp-cli -i public/assets/og-image.svg -o public/assets/og-image.png resize 1200 630`.
Verify the share preview with [opengraph.xyz](https://www.opengraph.xyz) after deploying.

---

## 🚀 Deploy

- **Vercel:** import the repo at [vercel.com/new](https://vercel.com/new). `vercel.json` pins the
  Next.js framework preset, so older project settings from the static-site days don't apply.
- **Netlify:** connect the repo; `netlify.toml` sets the build command and Netlify applies
  its Next.js runtime.

Security and cache headers live in `next.config.ts`, so they apply on any host.

---

## 🛠️ Tech

Next.js · React · TypeScript · three.js · `next/font` (Bricolage Grotesque, Instrument Sans, JetBrains Mono,
Caveat) · Shiki.

Press <kbd>/</kbd> or <kbd>⌘K</kbd> / <kbd>Ctrl K</kbd> on any page but the home for the command palette.

## ♿ Accessibility & performance notes

- Respects `prefers-reduced-motion`: the ride changes stop by a dissolve, and reveals and smooth scrolling are turned off.
- The ride is ordinary HTML first: without WebGL or JavaScript every stop is a section that can be read and followed by keyboard.
- The picture lowers its own resolution on slower machines to stay smooth.
- The command palette is a modal combobox: arrow keys move, Enter opens, Escape closes and returns focus.
- Screenshots use `next/image` with blur placeholders and responsive sizes.
- Decorative SVGs are hidden from screen readers; keyboard focus is visible throughout.
