# AGENTS.md

A React app that lists talks on its home page and opens each one as slides or presenter notes.
It's a static site on GitHub Pages at `https://edriso.github.io/show-and-tell/`.

## Stack

React 19, React Router 8 (data mode), TypeScript 7, Vite 8, oxlint and Prettier. Node 24.

## Layout

```text
src/
  main.tsx               entry: mounts the router
  router.tsx             routes: /, /talks/:slug/, /talks/:slug/notes/, and not found
  home/HomePage.tsx      the talk list
  shared/
    deck/                the slide engine: <Deck>, <Slide> and deck.css (no talk styling)
    paths.ts             URL helpers and useTalkPaths() for links inside a talk
    TalkPage.tsx         finds a talk by slug and lazy-loads its slides or notes
    Layout.tsx, NotFound.tsx
  styles/                global.css (reset only) and site.css (home and not-found pages)
  talks/
    index.ts             registry: every ./<slug>/talk.ts, newest first
    types.ts             the TalkConfig shape
    <slug>/
      talk.ts            metadata and lazy loaders
      Deck.tsx           the slides
      Notes.tsx          presenter notes (optional)
      deck.css, notes.css  the talk's own theme
      assets/            images and videos, imported so Vite fingerprints them
public/talks/<slug>/     files served as-is: PDFs and standalone demo pages
```

## How a talk works

- **One folder per talk.** The folder name is the slug and the URL. Nothing else needs
  registering: `src/talks/index.ts` finds every `talk.ts`, and the build makes a page for its
  routes.
- **Each talk owns its look.** Scope every rule under the talk's root class (for example
  `.locket-deck`) with CSS nesting, so one talk's theme can't leak into another page. A talk can
  restyle the toolbar through the `--deck-*` variables in `src/shared/deck/deck.css`.
- **Slides are 1280 x 720** and scale to fit the window. Number and toolbar label come from
  `<Slide topic="...">`. Printing gives one slide per page on a named `deck` page.
- **Toolbar:** Previous, Next and the slide count always show, in a light style. All talks, Notes
  and Full screen show only on the first slide, the last talk slide and the very last slide.
  Elsewhere they appear when the toolbar is hovered or focused, so they stay reachable by keyboard.
- **Backup slides:** mark slides kept for questions with `<Slide backup>`. End stops before them,
  the toolbar drops the "of N" count there, and a link such as `#16` jumps to that slide.
- **Assets:** import images and videos from the talk's `assets/` folder. Only use
  `public/talks/<slug>/` for files that must keep their exact name, like PDFs or demo pages linked
  by URL. Link to them with `useTalkPaths().file('deck.pdf')`, never a hardcoded path.
- **Links inside a talk** use `useTalkPaths()` so a talk never hardcodes its own slug or the
  site's base path.
- **PDFs come from the site.** After changing slides or notes, run `npm run build && npm run
preview`, print the talk's slides and notes pages to PDF (Chrome, no headers), and save them over
  `public/talks/<slug>/deck.pdf` and `notes.pdf`.
- **Content is kept as presented.** When adding a talk from an existing deck, port the words as
  they are. Fix layout, not wording, unless asked.

## Writing a talk

The locket talk is the reference. New talks follow the same voice and shape.

- **One story, start to finish.** Follow one person through one task (the locket talk follows one
  shopper from search to order). Open with a small puzzle, come back to it mid-talk and close by
  answering it.
- **Every slide asks one question** a real person would ask, as the heading ("Will the button stay
  where I tap?"). The takeaway line under it answers it in one sentence.
- **Plain words.** Short sentences, contractions, no em dashes. Name a term only when the audience
  will hear it elsewhere, and explain it in one sentence the first time: "A crawler is a program
  that visits web pages so search tools can find them." Prefer "the page jumps" to "layout shift".
- **Show, then name.** A demo, screenshot or recording first, the jargon (LCP, CRO, AEO) after,
  in small print or in the notes.
- **The same strip on each check slide:** three short points, usually "Why it matters", "Check
  it" and "Keep as evidence". "Check it" is something a person can do today with a browser.
- **Honest numbers.** Label made-up data ("Example data"), say who a survey asked, link the
  source, and don't round a claim up. If 100 shoppers can't settle a result, say so.
- **Honest examples.** Demos are simulated and say so. Never present a trick (fake countdowns,
  fake scarcity) as a good result.
- **Slides stay light; notes carry the detail.** A slide has a heading, one visual and the strip.
  Steps, caveats and links go in the notes, under one section per check.
- **Questions get backup slides.** Put likely questions and short answers after the closing slide
  (`<Slide backup>`), plus a one-page cheat sheet.
- **The presenter script is spoken English.** One timeline entry per slide with its start time,
  adding up to the talk length. Lines to say go in quotes, stage directions ("Pause for answers.",
  "Point left.") stay plain. Ask the room questions and wait for answers. Plan a fallback for any
  demo that can fail ("If the audio fails, explain the difference yourself.").
- **Nobody's name on the pages.** No presenter name on slides, notes or PDFs, and no client names,
  revenue or internal setup details. The site is public.

## Conventions

- Function components and named exports, except the default export a lazy loader needs.
- One component per file when it's exported (oxlint's fast-refresh rule enforces it).
- Comments only for a decision that isn't obvious from the code.
- Plain, short English in the UI and docs. No em dashes. Talk wording follows "Writing a talk".
- Accessibility: every image has real alt text, every slide is labelled by its heading, videos
  have an `aria-label`, and focus stays visible.

## Checks

Run before every commit. CI runs the same ones and won't deploy if they fail.

```sh
npm run check   # oxlint, tsc -b, prettier --check
npm run build
```

`npm run format` fixes formatting. `public/talks/` is skipped by Prettier on purpose.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` to GitHub
Pages. `vite.config.ts` sets `base: '/show-and-tell/'` and copies `index.html` into every route
folder (plus `404.html`), because GitHub Pages has no single-page-app fallback. Change `base` if
the repo is renamed.
