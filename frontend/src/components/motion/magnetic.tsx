import { useRef, type PropsWithChildren } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DURATION } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

type MagneticProps = PropsWithChildren<{ className?: string; /** Max travel in px. */ reach?: number }>;

/** Pulls its child a few pixels toward the pointer — only for the single main action, only with a mouse. */
function Magnetic({ children, className, reach = 8 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const x = gsap.quickTo(element, "x", { duration: DURATION.slow, ease: "power3.out" });
        const y = gsap.quickTo(element, "y", { duration: DURATION.slow, ease: "power3.out" });
        const move = (event: PointerEvent) => {
          const box = element.getBoundingClientRect();
          const dx = (event.clientX - (box.left + box.width / 2)) / (box.width / 2);
          const dy = (event.clientY - (box.top + box.height / 2)) / (box.height / 2);
          x(gsap.utils.clamp(-1, 1, dx) * reach);
          y(gsap.utils.clamp(-1, 1, dy) * reach);
        };
        const leave = () => {
          x(0);
          y(0);
        };
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", leave);
        return () => {
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export { Magnetic };
