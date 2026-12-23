import type { ArtName } from "@/components/art";

/**
 * Data model of a "build scene" (STORY.md §4): a small page or app described as flat blocks in page space.
 * Every block is built by one of four role-cursors at a given time; the engine derives the whole timeline from this data,
 * so a new scene is just a list of blocks. Units are `cqw` (1% of the stage width) so scenes scale from 320px up.
 * x is measured from the RIGHT edge (`r`) because the product pages are Arabic (RTL).
 */

export type Role = "design" | "code" | "ai" | "ship";

export type Kind =
  | "box" | "text" | "lines" | "art" | "bars" | "donut" | "btn" | "chip" | "pic" | "field" | "dot" | "tick" | "ring" | "frame" | "bot" | "check";

/** Fill / line colours, all from the official palette (see `blocks.tsx` for the class map). */
export type Tone =
  | "paper" | "cream" | "sand" | "navy" | "navy2" | "gold" | "goldSoft" | "blue" | "blueSoft" | "green" | "greenSoft"
  | "line" | "lineNavy" | "ink" | "muted" | "white" | "navyMuted" | "goldInk";

export type Anim = "pop" | "rise" | "wipe" | "type" | "grow" | "fade" | "ping" | "frame";

export type PicKind = "sun" | "hills" | "map" | "cup" | "video" | "grid" | "board";

export type Block = {
  k: Kind;
  /** Distance from the right edge, y from the page top, width and height — all in cqw. Width 0 on text = fit content. */
  r: number;
  y: number;
  w: number;
  h: number;
  role: Role;
  /** Start time in scene seconds (before the scene's `scale`). */
  at: number;
  dur?: number;
  anim?: Anim;
  tone?: Tone;
  /** Border: all sides, only bottom, only top. */
  bd?: "all" | "b" | "t";
  rad?: number;
  text?: string;
  size?: number;
  weight?: 400 | 500 | 700;
  color?: Tone;
  align?: "start" | "center" | "end";
  art?: ArtName;
  pic?: PicKind;
  v?: number[];
  n?: number;
  widths?: number[];
  ltr?: boolean;
  /** Lives on the fixed layer (does not scroll with the page). */
  fx?: boolean;
  z?: number;
};

export type CameraStop = {
  /** Scene seconds at which the move starts (0.6s long). */
  at: number;
  /** 0 = top of the page, 1 = bottom. */
  f: number;
};

export type Scene = {
  id: string;
  /** Spoken summary of what builds. */
  label: string;
  /** Shown in the window's address bar. */
  url: string;
  /** Page height in cqw. */
  pageH: number;
  camera: CameraStop[];
  /** Scene length in seconds before `scale`. */
  length: number;
  /** Playback speed factor applied to every time in the scene (1 = as authored). */
  scale: number;
  blocks: Block[];
};

const make =
  (k: Kind) =>
  (r: number, y: number, w: number, h: number, role: Role, at: number, o: Partial<Block> = {}): Block => ({ k, r, y, w, h, role, at, ...o });

export const box = make("box");
export const text = make("text");
export const lines = make("lines");
export const art = make("art");
export const bars = make("bars");
export const donut = make("donut");
export const btn = make("btn");
export const chip = make("chip");
export const pic = make("pic");
export const field = make("field");
export const dot = make("dot");
export const tick = make("tick");
export const ring = make("ring");
export const frame = make("frame");
export const bot = make("bot");
export const check = make("check");

export const DEFAULT_ANIM: Record<Kind, Anim> = {
  box: "rise", text: "type", lines: "wipe", art: "pop", bars: "grow", donut: "pop", btn: "pop", chip: "pop", pic: "pop",
  field: "rise", dot: "pop", tick: "pop", ring: "ping", frame: "frame", bot: "pop", check: "pop",
};

export function blockDuration(b: Block): number {
  if (b.dur) return b.dur;
  switch (b.anim ?? DEFAULT_ANIM[b.k]) {
    case "type":
      return Math.min(1.1, Math.max(0.35, (b.text?.length ?? 8) * 0.045));
    case "wipe":
      return 0.45;
    case "grow":
      return 0.55;
    case "ping":
      return 0.55;
    case "frame":
      return 1.5;
    case "rise":
      return 0.4;
    default:
      return 0.34;
  }
}
