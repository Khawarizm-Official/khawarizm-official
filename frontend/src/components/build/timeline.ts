import gsap from "gsap";
import { GSAP_EASE as E } from "@/lib/motion";
import { ROLE_ORDER } from "./roles";
import { blockDuration, DEFAULT_ANIM, type Block, type Role, type Scene } from "./spec";

/** Seconds the camera takes to scroll the page between two stops. */
const CAMERA_MOVE = 0.6;

const ENTRY: Record<Role, [number, number]> = { design: [0.55, -0.06], code: [-0.05, 0.4], ai: [1.05, 0.85], ship: [0.5, 1.08] };

const clamp = (n: number, lo: number, hi: number) => gsap.utils.clamp(lo, hi, n);

type Ev = { block: Block; el: HTMLElement; ow: number; oh: number; dur: number; sweep: boolean };

/**
 * Adds one scene to the master timeline starting at `t0` and returns the time it ends.
 * Everything is derived from the scene data: each block is built by its role's cursor, which travels to the block,
 * the camera scrolls the page between stops, and the legend bars show each role's share of the work.
 */
export function buildScene(tl: gsap.core.Timeline, root: HTMLElement, scene: Scene, t0: number, W: number, H: number): number {
  const u = W / 100;
  const sc = scene.scale;
  const T = (s: number) => t0 + s * sc;
  const D = (s: number) => s * sc;

  const wrapper = root.querySelector(`[data-scene="${scene.id}"]`);
  const page = root.querySelector(`[data-page="${scene.id}"]`);
  const url = root.querySelector(`[data-url="${scene.id}"]`);
  if (!wrapper || !page) return t0;

  const viewH = H / u;
  const range = Math.max(0, scene.pageH - viewH);
  const camAt = (t: number) => {
    let f = 0;
    for (const stop of scene.camera) if (stop.at <= t + 0.05) f = stop.f;
    return -f * range * u;
  };

  /* — scene in / out, camera, titlebar — */
  tl.fromTo([wrapper, ...(url ? [url] : [])], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: E.linear }, t0);
  tl.set(page, { y: 0 }, t0);
  scene.camera.forEach((stop) => tl.to(page, { y: -stop.f * range * u, duration: CAMERA_MOVE, ease: E.inOut }, T(stop.at)));

  const wait = root.querySelector("[data-live-wait]");
  const done = root.querySelector("[data-live-done]");
  const lastShip = Math.max(0, ...scene.blocks.filter((b) => b.role === "ship").map((b) => b.at + blockDuration(b)));
  if (wait && done) {
    tl.set(wait, { opacity: 1 }, t0).set(done, { opacity: 0 }, t0);
    tl.to(wait, { opacity: 0, duration: 0.15 }, T(lastShip)).to(done, { opacity: 1, duration: 0.15 }, T(lastShip));
  }

  /* — blocks — */
  const events: Record<Role, Ev[]> = { design: [], code: [], ai: [], ship: [] };
  // read every size first, then write: mixing them forces a layout per block
  const sizes = scene.blocks.map((_, i) => {
    const el = root.querySelector<HTMLElement>(`[data-bid="${scene.id}:${i}"]`);
    return el ? { el, ow: el.offsetWidth, oh: el.offsetHeight } : null;
  });
  scene.blocks.forEach((block, i) => {
    const found = sizes[i];
    if (!found) return;
    const { el } = found;
    const anim = block.anim ?? DEFAULT_ANIM[block.k];
    const dur = blockDuration(block);
    const at = T(block.at);
    const d = D(dur);

    switch (anim) {
      case "pop":
        tl.fromTo(el, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: d, ease: E.pop }, at);
        break;
      case "rise":
        tl.fromTo(el, { opacity: 0, y: u * 1.4 }, { opacity: 1, y: 0, duration: d }, at);
        break;
      case "fade":
        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: d, ease: E.linear }, at);
        break;
      case "wipe":
      case "type": {
        if (block.k === "lines") {
          const rows = el.querySelectorAll("i");
          tl.fromTo(rows, { scaleX: 0 }, { scaleX: 1, duration: d, stagger: d * 0.35 }, at);
        } else {
          const ease = anim === "type" ? `steps(${clamp(block.text?.length ?? 8, 4, 16)})` : E.out;
          tl.fromTo(el, { clipPath: "inset(-30% 0 -30% 100%)" }, { clipPath: "inset(-30% 0 -30% 0%)", duration: d, ease }, at);
        }
        break;
      }
      case "grow": {
        const rows = el.querySelectorAll("i");
        if (rows.length) tl.fromTo(rows, { scaleY: 0 }, { scaleY: 1, duration: d, stagger: d * 0.14 }, at);
        else tl.fromTo(el, { scaleX: 0, transformOrigin: "100% 50%" }, { scaleX: 1, duration: d }, at);
        break;
      }
      case "ping":
        tl.fromTo(el, { opacity: 0.95, scale: 0.7 }, { opacity: 0, scale: 1.55, duration: d, ease: E.out }, at);
        break;
      case "frame":
        tl.fromTo(el, { opacity: 0 }, { opacity: 0.85, duration: D(0.3) }, at).to(el, { opacity: 0, duration: D(0.45) }, at + d - D(0.45));
        break;
    }

    const sweep = (anim === "type" || anim === "wipe") && block.k !== "box" && block.k !== "pic";
    events[block.role].push({ block, el, ow: found.ow, oh: found.oh, dur, sweep });
  });

  /* — cursors — */
  const point = (e: Ev, ax: number, ay: number, at: number) => {
    const { block, ow, oh } = e;
    const left = W - block.r * u - ow;
    return { x: left + ow * ax, y: block.y * u + oh * ay + (block.fx ? 0 : camAt(at)) };
  };

  ROLE_ORDER.forEach((role) => {
    const list = events[role].sort((a, b) => a.block.at - b.block.at);
    const cur = root.querySelector(`[data-cursor="${role}"]`);
    const bar = root.querySelector(`[data-bar="${role}"]`);
    if (bar) tl.set(bar, { scaleX: 0 }, t0);
    if (!list.length || !cur) return;

    let prevEnd = 0;
    list.forEach((e, i) => {
      const big = e.ow * e.oh > W * W * 0.12;
      const [sx, sy] = e.sweep ? [0.96, 0.55] : big ? [0.9, 0.12] : [0.5, 0.5];
      const start = point(e, sx, sy, e.block.at);
      if (i === 0) {
        const lead = Math.min(0.6, e.block.at);
        const [ex, ey] = ENTRY[role];
        tl.fromTo(cur, { x: W * ex, y: H * ey, opacity: 0, scale: 1 }, { x: start.x, y: start.y, opacity: 1, duration: D(Math.max(lead, 0.2)), ease: E.inOut }, T(e.block.at - lead));
      } else {
        const travel = clamp(e.block.at - prevEnd - 0.02, 0.12, 0.55);
        tl.to(cur, { x: start.x, y: start.y, duration: D(travel), ease: E.inOut }, T(e.block.at - travel));
      }
      if (e.sweep) {
        const end = point(e, 0.04, 0.55, e.block.at);
        tl.to(cur, { x: end.x, y: end.y, duration: D(e.dur), ease: E.linear }, T(e.block.at));
      } else if (e.block.k === "btn" || e.block.k === "ring") {
        tl.to(cur, { scale: 0.82, duration: 0.07, yoyo: true, repeat: 1, transformOrigin: "0 0" }, T(e.block.at));
      }
      prevEnd = e.block.at + (e.sweep ? e.dur : 0);
    });

    tl.to(cur, { opacity: 0, duration: 0.25 }, T(scene.length) - 0.55);

    const first = list[0].block.at;
    const last = Math.max(...list.map((e) => e.block.at + e.dur));
    if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: D(last - first), ease: E.linear }, T(first));
  });

  tl.to([wrapper, ...(url ? [url] : [])], { opacity: 0, duration: 0.3, ease: E.linear }, T(scene.length) - 0.3);
  return T(scene.length);
}
