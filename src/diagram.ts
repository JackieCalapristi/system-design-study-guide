/* Tiny box-and-arrow renderer.
 A diagram is plain data:
   { nodes: [{ id, t: 'service', c: 0, r: 1, label: 'API', sub?, n?, w? }],
     edges: [['a', 'b', 'label?', { dash, step, bi, via: 'h'|'v' }]],
     zones: [{ c0, r0, c1, r1, label }] }
 c/r are grid columns/rows (fractions allowed). */

export type NodeType = "client" | "lb" | "gateway" | "service" | "worker" | "db" | "cache" | "queue" | "storage" | "cdn" | "index" | "external" | "user" | "note";
type Shape = "pill" | "cyl" | "queue" | "bucket" | "note";
interface TypeStyle { fill: string; tag: string; shape?: Shape; dash?: boolean; text?: string }

export interface DiagramNode {
  id: string;
  t: NodeType;
  /** Grid column and row; fractions allowed */
  c: number;
  r: number;
  /** "\n" breaks lines */
  label: string;
  /** Small caption under the box */
  sub?: string;
  /** Draw a stack of this many boxes */
  n?: number;
  w?: number;
  h?: number;
  /** Overrides the type's tag; "" hides it */
  tag?: string;
  fill?: string;
  text?: string;
  dash?: boolean;
}
export interface EdgeOptions {
  dash?: boolean;
  /** Numbered step badge on the edge */
  step?: number;
  /** Arrowheads on both ends */
  bi?: boolean;
  /** Route horizontally or vertically first */
  via?: "h" | "v";
  /** Nudge the label */
  dx?: number;
  dy?: number;
}
/** [from id, to id, label?, options?] */
export type DiagramEdge = [string, string, string?, EdgeOptions?];
export interface Zone { c0: number; r0: number; c1: number; r1: number; label: string; fill?: string }
export interface Diagram {
  title?: string;
  nodes: DiagramNode[];
  edges?: DiagramEdge[];
  zones?: Zone[];
}
/** A node after layout: where it sits on the canvas and how big it is. */
interface Placed extends DiagramNode { ty: TypeStyle; w: number; h: number; x: number; y: number }

const COL = 200, ROW = 100, X0 = 100, Y0 = 70, PAD = 34;
const INK = "#0a0a0a";

export const TYPES: Record<NodeType, TypeStyle> = {
  client:   { fill: "#ffffff", tag: "CLIENT" },
  lb:       { fill: "#ffe600", tag: "LOAD BALANCER", shape: "pill" },
  gateway:  { fill: "#ffe600", tag: "API GATEWAY", shape: "pill" },
  service:  { fill: "#ffffff", tag: "SERVICE" },
  worker:   { fill: "#ffffff", tag: "WORKERS", dash: true },
  db:       { fill: "#f6d5f0", tag: "DATABASE", shape: "cyl" },
  cache:    { fill: "#5ef2c4", tag: "CACHE" },
  queue:    { fill: "#ffe600", tag: "QUEUE", shape: "queue" },
  storage:  { fill: "#f6d5f0", tag: "OBJECT STORE", shape: "bucket" },
  cdn:      { fill: "#ff6a00", tag: "CDN", text: "#ffffff" },
  index:    { fill: "#d9d2ff", tag: "INDEX" },
  external: { fill: "#ffffff", tag: "EXTERNAL", dash: true },
  user:     { fill: "#ffffff", tag: "USER", shape: "pill" },
  note:     { fill: "#ffffff", tag: "", shape: "note" },
};

const esc = (s: unknown): string => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function layout(d: Diagram): Record<string, Placed> {
  const map: Record<string, Placed> = {};
  d.nodes.forEach((n) => {
    const ty = TYPES[n.t] || TYPES.service;
    const w = n.w || (ty.shape === "note" ? 170 : 142);
    const h = n.h || (ty.shape === "cyl" ? 62 : 54);
    map[n.id] = Object.assign({}, n, { ty, w, h, x: X0 + n.c * COL, y: Y0 + n.r * ROW });
  });
  return map;
}

function shape(n: Placed): string {
  const { w, h, ty } = n;
  const fill = n.fill || ty.fill;
  const dash = ty.dash || n.dash ? ' stroke-dasharray="6 4"' : "";
  const stroke = `stroke="${INK}" stroke-width="1.5"`;
  switch (ty.shape) {
    case "pill":
      return `<rect x="4" y="5" width="${w}" height="${h}" rx="${h / 2}" fill="${INK}"/>` +
        `<rect width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" ${stroke}${dash}/>`;
    case "cyl": {
      const ry = 8;
      const body = (dx: number, dy: number, f: string, extra: string) =>
        `<path d="M${dx} ${dy + ry} A${w / 2} ${ry} 0 0 0 ${dx + w} ${dy + ry} V${dy + h - ry} A${w / 2} ${ry} 0 0 1 ${dx} ${dy + h - ry} Z" fill="${f}" ${extra}/>`;
      return body(4, 5, INK, "") + body(0, 0, fill, stroke) +
        `<ellipse cx="${w / 2}" cy="${ry}" rx="${w / 2}" ry="${ry}" fill="${fill}" ${stroke}/>`;
    }
    case "queue": {
      let s = `<rect x="4" y="5" width="${w}" height="${h}" fill="${INK}"/><rect width="${w}" height="${h}" fill="${fill}" ${stroke}/>`;
      s += `<line x1="0" y1="${h - 9}" x2="${w}" y2="${h - 9}" stroke="${INK}" stroke-width="1.2"/>`;
      for (let x = 12; x < w; x += 12) s += `<line x1="${x}" y1="${h - 9}" x2="${x}" y2="${h}" stroke="${INK}" stroke-width="1.2"/>`;
      return s;
    }
    case "bucket":
      return `<rect x="4" y="5" width="${w}" height="${h}" rx="4" fill="${INK}"/>` +
        `<rect width="${w}" height="${h}" rx="4" fill="${fill}" ${stroke}/>` +
        `<line x1="0" y1="9" x2="${w}" y2="9" stroke="${INK}" stroke-width="1.5"/>`;
    case "note":
      return `<path d="M0 0 H${w - 14} L${w} 14 V${h} H0 Z" fill="#fffbe0" ${stroke}/>` +
        `<path d="M${w - 14} 0 V14 H${w}" fill="none" ${stroke}/>`;
    default:
      return `<rect x="4" y="5" width="${w}" height="${h}" rx="3" fill="${INK}"/>` +
        `<rect width="${w}" height="${h}" rx="3" fill="${fill}" ${stroke}${dash}/>`;
  }
}

function nodeSvg(n: Placed): string {
  const { w, h, ty } = n;
  const col = n.text || ty.text || INK;
  let stack = "";
  for (let i = (n.n || 1) - 1; i > 0; i--) {
    stack += `<rect x="${i * 6}" y="${-i * 6}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
  }
  const top = ty.shape === "cyl" ? 14 : 0;
  const lines = String(n.label).split("\n");
  const tag = n.tag !== undefined ? n.tag : ty.tag;
  let text = "";
  if (ty.shape === "note") {
    text = lines.map((l, i) => `<text x="10" y="${19 + i * 15}" font-family="Inter,sans-serif" font-size="12" fill="${INK}">${esc(l)}</text>`).join("");
  } else {
    const base = top + (tag ? 31 : 24) + (h - 54) / 2 - (lines.length - 1) * 7;
    if (tag) text += `<text x="${w / 2}" y="${top + 17 + (h - 54) / 2 - (lines.length - 1) * 7}" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="8.5" letter-spacing="1" fill="${col}" opacity=".8">${esc(tag)}${(n.n ?? 1) > 1 ? " ×" + n.n : ""}</text>`;
    lines.forEach((l, i) => {
      text += `<text x="${w / 2}" y="${base + 6 + i * 14}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="13" fill="${col}">${esc(l)}</text>`;
    });
    if (n.sub) text += `<text x="${w / 2}" y="${h + 16}" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="9.5" fill="#5f5f5f">${esc(n.sub)}</text>`;
  }
  return `<g transform="translate(${n.x - w / 2},${n.y - h / 2})">${stack}${shape(n)}${text}</g>`;
}

function route(a: Placed, b: Placed, via?: "h" | "v"): { d: string; mx: number; my: number } {
  const dx = b.x - a.x, dy = b.y - a.y;
  const horiz = via ? via === "h" : Math.abs(dx) > (a.w + b.w) / 2 + 8;
  if (horiz) {
    const sx = a.x + Math.sign(dx) * a.w / 2, ex = b.x - Math.sign(dx) * (b.w / 2 + 3);
    if (Math.abs(dy) < 3) return { d: `M${sx} ${a.y} H${ex}`, mx: (sx + ex) / 2, my: a.y };
    const mid = (sx + ex) / 2;
    return { d: `M${sx} ${a.y} H${mid} V${b.y} H${ex}`, mx: mid, my: (a.y + b.y) / 2 };
  }
  const ah = a.h / 2, bh = b.h / 2 + 3;
  const sy = a.y + Math.sign(dy) * ah, ey = b.y - Math.sign(dy) * bh;
  if (Math.abs(dx) < 3) return { d: `M${a.x} ${sy} V${ey}`, mx: a.x, my: (sy + ey) / 2 };
  const mid = (sy + ey) / 2;
  return { d: `M${a.x} ${sy} V${mid} H${b.x} V${ey}`, mx: (a.x + b.x) / 2, my: mid };
}

function edgeSvg(e: DiagramEdge, map: Record<string, Placed>, uid: number): string {
  const [from, to, label, o = {}] = e;
  const a = map[from], b = map[to];
  if (!a || !b) return "";
  const r = route(a, b, o.via);
  const dash = o.dash ? ' stroke-dasharray="7 5"' : "";
  let s = `<path d="${r.d}" fill="none" stroke="${INK}" stroke-width="1.6"${dash} marker-end="url(#ah-${uid})"${o.bi ? ` marker-start="url(#at-${uid})"` : ""}/>`;
  const lx = r.mx + (o.dx || 0), ly = r.my + (o.dy || 0);
  if (o.step) {
    s += `<circle cx="${lx}" cy="${ly}" r="10" fill="${INK}"/><text x="${lx}" y="${ly + 3.8}" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" font-weight="600" fill="#fff">${o.step}</text>`;
    if (label) s += labelBox(lx, ly + 22, label);
  } else if (label) {
    s += labelBox(lx, ly, label);
  }
  return s;
}

function labelBox(x: number, y: number, label: string): string {
  const w = String(label).length * 6.1 + 12;
  return `<rect x="${x - w / 2}" y="${y - 9}" width="${w}" height="17" fill="#fff" stroke="${INK}" stroke-width="1"/>` +
    `<text x="${x}" y="${y + 3.5}" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="10" fill="${INK}">${esc(label)}</text>`;
}

function zoneSvg(z: Zone): string {
  const x = X0 + z.c0 * COL - 92, y = Y0 + z.r0 * ROW - 50;
  const w = (z.c1 - z.c0) * COL + 184, h = (z.r1 - z.r0) * ROW + 100;
  const fill = z.fill || "#fafafa";
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${INK}" stroke-width="1" stroke-dasharray="3 4"/>` +
    `<text x="${x + 12}" y="${y + 17}" font-family="IBM Plex Mono,monospace" font-size="10" letter-spacing="1.2" fill="#5f5f5f">${esc(z.label)}</text>`;
}

let counter = 0;
export function render(d: Diagram): string {
  const uid = ++counter;
  const map = layout(d);
  const all = Object.values(map);
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  all.forEach((n) => {
    minX = Math.min(minX, n.x - n.w / 2); maxX = Math.max(maxX, n.x + n.w / 2 + 6 * (n.n || 1));
    minY = Math.min(minY, n.y - n.h / 2 - 6 * ((n.n || 1) - 1)); maxY = Math.max(maxY, n.y + n.h / 2 + (n.sub ? 20 : 6));
  });
  (d.zones || []).forEach((z) => {
    minX = Math.min(minX, X0 + z.c0 * COL - 92); maxX = Math.max(maxX, X0 + z.c1 * COL + 92);
    minY = Math.min(minY, Y0 + z.r0 * ROW - 50); maxY = Math.max(maxY, Y0 + z.r1 * ROW + 50);
  });
  minX -= PAD; minY -= PAD; maxX += PAD; maxY += PAD;
  const W = maxX - minX, H = maxY - minY;
  const defs = `<defs>
    <pattern id="grid-${uid}" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0 H0 V24" fill="none" stroke="#efefef" stroke-width="1"/></pattern>
    <marker id="ah-${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${INK}"/></marker>
    <marker id="at-${uid}" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${INK}"/></marker>
  </defs>`;
  const bg = `<rect x="${minX}" y="${minY}" width="${W}" height="${H}" fill="url(#grid-${uid})"/>`;
  const zones = (d.zones || []).map(zoneSvg).join("");
  const nodes = all.map(nodeSvg).join("");
  const edges = (d.edges || []).map((e) => edgeSvg(e, map, uid)).join("");
  return `<svg viewBox="${minX} ${minY} ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(d.title || "Architecture diagram")}">${defs}${bg}${zones}${nodes}${edges}</svg>`;
}

