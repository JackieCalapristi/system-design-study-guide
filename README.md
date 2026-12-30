# System Design Study Guide

A diagram-first system design interview study guide: 31 problem walkthroughs, 21 building blocks, 8 recurring patterns, and cheat sheets for trade-offs, numbers, APIs and tooling.

Inspired by Grokking the System Design Interview, Hello Interview's *System Design in a Hurry*, and Will's field notes. All content is written fresh.

## Run it

Built with TypeScript and Vite. Install once, then start the dev server:

```bash
npm install
npm run dev
```

`npm run check` type-checks everything (the content included) and `npm run build` writes the site to `dist/`.

Study progress is saved in your browser's localStorage. Pushing to `main` builds and deploys to GitHub Pages.

## Layout

- `index.html`: the app shell
- `css/styles.css`: the visual system (white paper, ink borders, offset shadows, orange / pink / yellow / mint)
- `src/diagram.ts`: a small box-and-arrow renderer. Diagrams are plain data: nodes on a column/row grid, plus edges
- `src/types.ts`: the shape of every problem, concept and cheat sheet
- `src/data/`: all content (`problems-*.ts`, `concepts.ts`, `patterns.ts`, `reference.ts`, `videos.ts`)
- `src/main.ts`: the hash router and views

## Adding a problem

Add an object to the array in one of the `src/data/problems-*.ts` files with `id`, `name`, `cat`, `level`, `aka`, `tldr`, `fr`, `nfr`, `est`, `api`, `data`, `diagram`, `flow`, `dives`, `trade` and `follow`. The `Problem` type in `src/types.ts` flags anything missing. It shows up in the nav, the tables and search automatically.
