/* Shapes for everything in src/data. */
import type { Diagram } from './diagram';

export type CategoryId = 'storage' | 'social' | 'realtime' | 'search' | 'location' | 'commerce' | 'infra';

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  /** A palette name used in chip classes */
  color: string;
  blurb: string;
}

/** A table in the data model: its name, where it lives, and [column, type] pairs. */
export interface Table {
  name: string;
  store: string;
  fields: [string, string][];
}

export interface Problem {
  id: string;
  name: string;
  cat: CategoryId;
  /** Difficulty, 1–3 */
  level: 1 | 2 | 3;
  /** Real products this is modeled on */
  aka: string;
  tldr: string;
  /** Functional requirements */
  fr: string[];
  /** Non-functional requirements */
  nfr: string[];
  /** Back-of-the-envelope: [number, what it counts] */
  est: [string, string][];
  /** [method, path, what it does] */
  api: [string, string, string][];
  data: Table[];
  diagram: Diagram;
  flow: string[];
  /** [topic, discussion] */
  dives: [string, string][];
  /** [trade-off, discussion] */
  trade: [string, string][];
  follow: string[];
}

/** [name, how to approach it, category] */
export type Practice = [string, string, CategoryId];

export interface ConceptGroup {
  id: string;
  name: string;
}

export interface Concept {
  id: string;
  name: string;
  /** A ConceptGroup id */
  group: string;
  one: string;
  how: string[];
  use: string[];
  watch: string[];
  /** A line to say in the interview */
  say: string;
  diagram?: Diagram;
  /** Hand-drawn SVG markup, for concepts the box renderer can't draw */
  svg?: string;
}

export interface Pattern {
  id: string;
  name: string;
  when: string;
  /** [step, when to use it], simplest first */
  ladder: [string, string][];
  tip: string;
  /** Problem ids this pattern shows up in */
  seen: string[];
  diagram: Diagram;
}

export interface Tool {
  area: string;
  pick: string;
  why: string;
  alts: string;
  /** A Concept id */
  concept: string;
}

export interface FrameworkStep {
  min: string;
  name: string;
  body: string;
  /** Relative width on the pacing timeline */
  flex: number;
}

export interface Framework {
  formula: Diagram;
  steps: FrameworkStep[];
  checklist: string[];
  /** [name, what it does, Concept id] */
  patterns: [string, string, string][];
  phrases: string[];
}

export interface Tradeoffs {
  /** [option A, its strength, option B, its strength] */
  pairs: [string, string, string, string][];
  sql: string[];
  nosql: string[];
  /** [kind, examples, good at, use for] */
  pick: [string, string, string, string][];
}

export interface Numbers {
  /** [operation, readable time, nanoseconds] */
  latency: [string, string, number][];
  powers: [string, string, string][];
  shortcuts: [string, string][];
  example: [string, string][];
}

export interface Apis {
  examples: [string, string, string][];
  status: [string, string][];
  styles: [string, string, string][];
  pagination: [string, string, string][];
}

/** [name, url, why] */
export type Resource = [string, string, string];

export type VideoKind = 'mock' | 'walkthrough';
/** [YouTube id, title, channel, kind] */
export type Video = [string, string, string, VideoKind];
/** [YouTube id, title, channel] */
export type PracticeVideo = [string, string, string];
