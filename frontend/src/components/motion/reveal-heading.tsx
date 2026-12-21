import { useRef, type ElementType } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { DURATION, GSAP_EASE } from "@/lib/motion";

gsap.registerPlugin(useGSAP, SplitText);

type RevealHeadingProps = {
  as?: ElementType;
  className?: string;
  dir?: "auto" | "rtl" | "ltr";
  children: string;
};

/**
 * Page title entering line by line from under a mask — one orchestrated moment per page.
 * Split by lines only: Arabic letters connect, so splitting into characters would break them.
 * Under reduced motion the title is simply there.
 */
function RevealHeading({ as: Tag = "h1", className, dir, children }: RevealHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(element, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) => {
            // Room for tall Arabic glyphs so the mask never clips them (layout stays unchanged).
            self.masks.forEach((mask) => {
              const style = (mask as HTMLElement).style;
              style.paddingBlock = "0.16em";
              style.marginBlock = "-0.16em";
            });
            return gsap.from(self.lines, { yPercent: 105, duration: DURATION.story, ease: GSAP_EASE.out, stagger: 0.09 });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} dir={dir}>
      {children}
    </Tag>
  );
}

export { RevealHeading };
