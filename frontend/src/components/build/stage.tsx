import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { BlockView } from "./blocks";
import { Cursor, CursorGlyph } from "./cursors";
import { ROLES, ROLE_ORDER } from "./roles";
import type { Scene } from "./spec";
import { buildScene } from "./timeline";

gsap.registerPlugin(useGSAP);

type BuildStageProps = {
  scenes: Scene[];
  /** Spoken description of the whole animation. */
  label: string;
  /** `wide` (16:10.5) for the hero and works, `classic` (4:3) for narrow columns. */
  aspect?: "wide" | "classic";
  legend?: boolean;
  className?: string;
};

const ASPECT = { wide: "16 / 10.5", classic: "4 / 3" } as const;

/**
 * "الورشة" v2 (STORY.md §4): four role-cursors — design, code, AI, ship — build a whole page or app at once,
 * scrolling it as they go, then start the next one. Scenes are data (see ./spec.ts). Without animation
 * (reduced motion) the first scene is shown finished and static.
 */
export function BuildStage({ scenes, label, aspect = "wide", legend = true, className }: BuildStageProps) {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const inView = useInView(rootRef, "80px");
  const inViewRef = useRef(false);
  const [box, setBox] = useState({ w: 0, h: 0 });
  // the timeline is only built once the stage has been near the screen: stages far down a page cost nothing at load
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let idle = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // build after first paint so the timeline never competes with the page's first load
        idle = window.requestIdleCallback ? window.requestIdleCallback(() => setArmed(true), { timeout: 1500 }) : window.setTimeout(() => setArmed(true), 300);
      },
      { rootMargin: "200px" },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox((prev) => (Math.abs(prev.w - width) > 12 || Math.abs(prev.h - height) > 12 ? { w: width, h: height } : prev));
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    inViewRef.current = inView;
    tlRef.current?.paused(!inView);
  }, [inView]);

  useGSAP(
    () => {
      const root = rootRef.current;
      const canvas = canvasRef.current;
      if (!root || !canvas || box.w === 0 || !armed) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const W = canvas.clientWidth;
        const H = canvas.clientHeight;
        const tl = gsap.timeline({ repeat: -1, paused: !inViewRef.current });
        let t = 0;
        scenes.forEach((scene) => {
          t = buildScene(tl, root, scene, t, W, H);
        });
        tlRef.current = tl;
        return () => {
          tl.kill();
          tlRef.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [box.w, box.h, scenes, armed] },
  );

  return (
    <figure ref={rootRef} role="img" aria-label={label} className={cn("select-none", className)}>
      <div className="overflow-hidden rounded-thumbnail border border-navy-border bg-navy">
        <div aria-hidden className="flex items-center gap-[max(8px,1.4cqw)] bg-navy-surface px-3 py-2.5">
          <span className="flex gap-1.5">
            <i className="block size-2.5 rounded-full bg-brand" />
            <i className="block size-2.5 rounded-full bg-navy-400" />
            <i className="block size-2.5 rounded-full bg-navy-300" />
          </span>
          <span dir="ltr" className="relative mx-auto h-6 w-[min(56%,320px)] rounded-full bg-navy font-mono text-xs leading-6 text-navy-muted">
            {scenes.map((scene, i) => (
              <span key={scene.id} data-url={scene.id} className={cn("absolute inset-0 truncate px-3 text-center", i > 0 && "opacity-0")}>
                {scene.url}
              </span>
            ))}
          </span>
          <span className="relative h-6 w-[5.5rem] shrink-0 font-heading text-xs font-bold leading-6">
            <span data-live-wait className="absolute inset-0 flex items-center justify-end gap-1.5 text-navy-muted opacity-0">
              جارٍ البناء
              <i className="block size-2 rounded-full bg-brand" />
            </span>
            <span data-live-done className="absolute inset-0 flex items-center justify-end gap-1.5 text-navy-foreground">
              تم الإطلاق
              <i className="block size-2 rounded-full bg-success" />
            </span>
          </span>
        </div>

        <div ref={canvasRef} aria-hidden className="relative overflow-hidden bg-background [container-type:inline-size]" style={{ aspectRatio: ASPECT[aspect] }}>
          {scenes.map((scene, si) => (
            <div key={scene.id} data-scene={scene.id} className={cn("absolute inset-0", si > 0 && "opacity-0")}>
              <div data-page={scene.id} className="absolute inset-x-0 top-0" style={{ height: `${scene.pageH}cqw` }}>
                {scene.blocks.map((block, i) => (block.fx ? null : <BlockView key={i} block={block} index={i} id={`${scene.id}:${i}`} />))}
              </div>
              <div className="absolute inset-0">{scene.blocks.map((block, i) => (block.fx ? <BlockView key={i} block={block} index={i} id={`${scene.id}:${i}`} /> : null))}</div>
            </div>
          ))}
          {ROLE_ORDER.map((role) => (
            <Cursor key={role} role={role} />
          ))}
        </div>
      </div>

      {legend ? (
        <ul aria-hidden className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 md:grid-cols-4">
          {ROLE_ORDER.map((role) => (
            <li key={role}>
              <div className="flex items-center gap-2">
                <CursorGlyph role={role} className="size-5 shrink-0" />
                <span className="font-heading text-base font-bold text-foreground">{ROLES[role].verb}</span>
              </div>
              <span className="mt-0.5 block text-sm text-muted">{ROLES[role].note}</span>
              <span className="mt-2 block h-[3px] overflow-hidden rounded-full bg-border-strong">
                <i data-bar={role} className="block h-full origin-right" style={{ backgroundColor: ROLES[role].color }} />
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </figure>
  );
}
