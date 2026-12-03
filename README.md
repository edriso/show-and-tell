# Show and tell

Talks I've given, with the slides, presenter notes and demos.

**Live:** https://edriso.github.io/show-and-tell/

## Talks

| Date       | Talk                                                                                              | Event                       |
| ---------- | ------------------------------------------------------------------------------------------------- | --------------------------- |
| 2026-12-04 | [Would I buy this locket?](https://edriso.github.io/show-and-tell/talks/would-i-buy-this-locket/) | NoTambourine · Learn Friday |

## Presenting

Open a talk, then use the arrow keys (or the toolbar) to move between slides, and press `F` for
full screen. The URL keeps the slide number (`#5`), so a reload stays where you were. Printing the
slides page gives one slide per page, with stills in place of the videos.

## Run it locally

Needs Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev      # local server with hot reload
npm run check    # lint, typecheck and format check
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Add a talk

1. Make a folder in `src/talks/<slug>/`. The folder name is the URL.
2. Add `talk.ts` with the title, date, event, summary and loaders for the slides and notes.
3. Build the slides in `Deck.tsx` with `<Deck>` and `<Slide>` from `src/shared/deck`, and give the
   talk its own stylesheet. Notes are optional.
4. Put files that must stay as they are (PDFs, standalone demo pages) in `public/talks/<slug>/`.

The home page picks the talk up by itself. [AGENTS.md](AGENTS.md) has the full conventions.

## Deploy

Every push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

Built with React, React Router, TypeScript and Vite.
