import { useRef, type PropsWithChildren } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ScrollScaleProps = PropsWithChildren<{ className?: string; from?: number }>;

/** A big image that settles to full size as you scroll it into view (scrubbed, so it follows the scroll both ways). */
function ScrollScale({ children, className, from = 0.93 }: ScrollScaleProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          element,
          { scale: from, transformOrigin: "50% 0%" },
          { scale: 1, ease: "none", scrollTrigger: { trigger: element, start: "top 92%", end: "top 40%", scrub: 0.5 } },
        );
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

export { ScrollScale };
