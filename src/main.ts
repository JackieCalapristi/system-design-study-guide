/* System Design Study Guide: hash-routed single page app. */
import { SD } from "./data";
import * as D from "./diagram";
import type { Diagram } from "./diagram";
import type { Category, CategoryId, Concept, Pattern, Problem, Video, VideoKind } from "./types";
/** Look up an element that the page is known to have. */
function $<T extends HTMLElement = HTMLElement>(sel: string): T {
  const el = document.querySelector<T>(sel);
  if (!el) throw new Error(`Missing element: ${sel}`);
  return el;
}
const esc = (s: unknown): string => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const catById: Record<string, Category> = Object.fromEntries(SD.categories.map((c) => [c.id, c]));
const probById: Record<string, Problem> = Object.fromEntries(SD.problems.map((p) => [p.id, p]));
const conceptById: Record<string, Concept> = Object.fromEntries(SD.concepts.map((c) => [c.id, c]));
const patternById: Record<string, Pattern> = Object.fromEntries(SD.patterns.map((p) => [p.id, p]));
const probsIn = (cat: string): Problem[] => SD.problems.filter((p) => p.cat === cat);

/* ---------- Progress (localStorage) ---------- */
const KEY = "drawn-to-scale:v1";
type Bucket = "problems" | "concepts" | "checklist" | "patterns";
/** What you've marked as studied, by id (checklist items by index) */
type State = Record<Bucket, Record<string, boolean>>;
const state: State = Object.assign({ problems: {}, concepts: {}, checklist: {}, patterns: {} }, JSON.parse(localStorage.getItem(KEY) || "{}"));
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const toggle = (bucket: Bucket, id: string): void => { state[bucket][id] = !state[bucket][id]; if (!state[bucket][id]) delete state[bucket][id]; save(); };
const studiedCount = () => Object.keys(state.problems).filter((k) => probById[k]).length;

/* ---------- Bits ---------- */
const STAR = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z"/></svg>`;
const eyebrow = (t: string): string => `<div class="eyebrow"><span class="star">${STAR}</span><span>${esc(t)}</span></div>`;
const spikes = `<svg class="spike up" viewBox="0 0 56 26" style="left:calc(25% - 28px)"><path d="M0 26 Q28 26 28 0 Q28 26 56 26Z"/></svg>
  <svg class="spike down" viewBox="0 0 56 26" style="left:calc(75% - 28px)"><path d="M0 26 Q28 26 28 0 Q28 26 56 26Z"/></svg>`;
const dots = (n: number): string => `<span class="dots" title="Difficulty ${n} of 3">${"●".repeat(n)}<span class="off">${"●".repeat(3 - n)}</span></span>`;
const levelName = (n: number): string => ["", "Warm-up", "Core", "Hard"][n];
const chip = (cat: CategoryId): string => `<span class="chip ${catById[cat].color}">${esc(catById[cat].short)}</span>`;
const statusChip = (done: boolean | undefined): string => done ? `<span class="chip orange">Studied</span>` : `<span class="chip pink">To study</span>`;
const sectionHead = (title: string, num?: string): string => `<div class="section-head">${num ? `<span class="num">${num}</span>` : ""}<h2>${esc(title)}</h2><div class="rule"></div></div>`;
const ticks = (items: string[], color = ""): string => `<ul class="ticks ${color}">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const legend = `<div class="legend"><span><i></i>sync</span><span><i class="dash"></i>async</span><span><span class="badge">1</span>flow step</span></div>`;
/** A diagram drawn from data, or hand-drawn SVG markup. */
type Drawing = Diagram | { svg: string };
const diagramCard = (title: string, d: Drawing, extra = ""): string => `<div class="diagram"><div class="diagram-bar"><span>${esc(title)}</span>${extra || legend}</div>${"svg" in d ? `<div class="custom">${d.svg}</div>` : D.render(d)}</div>`;
/** [number, label, subtitle] */
type Stat = [string | number, string, string?];
const stats = (items: Stat[]): string => `<div class="stats">${items.map(([n, l, s]) => `<div class="stat"><div class="n">${esc(n)}</div><div class="l">${esc(l)}</div>${s ? `<div class="s">${esc(s)}</div>` : ""}</div>`).join("")}${spikes}</div>`;
const apiList = (rows: [string, string, string][]): string => `<ul class="api">${rows.map(([v, p, d]) => `<li><span class="verb ${esc(v)}">${esc(v)}</span><span class="path">${esc(p)}</span><span class="desc">${esc(d)}</span></li>`).join("")}</ul>`;

const videoCard = ([id, title, channel, kind]: Video): string => `<a class="video" href="https://www.youtube.com/watch?v=${esc(id)}" target="_blank" rel="noopener">
    <div class="thumb"><img src="https://i.ytimg.com/vi/${esc(id)}/mqdefault.jpg" alt="" loading="lazy"><span class="play">▶</span></div>
    <div class="vbody"><span class="chip ${kind === "mock" ? "orange" : "yellow"}">${kind === "mock" ? "Mock interview" : "Walkthrough"}</span><b>${esc(title)}</b><span class="muted">${esc(channel)} ↗</span></div></a>`;
const videoGrid = (list: Video[]): string => `<div class="videos">${list.map(videoCard).join("")}</div>`;
const allVideos = (): Video[] => Object.values(SD.videos).flat().filter((v, i, a) => a.findIndex((x) => x[0] === v[0]) === i);

const problemRows = (list: Problem[]): string => `<table class="table"><thead><tr><th class="num">#</th><th>Problem</th><th class="hide-sm">Type</th><th class="hide-sm">Difficulty</th><th>Status</th></tr></thead><tbody>
  ${list.map((p, i) => `<tr data-href="#/p/${p.id}"><td class="num">${String(i + 1).padStart(2, "0")}</td><td><a class="t" href="#/p/${p.id}" style="text-decoration:none">${esc(p.name)}</a><span class="aka">${esc(p.aka)}</span></td><td class="hide-sm">${chip(p.cat)}</td><td class="hide-sm">${dots(p.level)} <span class="muted" style="font-size:13px">${levelName(p.level)}</span></td><td>${statusChip(state.problems[p.id])}</td></tr>`).join("")}
</tbody></table>`;

/* ---------- Icons for nav ---------- */
const ic = (d: string): string => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS: Record<string, string> = {
  home: ic('<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>'),
  framework: ic('<rect x="4" y="3" width="16" height="18"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
  blocks: ic('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>'),
  patterns: ic('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7.5l3 8M16 7.5l-3 8M8.5 6h7"/>'),
  tradeoffs: ic('<path d="M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z"/>'),
  numbers: ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  api: ic('<path d="M8 6 2 12l6 6M16 6l6 6-6 6"/>'),
  toolbox: ic('<rect x="2" y="8" width="20" height="12"/><path d="M8 8V5h8v3M2 13h20"/>'),
  play: ic('<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>'),
  list: ic('<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>'),
  resources: ic('<path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M4 16a4 4 0 0 1 4-4h12"/>'),
  storage: ic('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
  social: ic('<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6"/>'),
  realtime: ic('<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19 5a10 10 0 0 1 0 14M5 19A10 10 0 0 1 5 5"/>'),
  search: ic('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>'),
  location: ic('<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>'),
  commerce: ic('<path d="M3 4h2l2.5 11h11L21 7H6.5"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>'),
  infra: ic('<rect x="3" y="4" width="18" height="6"/><rect x="3" y="14" width="18" height="6"/><path d="M7 7h.01M7 17h.01"/>'),
};

function navHtml(active: string): string {
  const link = (href: string, key: string, label: string, icon: string, count?: number) => `<a href="${href}" class="${active === key ? "active" : ""}">${ICONS[icon]}<span>${label}</span>${count !== undefined ? `<span class="count">${count}</span>` : ""}</a>`;
  return `
    <div class="nav-label">Study</div>
    ${link("#/", "home", "Home", "home")}
    ${link("#/framework", "framework", "Framework", "framework")}
    ${link("#/concepts", "concepts", "Building blocks", "blocks", SD.concepts.length)}
    ${link("#/patterns", "patterns", "Patterns", "patterns", SD.patterns.length)}
    ${link("#/tradeoffs", "tradeoffs", "Trade-offs", "tradeoffs")}
    ${link("#/numbers", "numbers", "Numbers", "numbers")}
    ${link("#/apis", "apis", "API design", "api")}
    ${link("#/toolbox", "toolbox", "Toolbox", "toolbox")}
    <div class="nav-label">Problems</div>
    ${link("#/problems", "problems", "All problems", "list", SD.problems.length)}
    ${link("#/watch", "watch", "Watch it done", "play", allVideos().length)}
    ${SD.categories.map((c) => link(`#/c/${c.id}`, "cat:" + c.id, c.short, c.id, probsIn(c.id).length)).join("")}
    <div class="nav-label">More</div>
    ${link("#/resources", "resources", "Resources", "resources")}`;
}

function meHtml(): string {
  const n = studiedCount(), total = SD.problems.length;
  return `<div class="avatar">J</div><div class="who"><b>${n} of ${total} problems studied</b><span class="muted">saved in this browser</span><div class="meter"><i style="width:${(n / total) * 100}%"></i></div></div>`;
}

/* ---------- Hero art ---------- */
function heroArt(): string {
  const sq = (x: number, y: number, f = "#fff") => `<rect x="${x}" y="${y}" width="80" height="80" fill="${f}" stroke="#0a0a0a" stroke-width="1.5"/>`;
  const star = (x: number, y: number, s: number) => `<path transform="translate(${x - s / 2},${y - s / 2}) scale(${s / 100})" d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z" fill="#0a0a0a"/>`;
  const ring = "DRAW · SCALE · TRADE-OFF · REPEAT · ";
  return `<svg viewBox="0 0 640 560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Boxes and arrows illustration">
    <defs><path id="ringpath" d="M520 150 m-62 0 a62 62 0 1 1 124 0 a62 62 0 1 1 -124 0"/></defs>
    ${[[120, 200], [200, 200], [280, 200], [360, 200], [440, 200], [520, 200], [40, 280], [120, 280], [520, 280], [600 - 0, 280], [40, 360], [120, 360], [520, 360], [200, 440], [280, 440], [520, 440], [520, 40]].map(([x, y]) => sq(x, y)).join("")}
    ${sq(520, 40, "#fff")}<rect x="520" y="80" width="40" height="40" fill="#f6d5f0" stroke="#0a0a0a" stroke-width="1.5"/>
    <circle cx="520" cy="150" r="80" fill="#fff" stroke="#0a0a0a" stroke-width="1.5"/>
    <text font-family="IBM Plex Mono,monospace" font-size="12.5" letter-spacing="3.2"><textPath href="#ringpath">${ring}</textPath></text>
    ${star(520, 150, 70)}
    <rect x="92" y="262" width="472" height="172" rx="86" fill="#0a0a0a" transform="translate(10,14)"/>
    <rect x="92" y="262" width="472" height="172" rx="86" fill="#f6d5f0" stroke="#0a0a0a" stroke-width="2"/>
    <circle cx="178" cy="348" r="58" fill="#ff6a00" stroke="#0a0a0a" stroke-width="2"/>
    <circle cx="178" cy="348" r="44" fill="none" stroke="#fff" stroke-width="1.5"/>
    <g fill="none" stroke="#0a0a0a" stroke-width="2.2"><rect x="158" y="330" width="40" height="28" rx="3"/><path d="M170 366h16M178 358v8"/></g>
    <g stroke="#0a0a0a" stroke-width="2" fill="#fff">
      <rect x="262" y="328" width="60" height="40" rx="20" fill="#ffe600"/>
      <rect x="358" y="312" width="58" height="30"/><rect x="358" y="354" width="58" height="30"/>
      <path d="M452 322 a24 7 0 0 0 48 0 v44 a24 7 0 0 1 -48 0z" fill="#fff"/><ellipse cx="476" cy="322" rx="24" ry="7"/>
    </g>
    <g stroke="#0a0a0a" stroke-width="2" fill="none"><path d="M238 348h22M322 348h18v-21h16M340 348v21h16M416 327h18v21h16M416 369h18v-21"/></g>
    ${star(600, 470, 80)}${star(240, 520, 90)}
    ${sq(-40 + 40, 470)}
  </svg>`;
}

/* ---------- Views ---------- */
type Views = {
  [name in "home" | "framework" | "tradeoffs" | "numbers" | "apis" | "toolbox" | "problems" | "resources" | "notFound"]: () => string;
} & {
  concepts: (group: string | null) => string;
  concept: (id: string) => string;
  patterns: (id: string | undefined) => string;
  category: (catId: string) => string;
  problem: (id: string) => string;
  watch: (kind: string | null) => string;
  search: (q: string) => string;
};
const views = {} as Views;

views.home = () => {
  const next = SD.problems.filter((p) => !state.problems[p.id]).slice(0, 6);
  return `
    <section class="hero">
      <div>
        ${eyebrow("System design study guide")}
        <h1>DRAW IT.<br>SCALE IT.</h1>
        <p class="lede">The classic system design interview questions, each as an annotated diagram plus a one-page cheat sheet. Building blocks, patterns, trade-offs and numbers sit one tab away.</p>
        <div class="cta"><a class="btn" href="#/framework">Start with the framework</a><a class="btn ghost" href="#/problems">Browse problems</a></div>
      </div>
      <div class="art">${heroArt()}</div>
    </section>
    ${stats([[SD.problems.length, "Problems", "full walkthroughs"], [SD.concepts.length, "Building blocks", "with diagrams"], [SD.patterns.length, "Patterns", "that repeat everywhere"], [studiedCount(), "Studied", `${SD.problems.length - studiedCount()} to go`]])}
    <div class="page-head" style="margin-top:56px"><h2 style="margin:0">${next.length ? "Up next" : "All studied. Run them again."}</h2><a class="btn small" href="#/problems">View all problems</a></div>
    <div style="margin-top:22px">${problemRows(next.length ? next : SD.problems.slice(0, 6))}</div>
    ${sectionHead("Problem types")}
    <div class="grid auto">${SD.categories.map((c) => `<a class="concept" href="#/c/${c.id}"><div class="body"><div class="meta" style="margin:0 0 10px"><span class="chip ${c.color}">${probsIn(c.id).length} problems</span>${ICONS[c.id]}</div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p></div></a>`).join("")}</div>`;
};

views.framework = () => {
  const F = SD.framework;
  return `
    ${eyebrow("45 minutes, every time")}
    <div class="page-head"><h1>The Framework</h1></div>
    <p class="lede">There's no single right answer. Interviewers want to see you scope a fuzzy problem, cover a lot of ground, and talk through trade-offs. Walk in with a plan and draw the formula first.</p>
    ${sectionHead("The formula: draw this first", "01")}
    ${diagramCard("Client → LB → servers → services → cache / DB / queue", F.formula)}
    ${sectionHead("Pacing", "02")}
    <div class="timeline">${F.steps.map((s) => `<div style="flex:${s.flex}"><span class="min">${s.min} min</span><b>${esc(s.name)}</b><p>${esc(s.body)}</p></div>`).join("")}</div>
    <div class="grid two" style="margin-top:22px">
      <div class="card"><h3>Interview checklist</h3><p class="muted" style="margin:0 0 8px;font-size:14px">Tick through it on a practice run. Saved in this browser.</p>
        ${F.checklist.map((c, i) => `<label class="check"><input type="checkbox" data-check="${i}" ${state.checklist[i] ? "checked" : ""}><span>${esc(c)}</span></label>`).join("")}
        <button class="btn small ghost" data-reset-check style="margin-top:14px">Reset checklist</button>
      </div>
      <div class="card"><h3>Phrases that buy you credit</h3>${ticks(F.phrases, "yellow")}</div>
    </div>
    ${sectionHead("Key patterns to have ready", "03")}
    <div class="grid three">${F.patterns.map(([n, d, id]) => `<a class="concept" href="#/concepts/${id}"><div class="body"><h3>${esc(n)}</h3><p>${esc(d)}</p></div></a>`).join("")}</div>
    ${sectionHead("Watch before your first practice run", "04")}
    ${videoGrid(SD.generalVideos)}
    ${sectionHead("Diagram legend", "05")}
    ${diagramCard("Every diagram uses these shapes", {
      nodes: [
        { id: "a", t: "client", c: 0, r: 0, label: "Client" }, { id: "b", t: "lb", c: 1, r: 0, label: "Load balancer" }, { id: "c", t: "service", c: 2, r: 0, label: "Service" }, { id: "d", t: "worker", c: 3, r: 0, label: "Workers" }, { id: "e", t: "external", c: 4, r: 0, label: "Third party" },
        { id: "f", t: "db", c: 0, r: 1.2, label: "Database" }, { id: "g", t: "cache", c: 1, r: 1.2, label: "Cache" }, { id: "h", t: "queue", c: 2, r: 1.2, label: "Queue / log" }, { id: "i", t: "storage", c: 3, r: 1.2, label: "Blob storage" }, { id: "j", t: "cdn", c: 4, r: 1.2, label: "CDN" },
      ], edges: [],
    }, " ")}`;
};

views.concepts = (group) => {
  const list = SD.concepts.filter((c) => !group || c.group === group);
  return `
    ${eyebrow("The vocabulary")}
    <div class="page-head"><h1>Building Blocks</h1></div>
    <p class="lede">Every design is assembled from these pieces. Know what each one does, when to reach for it, and the line you'd say out loud.</p>
    <div class="tabs"><a href="#/concepts" class="${!group ? "active" : ""}">All</a>${SD.conceptGroups.map((g) => `<a href="#/concepts?g=${g.id}" class="${group === g.id ? "active" : ""}">${esc(g.name)}</a>`).join("")}</div>
    <div class="grid auto" style="margin-top:26px">${list.map((c) => `<a class="concept" href="#/concepts/${c.id}"><div class="pic">${c.svg || D.render(c.diagram!)}</div><div class="body"><h3>${esc(c.name)}</h3><p>${esc(c.one)}</p><div class="meta"><span class="mono muted" style="font-size:11px;letter-spacing:.08em">${esc(SD.conceptGroups.find((g) => g.id === c.group)?.name.toUpperCase())}</span>${state.concepts[c.id] ? '<span class="chip orange">Got it</span>' : ""}</div></div></a>`).join("")}</div>`;
};

views.concept = (id) => {
  const c = conceptById[id];
  if (!c) return views.notFound();
  const i = SD.concepts.indexOf(c), prev = SD.concepts[i - 1], next = SD.concepts[i + 1];
  const group = SD.conceptGroups.find((g) => g.id === c.group);
  const siblings = SD.concepts.filter((x) => x.group === c.group);
  return `
    ${eyebrow("Building block · " + (group?.name ?? ""))}
    <div class="page-head"><h1>${esc(c.name)}</h1><button class="btn ${state.concepts[c.id] ? "done" : ""}" data-toggle="concepts:${c.id}">${state.concepts[c.id] ? "✓ Got it" : "Mark as got it"}</button></div>
    <div class="tabs">${siblings.map((s) => `<a href="#/concepts/${s.id}" class="${s.id === c.id ? "active" : ""}">${esc(s.name)}${state.concepts[s.id] ? '<span class="tick">✓</span>' : ""}</a>`).join("")}</div>
    <div class="tldr"><b>IN ONE LINE</b>${esc(c.one)}</div>
    <div style="margin-top:30px">${diagramCard("How it looks", c.svg ? { svg: c.svg } : c.diagram!)}</div>
    <div class="grid two" style="margin-top:22px">
      <div class="card"><h3>How it works</h3>${ticks(c.how)}</div>
      <div class="grid" style="gap:22px">
        <div class="card"><h3>Reach for it when</h3>${ticks(c.use, "mint")}</div>
        <div class="card"><h3>Watch out for</h3>${ticks(c.watch, "pink")}</div>
      </div>
    </div>
    <div class="card" style="margin-top:22px"><h3>Say it in the interview</h3><div class="say">${esc(c.say)}</div></div>
    ${pager(prev && ["#/concepts/" + prev.id, prev.name], next && ["#/concepts/" + next.id, next.name])}`;
};

views.patterns = (id) => {
  const p = (id && patternById[id]) || SD.patterns[0];
  return `
    ${eyebrow("Shapes that repeat")}
    <div class="page-head"><h1>Patterns</h1></div>
    <p class="lede">Most problems are a few of these stitched together. Spot the pattern in the prompt, and you already know the first three boxes to draw.</p>
    <div class="tabs">${SD.patterns.map((x) => `<a href="#/patterns/${x.id}" class="${x.id === p.id ? "active" : ""}">${esc(x.name)}</a>`).join("")}</div>
    <div class="tldr"><b>SHOWS UP WHEN</b>${esc(p.when)}</div>
    <div style="margin-top:30px">${diagramCard(p.name, p.diagram)}</div>
    <div class="grid two" style="margin-top:22px">
      <div class="card"><h3>Escalation ladder: simplest first</h3><ol class="steps">${p.ladder.map(([n, d]) => `<li><span><b>${esc(n)}.</b> ${esc(d)}</span></li>`).join("")}</ol></div>
      <div class="grid" style="gap:22px;align-content:start">
        <div class="card"><h3>Tip</h3><div class="say">${esc(p.tip)}</div></div>
        <div class="card"><h3>Seen in</h3><div style="display:flex;gap:8px;flex-wrap:wrap">${p.seen.map((s) => probById[s] ? `<a class="chip ${catById[probById[s].cat].color}" href="#/p/${s}" style="text-decoration:none">${esc(probById[s].name)}</a>` : "").join("")}</div></div>
      </div>
    </div>`;
};

views.tradeoffs = () => {
  const T = SD.tradeoffs;
  return `
    ${eyebrow("Every answer is 'it depends'")}
    <div class="page-head"><h1>Trade-offs</h1></div>
    <p class="lede">Name both sides, then pick one for this system's requirements. That sentence is most of the score.</p>
    ${sectionHead("SQL vs NoSQL", "01")}
    <div class="grid two">
      <div class="card" style="background:var(--pink)"><h3>SQL</h3>${ticks(T.sql)}</div>
      <div class="card" style="background:#e9fff8"><h3>NoSQL</h3>${ticks(T.nosql, "mint")}</div>
    </div>
    ${sectionHead("Pick a store", "02")}
    <table class="table"><thead><tr><th>Type</th><th class="hide-sm">Examples</th><th>Good at</th><th class="hide-sm">Typical use</th></tr></thead><tbody>
      ${T.pick.map(([a, b, c, d]) => `<tr style="cursor:default"><td class="t">${esc(a)}</td><td class="hide-sm mono" style="font-size:13px">${esc(b)}</td><td>${esc(c)}</td><td class="hide-sm muted">${esc(d)}</td></tr>`).join("")}
    </tbody></table>
    ${sectionHead("The classic pairs", "03")}
    <div class="grid two">${T.pairs.map(([a, ad, b, bd]) => `<div class="vs"><div><b>${esc(a)}</b>${esc(ad)}</div><div class="mid">vs</div><div><b>${esc(b)}</b>${esc(bd)}</div></div>`).join("")}</div>`;
};

views.numbers = () => {
  const N = SD.numbers;
  const max = Math.log10(N.latency[N.latency.length - 1][2] * 10);
  return `
    ${eyebrow("Back of the envelope")}
    <div class="page-head"><h1>Numbers to Know</h1></div>
    <p class="lede">Round aggressively. You only need the order of magnitude to find the bottleneck and justify a cache, a queue, or a shard.</p>
    ${sectionHead("Quick conversions", "01")}
    <div class="est">${N.shortcuts.map(([a, b]) => `<div><b>${esc(b)}</b><span>${esc(a)}</span></div>`).join("")}</div>
    ${sectionHead("Worked example: Twitter-ish", "02")}
    <div class="card"><ol class="steps">${N.example.map(([a, b]) => `<li><span><b>${esc(a)}:</b> ${esc(b)}</span></li>`).join("")}</ol></div>
    ${sectionHead("Latency, log scale", "03")}
    <div class="card"><table class="lat">${N.latency.map(([n, l, v]) => `<tr><td>${esc(n)}</td><td>${esc(l)}</td><td><div class="bar" style="width:${Math.max(2, (Math.log10(v * 10) / max) * 100)}%"></div></td></tr>`).join("")}</table>
    <p class="muted" style="font-size:13px;margin:14px 0 0">Memory is ~100× faster than SSD, which is ~10× faster than a network round trip across a datacenter, which is ~300× faster than crossing an ocean.</p></div>
    ${sectionHead("Powers of two", "04")}
    <div class="est">${N.powers.map(([a, b, c]) => `<div><b>${esc(c)}</b><span>${esc(a)} · ${esc(b)}</span></div>`).join("")}</div>`;
};

views.apis = () => {
  const A = SD.apis;
  return `
    ${eyebrow("Talk through it out loud")}
    <div class="page-head"><h1>API Design</h1></div>
    <p class="lede">Default to REST with resource nouns and HTTP verbs. Name 4–6 endpoints, and say who's calling and what comes back.</p>
    ${sectionHead("Example calls", "01")}
    <div class="card">${apiList(A.examples.map(([v, p, d]) => [v, p, d]))}</div>
    ${sectionHead("Pagination", "02")}
    <div class="grid two">${A.pagination.map(([n, ex, d]) => `<div class="card"><h3>${esc(n)}</h3><code>${esc(ex)}</code><p style="font-size:15px;margin:12px 0 0">${esc(d)}</p></div>`).join("")}</div>
    ${sectionHead("Styles", "03")}
    <table class="table"><thead><tr><th>Style</th><th>What it is</th><th class="hide-sm">Use for</th></tr></thead><tbody>${A.styles.map(([a, b, c]) => `<tr style="cursor:default"><td class="t">${esc(a)}</td><td>${esc(b)}</td><td class="hide-sm muted">${esc(c)}</td></tr>`).join("")}</tbody></table>
    ${sectionHead("Status codes worth naming", "04")}
    <div class="est">${A.status.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>
    <div class="card" style="margin-top:22px"><h3>Don't forget</h3>${ticks(["Auth: tokens in headers (JWT / session), never user ids in the body you trust", "Idempotency-Key on POSTs that move money or create things", "Rate limiting per key, with 429 + Retry-After", "Versioning: /v1/ in the path or a header", "Timestamps in UTC ISO-8601, money in integer cents"], "yellow")}</div>`;
};

views.toolbox = () => `
  ${eyebrow("Know one of each")}
  <div class="page-head"><h1>Toolbox</h1></div>
  <p class="lede">You don't need every product. Pick one default per category, know its strengths and limits, and name alternatives if asked.</p>
  <div class="grid auto" style="margin-top:30px">${SD.toolbox.map((t) => `<a class="concept" href="#/concepts/${t.concept}"><div class="body"><span class="mono muted" style="font-size:11px;letter-spacing:.1em">${esc(t.area.toUpperCase())}</span><h3 style="margin-top:6px">${esc(t.pick)}</h3><p>${esc(t.why)}</p><div class="meta"><span class="muted" style="font-size:13px">Also: ${esc(t.alts)}</span></div></div></a>`).join("")}</div>`;

views.problems = () => `
  ${eyebrow("The common questions")}
  <div class="page-head"><h1>All Problems</h1></div>
  <p class="lede">The questions that keep coming up, ordered by type. Each one has an architecture diagram, numbered request flow, estimates, API, data model, deep dives and follow-ups.</p>
  <div class="tabs">${SD.categories.map((c) => `<a href="#/c/${c.id}">${esc(c.short)} · ${probsIn(c.id).length}</a>`).join("")}</div>
  <div style="margin-top:26px">${problemRows(SD.categories.flatMap((c) => probsIn(c.id)))}</div>
  ${sectionHead("More practice prompts")}
  <p class="muted" style="margin-top:-6px">No full write-up: try them cold, then check against the hint.</p>
  <div class="grid auto">${SD.practice.map(([n, h, cat]) => `<details class="card"><summary style="cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:10px;align-items:center"><h3 style="margin:0">${esc(n)}</h3>${chip(cat)}</summary><p style="font-size:14.5px;margin:12px 0 0">${esc(h)}</p>${SD.practiceVideos[n] ? `<a href="https://www.youtube.com/watch?v=${esc(SD.practiceVideos[n][0])}" target="_blank" rel="noopener" style="display:inline-block;margin-top:10px;font-weight:600;font-size:14px">▶ ${esc(SD.practiceVideos[n][1])} · ${esc(SD.practiceVideos[n][2])} ↗</a>` : ""}</details>`).join("")}</div>`;

views.category = (catId) => {
  const c = catById[catId];
  if (!c) return views.notFound();
  const list = probsIn(catId);
  return `
    ${eyebrow("Problem type")}
    <div class="page-head"><h1>${esc(c.name)}</h1></div>
    <p class="lede">${esc(c.blurb)}</p>
    <div class="tabs">${list.map((p) => `<a href="#/p/${p.id}">${esc(p.name)}${state.problems[p.id] ? '<span class="tick">✓</span>' : ""}</a>`).join("")}</div>
    <div class="grid two" style="margin-top:26px">${list.map((p) => `<a class="concept" href="#/p/${p.id}"><div class="pic">${D.render(p.diagram)}</div><div class="body"><h3>${esc(p.name)}</h3><p>${esc(p.tldr)}</p><div class="meta"><span>${dots(p.level)} <span class="muted" style="font-size:13px">${levelName(p.level)}</span></span>${statusChip(state.problems[p.id])}</div></div></a>`).join("")}</div>`;
};

views.problem = (id) => {
  const p = probById[id];
  if (!p) return views.notFound();
  const c = catById[p.cat];
  const siblings = probsIn(p.cat);
  const all = SD.categories.flatMap((x) => probsIn(x.id));
  const i = all.indexOf(p), prev = all[i - 1], next = all[i + 1];
  return `
    ${eyebrow(c.name)}
    <div class="page-head">
      <div><h1>${esc(p.name)}</h1><p class="muted" style="margin:10px 0 0">Also asked as: ${esc(p.aka)} · ${dots(p.level)} ${levelName(p.level)}</p></div>
      <div style="display:flex;gap:16px;flex-wrap:wrap">${SD.videos[p.id] ? `<button class="btn ghost" data-scroll="watch">▶ Watch it done</button>` : ""}<button class="btn ${state.problems[p.id] ? "done" : ""}" data-toggle="problems:${p.id}">${state.problems[p.id] ? "✓ Studied" : "Mark as studied"}</button></div>
    </div>
    <div class="tabs">${siblings.map((s) => `<a href="#/p/${s.id}" class="${s.id === p.id ? "active" : ""}">${esc(s.name)}${state.problems[s.id] ? '<span class="tick">✓</span>' : ""}</a>`).join("")}</div>
    <div class="tldr"><b>CHEAT SHEET</b>${esc(p.tldr)}</div>

    ${sectionHead("Architecture", "01")}
    ${diagramCard("High-level design", p.diagram)}
    <div class="grid two" style="margin-top:22px">
      <div class="card"><h3>Request flow</h3><ol class="steps">${p.flow.map((f) => `<li><span>${esc(f)}</span></li>`).join("")}</ol></div>
      <div class="card"><h3>Requirements</h3>
        <p class="mono" style="font-size:12px;letter-spacing:.1em;margin:0 0 4px">FUNCTIONAL</p>${ticks(p.fr)}
        <p class="mono" style="font-size:12px;letter-spacing:.1em;margin:16px 0 4px">NON-FUNCTIONAL</p>${ticks(p.nfr, "mint")}
      </div>
    </div>

    ${sectionHead("Estimates", "02")}
    <div class="est">${p.est.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>

    ${sectionHead("API & data model", "03")}
    <div class="grid two">
      <div class="card"><h3>API</h3>${apiList(p.api)}</div>
      <div class="card"><h3>Data model</h3>${p.data.map((e) => `<div class="entity"><header>${esc(e.name)}<span>${esc(e.store)}</span></header><ul>${e.fields.map(([f, t]) => `<li><span>${esc(f)}</span><em>${esc(t)}</em></li>`).join("")}</ul></div>`).join("")}</div>
    </div>

    ${sectionHead("Deep dives", "04")}
    <div class="grid two">${p.dives.map(([t, b]) => `<div class="dive"><h3>${esc(t)}</h3><p>${esc(b)}</p></div>`).join("")}</div>

    <div class="grid two" style="margin-top:22px">
      <div class="card"><h3>Trade-offs to name</h3>${p.trade.map(([t, b]) => `<p style="margin:0 0 12px;font-size:15px"><b>${esc(t)}.</b> ${esc(b)}</p>`).join("")}</div>
      <div class="card" style="background:#fffbe0"><h3>Follow-ups they'll ask</h3>${ticks(p.follow, "yellow")}</div>
    </div>
    ${SD.videos[p.id] ? `<div id="watch">${sectionHead("Watch it done", "05")}</div><p class="muted" style="margin-top:-6px">Pause after requirements and try the rest yourself, then compare.</p>${videoGrid(SD.videos[p.id])}` : ""}
    ${pager(prev && ["#/p/" + prev.id, prev.name], next && ["#/p/" + next.id, next.name])}`;
};

views.watch = (kind) => {
  const groups = SD.categories.map((c) => [c, probsIn(c.id).filter((p) => SD.videos[p.id])] as const).filter(([, ps]) => ps.length);
  const total = allVideos().length, mocks = allVideos().filter((v) => v[3] === "mock").length;
  const keep = (v: Video) => !kind || v[3] === (kind as VideoKind);
  return `
    ${eyebrow("See what good looks like")}
    <div class="page-head"><h1>Watch It Done</h1></div>
    <p class="lede">${total} videos of people working these exact problems out loud. Mock interviews show the back-and-forth with an interviewer; walkthroughs show one person pacing a full answer. Try pausing after the requirements and finishing the design yourself.</p>
    <div class="tabs"><a href="#/watch" class="${!kind ? "active" : ""}">All · ${total}</a><a href="#/watch?k=mock" class="${kind === "mock" ? "active" : ""}">Mock interviews · ${mocks}</a><a href="#/watch?k=walkthrough" class="${kind === "walkthrough" ? "active" : ""}">Walkthroughs · ${total - mocks}</a></div>
    ${!kind || kind === "walkthrough" ? `${sectionHead("Start here")}${videoGrid(SD.generalVideos)}` : ""}
    ${groups.map(([c, ps]) => {
      const rows = ps.map((p) => [p, SD.videos[p.id].filter(keep)] as const).filter(([, vs]) => vs.length);
      if (!rows.length) return "";
      return `${sectionHead(c.name)}${rows.map(([p, vs]) => `<div class="watch-row"><a href="#/p/${p.id}" class="watch-name"><b>${esc(p.name)}</b><span class="muted">${esc(p.aka)}</span><span class="mono" style="font-size:12px">Read the cheat sheet →</span></a>${videoGrid(vs)}</div>`).join("")}`;
    }).join("")}
    <p class="foot">Links open on YouTube. Titles and channels were checked against YouTube in December 2026; videos can be taken down.</p>`;
};

views.resources = () => `
  ${eyebrow("Go deeper")}
  <div class="page-head"><h1>Resources</h1></div>
  <p class="lede">The courses, guides and practice spots this study guide draws on. Reading is good; drawing designs out loud with a timer is better.</p>
  <table class="table" style="margin-top:30px"><thead><tr><th>Resource</th><th class="hide-sm">Why</th></tr></thead><tbody>
    ${SD.resources.map(([n, u, d]) => `<tr data-href="${esc(u)}" data-external><td><a class="t" href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a><span class="aka" style="display:none">${esc(d)}</span></td><td class="hide-sm muted">${esc(d)}</td></tr>`).join("")}
  </tbody></table>
  <p class="foot">Field notes started by Jackie for Will. You've got this.</p>`;

views.search = (q: string) => {
  const t = q.toLowerCase().trim();
  const hit = (o: object) => JSON.stringify(o).toLowerCase().includes(t);
  const probs = SD.problems.filter(hit), cons = SD.concepts.filter((c) => hit({ ...c, svg: "" })), pats = SD.patterns.filter(hit);
  const row = (href: string, name: string, kind: string, desc: string) => `<a class="concept" href="${href}"><div class="body"><span class="mono muted" style="font-size:11px;letter-spacing:.1em">${kind}</span><h3 style="margin-top:4px">${esc(name)}</h3><p>${esc(desc)}</p></div></a>`;
  const total = probs.length + cons.length + pats.length;
  return `${eyebrow("Search")}<div class="page-head"><h1>“${esc(q)}”</h1></div><p class="lede">${total} result${total === 1 ? "" : "s"}</p>
    <div class="grid auto" style="margin-top:26px">
      ${probs.map((p) => row("#/p/" + p.id, p.name, "PROBLEM", p.tldr)).join("")}
      ${cons.map((c) => row("#/concepts/" + c.id, c.name, "BUILDING BLOCK", c.one)).join("")}
      ${pats.map((p) => row("#/patterns/" + p.id, p.name, "PATTERN", p.when)).join("")}
    </div>${total ? "" : `<div class="empty">Nothing matched. Try “cache”, “kafka” or “uber”.</div>`}`;
};

views.notFound = () => `<div class="empty"><h2 style="margin:0 0 12px">Not on the whiteboard</h2><a class="btn small" href="#/">Back home</a></div>`;

function pager(prev: [string, string] | undefined, next: [string, string] | undefined): string {
  return `<div style="display:flex;justify-content:space-between;gap:16px;margin-top:50px;flex-wrap:wrap">
    ${prev ? `<a class="btn ghost small" href="${prev[0]}">← ${esc(prev[1])}</a>` : "<span></span>"}
    ${next ? `<a class="btn small" href="${next[0]}">${esc(next[1])} →</a>` : ""}</div>`;
}

/* ---------- Router ---------- */
function parse() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query = ""] = raw.split("?");
  const params = new URLSearchParams(query);
  const parts = path.split("/").filter(Boolean);
  return { parts, params };
}

function route(): void {
  const { parts, params } = parse();
  const [a, b] = parts;
  let html: string, active = "", title: string | undefined;
  if (!a) { html = views.home(); active = "home"; title = "Home"; }
  else if (a === "framework") { html = views.framework(); active = "framework"; title = "Framework"; }
  else if (a === "concepts" && b) { html = views.concept(b); active = "concepts"; title = conceptById[b]?.name; }
  else if (a === "concepts") { html = views.concepts(params.get("g")); active = "concepts"; title = "Building blocks"; }
  else if (a === "patterns") { html = views.patterns(b); active = "patterns"; title = "Patterns"; }
  else if (a === "tradeoffs") { html = views.tradeoffs(); active = "tradeoffs"; title = "Trade-offs"; }
  else if (a === "numbers") { html = views.numbers(); active = "numbers"; title = "Numbers"; }
  else if (a === "apis") { html = views.apis(); active = "apis"; title = "API design"; }
  else if (a === "toolbox") { html = views.toolbox(); active = "toolbox"; title = "Toolbox"; }
  else if (a === "problems") { html = views.problems(); active = "problems"; title = "All problems"; }
  else if (a === "c") { html = views.category(b); active = "cat:" + b; title = catById[b]?.name; }
  else if (a === "p") { html = views.problem(b); active = probById[b] ? "cat:" + probById[b].cat : ""; title = probById[b]?.name; }
  else if (a === "watch") { html = views.watch(params.get("k")); active = "watch"; title = "Watch it done"; }
  else if (a === "resources") { html = views.resources(); active = "resources"; title = "Resources"; }
  else if (a === "search") { html = views.search(params.get("q") || ""); active = ""; title = "Search"; }
  else { html = views.notFound(); }

  $("#page").innerHTML = html;
  $("#nav").innerHTML = navHtml(active);
  $("#me").innerHTML = meHtml();
  document.title = (title ? title + " · " : "") + "System Design Study Guide";
  document.body.classList.remove("nav-open");
  if (!location.hash.includes("search")) window.scrollTo(0, 0);
}

/* ---------- Events ---------- */
document.addEventListener("click", (e) => {
  const target = e.target as Element;
  const t = target.closest<HTMLElement>("[data-toggle]");
  if (t) {
    const [bucket, id] = t.dataset.toggle!.split(":") as [Bucket, string];
    toggle(bucket, id);
    const y = window.scrollY; route(); window.scrollTo(0, y);
    return;
  }
  const sc = target.closest<HTMLElement>("[data-scroll]");
  if (sc) { document.getElementById(sc.dataset.scroll ?? "")?.scrollIntoView({ behavior: "smooth" }); return; }
  if (target.closest("[data-reset-check]")) { state.checklist = {}; save(); route(); return; }
  if (target.closest(".menu-btn")) { document.body.classList.toggle("nav-open"); return; }
  const tr = target.closest<HTMLElement>("tr[data-href]");
  if (tr && !target.closest("a")) {
    if (tr.hasAttribute("data-external")) window.open(tr.dataset.href, "_blank", "noopener");
    else location.hash = tr.dataset.href ?? "";
  }
});
document.addEventListener("change", (e) => {
  const c = (e.target as Element).closest<HTMLInputElement>("[data-check]");
  if (c) { state.checklist[c.dataset.check!] = c.checked; save(); }
});

const input = $<HTMLInputElement>("#q");
let timer: ReturnType<typeof setTimeout> | undefined;
input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const v = input.value.trim();
    if (v.length >= 2) location.hash = "#/search?q=" + encodeURIComponent(v);
    else if (!v && location.hash.startsWith("#/search")) location.hash = "#/";
  }, 180);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== input) { e.preventDefault(); input.focus(); }
  if (e.key === "Escape") { input.blur(); document.body.classList.remove("nav-open"); }
});

window.addEventListener("hashchange", route);
route();
