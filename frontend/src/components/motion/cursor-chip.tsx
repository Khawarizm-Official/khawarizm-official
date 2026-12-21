import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DURATION } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

/**
 * The studio's cursor tag (same language as the hero's role cursors): over any element with
 * `data-cursor="شاهد"` a small gold tag follows the pointer, like a collaborator's name tag.
 * Mouse only, and off under reduced motion; touch users just tap the card.
 */
function CursorChip() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const chip = ref.current;
      if (!chip) return;
      const label = chip.firstElementChild as HTMLElement | null;
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const x = gsap.quickTo(chip, "x", { duration: DURATION.fast + 0.04, ease: "power3.out" });
        const y = gsap.quickTo(chip, "y", { duration: DURATION.fast + 0.04, ease: "power3.out" });
        let shown = false;
        const show = (next: boolean) => {
          if (next === shown) return;
          shown = next;
          gsap.to(chip, { opacity: next ? 1 : 0, scale: next ? 1 : 0.85, duration: DURATION.fast, overwrite: "auto" });
        };
        const move = (event: PointerEvent) => {
          const target = (event.target as Element | null)?.closest?.("[data-cursor]");
          if (target && label) {
            label.textContent = target.getAttribute("data-cursor");
            x(event.clientX + 14);
            y(event.clientY + 18);
            show(true);
          } else {
            show(false);
          }
        };
        const leave = () => show(false);
        window.addEventListener("pointermove", move, { passive: true });
        document.documentElement.addEventListener("pointerleave", leave);
        return () => {
          window.removeEventListener("pointermove", move);
          document.documentElement.removeEventListener("pointerleave", leave);
          show(false);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[55] opacity-0">
      <span className="block whitespace-nowrap rounded-full bg-brand px-3.5 py-1 font-heading text-sm font-bold text-brand-foreground shadow-elevation-1" />
    </div>
  );
}

export { CursorChip };
