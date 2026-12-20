import { ArrowUpLeft } from "lucide-react";
import { Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { buttonVariants, SectionHeading } from "@/components/ui";
import { HUB, hubUrl } from "@/constants/site";
import { cn } from "@/lib/utils";

/** 06 — Khawarizm Hub: our second site, last on purpose. Real categories and steps, no counts (they change daily). */
function Hub() {
  return (
    <Section id="hub" tone="navy" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <SectionHeading className="md:col-span-7" tone="dark" index="06" eyebrow={HUB.name} title="وكمان عندنا خوارزم هاب" />
        <p className="text-lg leading-9 text-navy-muted md:col-span-5">{HUB.description}</p>
      </div>

      <FadeIn y={20}>
        <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-navy-border pt-8 md:mt-16" aria-label="أنواع الفرص">
          {HUB.categories.map((category) => (
            <li key={category.path}>
              <a
                href={hubUrl(category.path)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading text-2xl font-bold text-navy-foreground underline decoration-navy-border decoration-2 underline-offset-8 transition-colors hover:text-brand hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus md:text-3xl"
              >
                {category.label}
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>

      <FadeIn y={20} delay={0.06}>
        <ol className="mt-12 grid border-t border-navy-border md:mt-16 md:grid-cols-3">
          {HUB.steps.map((step, index) => (
            <li key={step.title} className="border-b border-navy-border py-7 md:border-b-0 md:px-8 md:first:ps-0 md:[&:not(:first-child)]:border-s">
              <p dir="ltr" className="font-mono text-sm text-brand">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-heading text-xl font-bold text-navy-foreground">{step.title}</h3>
              <p className="mt-2 text-base leading-8 text-navy-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </FadeIn>

      <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="font-heading text-base font-semibold text-navy-muted">{HUB.promises.join(" · ")}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={hubUrl("/opportunities")} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>
            تصفّح الفرص
            <ArrowUpLeft aria-hidden className="size-5" />
          </a>
          <a href={HUB.url} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "light", size: "lg" }), "w-full sm:w-auto")}>
            زور {HUB.name}
          </a>
        </div>
      </div>
    </Section>
  );
}

export { Hub };
