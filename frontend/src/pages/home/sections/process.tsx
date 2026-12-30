import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpLeft, Rocket } from "lucide-react";
import { Section } from "@/components/blocks";
import { buttonVariants, RouteLink, SectionHeading } from "@/components/ui";
import { Art } from "@/components/art";
import { STEP_ART } from "@/constants/art-map";
import { SERVICE_STEPS } from "@/constants/services";
import { GSAP_EASE as E } from "@/lib/motion";
import { HOME_ANCHORS } from "@/router/routes";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Process: what happens after you get in touch. A real sequence, so it is numbered;
 * a gold line fills as you scroll and lights each step when it arrives. Steps come from
 * `SERVICE_STEPS` (no timelines or promises beyond what the services page says).
 */
function Process() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const line = q('[data-p="line"]');
        const nodes = q('[data-p="node"]');
        const steps = q('[data-p="step"] h3');
        const wide = window.matchMedia("(min-width: 768px)").matches;

        gsap.set(nodes, { backgroundColor: "#172B5A", color: "#FFFFFF" });
        const plates = q('[data-p="plate"]');
        gsap.set(steps, { opacity: 0.45 });
        gsap.set(plates, { opacity: 0.62, scale: 0.94 });

        const tl = gsap.timeline({
          defaults: { ease: E.linear },
          scrollTrigger: { trigger: q('[data-p="list"]')[0], start: "top 75%", end: "bottom 60%", scrub: 0.6 },
        });
        tl.fromTo(line, wide ? { scaleX: 0 } : { scaleY: 0 }, wide ? { scaleX: 1, duration: 1 } : { scaleY: 1, duration: 1 }, 0);
        // the rocket rides the tip of the line
        tl.fromTo(q('[data-p="ship"]'), wide ? { right: "0%" } : { top: "0%" }, wide ? { right: "96%", duration: 1 } : { top: "94%", duration: 1 }, 0);
        nodes.forEach((node, i) => {
          const at = i / (nodes.length - 1 || 1) - 0.001;
          tl.to(node, { backgroundColor: "#E5B65C", color: "#0F1F45", duration: 0.05, ease: E.out }, Math.max(at, 0))
            .to(steps[i], { opacity: 1, duration: 0.08, ease: E.out }, Math.max(at, 0))
            .to(plates[i], { opacity: 1, scale: 1, duration: 0.1, ease: E.pop }, Math.max(at, 0));
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <Section ref={rootRef} id="process" tone="navy" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <SectionHeading tone="dark" index="03" eyebrow="الخطوات" title="من رسالتك للإطلاق" />

      <ol data-p="list" className="relative mt-14 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
        {/* track + fill: vertical on mobile, horizontal from md */}
        <span aria-hidden className="absolute bottom-3 right-[15px] top-3 w-px bg-navy-border md:inset-x-0 md:bottom-auto md:right-0 md:top-[15px] md:h-px md:w-auto" />
        <span
          aria-hidden
          data-p="line"
          className="absolute bottom-3 right-[15px] top-3 w-px origin-top bg-brand md:inset-x-0 md:bottom-auto md:right-0 md:top-[15px] md:h-px md:w-auto md:origin-right"
        />
        <span aria-hidden data-p="ship" className="absolute right-0 top-0 z-10 grid size-[31px] place-items-center motion-reduce:hidden md:top-[-34px]">
          <Rocket className="size-7 rotate-[225deg] fill-brand stroke-navy-foreground max-md:hidden" />
        </span>
        {SERVICE_STEPS.map((step, index) => (
          <li key={step.title} data-p="step" className="relative ps-0 pr-14 md:pr-0 md:pt-16">
            <span
              data-p="node"
              dir="ltr"
              className="absolute right-0 top-0 flex size-[31px] items-center justify-center rounded-full border border-navy-border bg-brand font-mono text-sm font-semibold text-brand-foreground"
            >
              {index + 1}
            </span>
            <div data-p="plate" aria-hidden className="mb-5 grid size-[76px] place-items-center rounded-pill bg-sand ring-4 ring-navy-surface">
              <Art name={STEP_ART[index]} size={50} />
            </div>
            <h3 className="font-heading text-2xl font-bold text-navy-foreground">{step.title}</h3>
            <p className="mt-3 max-w-sm text-lg leading-8 text-navy-muted">{step.description}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 flex justify-center md:mt-20">
        <RouteLink href={HOME_ANCHORS.contact} className={cn(buttonVariants({ size: "lg" }), "cta-breathe w-full sm:w-auto sm:min-w-72")}>
          ابدأ مشروعك
          <ArrowUpLeft aria-hidden className="size-5" />
        </RouteLink>
      </div>
    </Section>
  );
}

export { Process };
