# System Design Study Guide

A diagram-first system design interview study guide: 31 problem walkthroughs, 21 building blocks, 8 recurring patterns, and cheat sheets for trade-offs, numbers, APIs and tooling.

Inspired by Grokking the System Design Interview, Hello Interview's *System Design in a Hurry*, and Will's field notes. All content is written fresh.

## Run it

It's a static page with no build step. Either open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 4337
```

Then visit http://localhost:4337. Study progress is saved in your browser's localStorage.

## Layout

- `index.html`: the app shell
- `css/styles.css`: the visual system (white paper, ink borders, offset shadows, orange / pink / yellow / mint)
- `js/diagram.js`: a small box-and-arrow renderer. Diagrams are plain data: nodes on a column/row grid, plus edges
- `js/data/`: all content (`problems-*.js`, `concepts.js`, `patterns.js`, `reference.js`)
- `js/app.js`: the hash router and views

## Adding a problem

Push an object onto `SD.problems` in one of the `js/data/problems-*.js` files with `id`, `name`, `cat`, `level`, `aka`, `tldr`, `fr`, `nfr`, `est`, `api`, `data`, `diagram`, `flow`, `dives`, `trade` and `follow`. It shows up in the nav, the tables and search automatically.
