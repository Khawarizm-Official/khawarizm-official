import { ArrowUpLeft } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { Section } from "@/components/blocks";
import { buttonVariants, SectionHeading } from "@/components/ui";
import { HUB } from "@/constants/site";
import { cn } from "@/lib/utils";

const PILLARS = ["فرص", "منح", "خدمات مجانية"] as const;

/** 05 — Khawarizm Hub: our second site, last on purpose. Links out only when the URL is known. */
function Hub() {
  return (
    <Section id="hub" tone="navy" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <SectionHeading className="md:col-span-7" tone="dark" index="05" eyebrow={HUB.name} title="وكمان عندنا خوارزم هاب" />
        <p className="text-lg leading-9 text-navy-muted md:col-span-5">{HUB.description}</p>
      </div>

      <FadeIn y={20}>
        <ul className="mt-12 grid border-t border-navy-border md:mt-16 md:grid-cols-3">
          {PILLARS.map((pillar, index) => (
            <li key={pillar} className="flex items-baseline justify-between gap-4 border-b border-navy-border py-8 md:border-b-0 md:px-8 md:first:ps-0 md:[&:not(:first-child)]:border-s">
              <span className="font-heading text-3xl font-bold text-navy-foreground md:text-4xl">{pillar}</span>
              <span dir="ltr" className="font-mono text-sm text-brand">{String(index + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
      </FadeIn>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        {HUB.url ? (
          <a href={HUB.url} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>
            زور {HUB.name}
            <ArrowUpLeft aria-hidden className="size-5" />
          </a>
        ) : (
          <p className="inline-flex items-center gap-3 rounded-pill border border-navy-border px-5 py-3 text-base text-navy-foreground">
            <span aria-hidden className="size-2 rounded-full bg-brand" />
            الرابط قريبًا
          </p>
        )}
      </div>
    </Section>
  );
}

export { Hub };
