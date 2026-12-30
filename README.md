# Fernando Mendez: portfolio

The home page is a gallery of projects. Each one opens a page with what it does, my part, the numbers,
short recordings of the product, what went well and what went wrong. In English, Spanish and Portuguese.
Built with **Next.js (App Router) and TypeScript**, and plain CSS. The only browser code of its own plays the
recordings and the drawings when they come into view.

```
├── app/
│   ├── (en)/              # The English pages, without a prefix: /, /about, /work/…
│   ├── [lang]/            # The same pages in Spanish and Portuguese: /es, /pt
│   ├── globals.css        # All the styles
│   └── global-not-found.tsx, robots.ts, sitemap.ts
├── views/                 # The pages themselves, shared by the three languages
├── components/            # Navbar, Footer, ProjectTile, Clip (a recording), Scenes, ProjectArt and
│                          # PrivateScenes (drawings), BuildLog, Versions, Sequel, CodeBlock, icons
├── data/                  # Every text in English
│   ├── projects.ts        # Texts, numbers and colours of each project, in the order of the gallery
│   ├── pictures.ts        # Its pictures
│   ├── scenes.ts          # Its recordings, with a title and a sentence
│   ├── scenes-private.ts  # The drawings that take their place when the system is private
│   ├── cases.ts           # The step-by-step log that some projects have (two are in case-*.ts)
│   ├── versions.ts        # Every design a site has had, when it changed face several times
│   ├── experience.ts, about.ts, site.ts
├── content/               # es.json and pt.json: from each English text to its translation
├── lib/i18n.ts            # Finds the translation and builds the addresses of each language
├── scripts/texts.mjs      # Lists the texts that have no translation
├── assets/projects/       # Screenshots
├── public/clips/          # Recordings: a webm, an mp4 and a first picture for each one
└── next.config.ts         # Headers and redirects from old addresses
```

## Add or change a project

1. Edit `data/projects.ts`. The projects with `featured: true` are shown large at the top of the home page, and the rest go
   below as small cards. Four or five featured ones look best.
2. Put a screenshot in `assets/projects/` and name it in `data/pictures.ts`. A private project can have a
   drawing in `components/ProjectArt.tsx` instead.
3. Optionally add recordings to `public/clips/` and `data/scenes.ts`, and a log to `data/cases.ts`. A good
   first draft of the log comes from the project's history: `git log --reverse --date=short --format='%ad %s'`.
   Browsers keep the files of `/clips` for a week, so give a new recording a new name.
4. Run `npm run texts` and add the new texts to `content/es.json` and `content/pt.json`. The build stops
   if one is missing.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`, `npm run texts`.

## Picture for sharing

`public/assets/og-projects.jpg` (1200×630), with `-es` and `-pt` versions. Files in `/assets` are cached for a
year, so give new pictures a new name and change it in `views/share.ts` and `data/site.ts`.

## Deploy

Vercel builds the main branch. `netlify.toml` has the settings for Netlify.
