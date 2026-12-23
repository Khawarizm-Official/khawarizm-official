import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Section } from "@/components/blocks";
import { SectionHeading } from "@/components/ui";
import { GSAP_EASE as E } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PORTRAIT = "https://commons.wikimedia.org/wiki/Special:FilePath/1983_CPA_5426_(1).png";

/** The story told as four short chapters; the text is the studio's own (no added claims). */
const CHAPTERS = [
  {
    title: "الاسم",
    body: "اخترنا اسم خوارزم استلهامًا من العالم محمد بن موسى الخوارزمي؛ أحد الأسماء البارزة في تاريخ الرياضيات، والاسم الذي ارتبط بمفهوم الخوارزميات.",
  },
  {
    title: "الفكرة",
    body: "بالنسبة لنا، الاسم مش مجرد عنوان. هو تذكير إن كل فكرة كبيرة ممكن تبدأ بسؤال، وإن التفكير المنطقي وتقسيم المشكلة لخطوات واضحة يقدروا يحوّلوا التعقيد لحل.",
    steps: ["سؤال", "خطوات واضحة", "حل"],
  },
  {
    title: "البداية",
    body: "ومن هنا اتكوّنت فكرة خوارزم: مساحة نقرّب فيها التكنولوجيا للناس، ونشارك المعرفة بشكل عملي، ونشتغل على مواقع وحلول رقمية تبدأ من احتياج حقيقي.",
  },
  {
    title: "لسه بنبني",
    body: "لسه بنبني ونتعلّم ونجرّب؛ وكل خطوة جديدة جزء من حكاية أكبر عنوانها إن المعرفة قيمتها الحقيقية بتظهر لما نستخدمها ونصنع بيها حاجة مفيدة.",
  },
];

/** Why the name: his portrait beside a four-chapter story. A gold thread fills as you read and each chapter lights up when it arrives (the same device as the process section, so the page keeps one language). */
export function AboutStory() {
  const rootRef = useRef<HTMLElement>(null);
  const [failed, setFailed] = useState(false);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const line = q('[data-s="line"]');
        const nodes = q('[data-s="node"]');
        const items = q('[data-s="chapter"]');
        const chips = q('[data-s="chip"]');

        gsap.set(nodes, { backgroundColor: "#172B5A", color: "#FFFFFF" });
        gsap.set(items, { opacity: 0.35 });
        gsap.set(chips, { opacity: 0, y: 10 });

        const tl = gsap.timeline({
          defaults: { ease: E.linear },
          scrollTrigger: { trigger: q('[data-s="list"]')[0], start: "top 70%", end: "bottom 65%", scrub: 0.6 },
        });
        tl.fromTo(line, { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0);
        nodes.forEach((node, i) => {
          const at = Math.max(i / (nodes.length - 1 || 1) - 0.001, 0);
          tl.to(node, { backgroundColor: "#E5B65C", color: "#0F1F45", duration: 0.05, ease: E.out }, at).to(items[i], { opacity: 1, duration: 0.08, ease: E.out }, at);
        });
        // the question → steps → answer chips settle one by one when chapter two lights up
        tl.to(chips, { opacity: 1, y: 0, duration: 0.08, stagger: 0.04, ease: E.out }, 1 / (nodes.length - 1 || 1));

        gsap.from(q('[data-s="portrait"]'), {
          opacity: 0,
          y: 28,
          duration: 0.8,
          ease: E.out,
          scrollTrigger: { trigger: q('[data-s="portrait"]')[0], start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <Section ref={rootRef} id="about-story" tone="navy" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5 md:order-2">
          <figure data-s="portrait" className="mx-auto w-full max-w-[360px] md:sticky md:top-28">
            <div className="relative">
              <span aria-hidden className="absolute -inset-3 rounded-thumbnail border border-brand/60" />
              <div className="relative overflow-hidden rounded-thumbnail border border-navy-border bg-sand p-3">
                <div className={`overflow-hidden rounded-control ${failed ? "bg-white" : "bg-sand"}`}>
                  {failed ? (
                    <img src="/assets/brand/logo.svg" alt="محمد بن موسى الخوارزمي" className="aspect-[4/5] w-full object-contain p-6" loading="lazy" />
                  ) : (
                    <img
                      src={PORTRAIT}
                      alt="محمد بن موسى الخوارزمي"
                      className="aspect-[4/5] w-full object-cover object-top"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setFailed(true)}
                    />
                  )}
                </div>
                <figcaption className="px-2 pt-4 pb-2 text-center">
                  <span className="block font-heading text-xl font-bold text-foreground">محمد بن موسى الخوارزمي</span>
                  <span className="mt-1.5 block text-sm leading-6 text-muted">عالم ارتبط اسمه بتاريخ الرياضيات والخوارزميات</span>
                </figcaption>
              </div>
            </div>
          </figure>
        </div>

        <div className="md:col-span-7 md:order-1">
          <SectionHeading tone="dark" index="02" eyebrow="حكاية الاسم والبداية" title="اسم له حكاية… وفكرة لسه بتكبر." />

          <ol data-s="list" className="relative mt-12 space-y-12 md:mt-14">
            <span aria-hidden className="absolute bottom-3 right-[15px] top-3 w-px bg-navy-border" />
            <span aria-hidden data-s="line" className="absolute bottom-3 right-[15px] top-3 w-px origin-top bg-brand" />
            {CHAPTERS.map((chapter, i) => (
              <li key={chapter.title} data-s="chapter" className="relative pr-14">
                <span
                  data-s="node"
                  dir="ltr"
                  className="absolute right-0 top-0 flex size-[31px] items-center justify-center rounded-full border border-navy-border bg-brand font-mono text-sm font-semibold text-brand-foreground"
                >
                  {i + 1}
                </span>
                <h3 className="font-heading text-2xl font-bold text-navy-foreground">{chapter.title}</h3>
                <p className="mt-3 max-w-xl text-lg leading-9 text-navy-muted">{chapter.body}</p>
                {chapter.steps ? (
                  <ul className="mt-5 flex flex-wrap items-center gap-2" aria-label="سؤال، خطوات واضحة، حل">
                    {chapter.steps.map((step, k) => (
                      <li key={step} className="flex items-center gap-2">
                        <span data-s="chip" className="rounded-pill bg-brand px-4 py-1.5 font-heading text-sm font-semibold text-brand-foreground">
                          {step}
                        </span>
                        {k < chapter.steps.length - 1 ? <span aria-hidden data-s="chip" className="h-px w-6 bg-navy-300" /> : null}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
