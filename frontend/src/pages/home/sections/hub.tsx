import { ArrowUpLeft } from "lucide-react";
import { Art, Hint } from "@/components/art";
import { Section } from "@/components/blocks";
import { HUB_ART, HUB_STEP_ART } from "@/constants/art-map";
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
        <ul className="mt-12 grid grid-cols-2 gap-3 border-t border-navy-border pt-8 sm:grid-cols-4 md:mt-16 lg:grid-cols-7" aria-label="أنواع الفرص">
          {HUB.categories.map((category) => {
            const { art, hint } = HUB_ART[category.path.split("/").pop() ?? ""];
            return (
              <li key={category.path} className="flex max-sm:last:col-span-2">
                <Hint text={hint} decorative className="flex w-full">
                  <a
                    href={hubUrl(category.path)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full flex-col items-center gap-4 rounded-thumbnail border-2 border-transparent bg-surface px-3 pt-6 pb-5 text-center transition-[border-color,background-color,translate] duration-200 hover:-translate-y-1 hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none"
                  >
                    <span className="grid size-[84px] place-items-center rounded-pill bg-sand transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none">
                      <Art name={art} size={56} />
                    </span>
                    <span className="flex items-center gap-1.5 font-heading text-lg font-bold text-foreground">
                      {category.label}
                      <ArrowUpLeft aria-hidden className="size-4 opacity-60" />
                    </span>
                  </a>
                </Hint>
              </li>
            );
          })}
        </ul>
      </FadeIn>

      <FadeIn y={20} delay={0.06}>
        <ol className="mt-12 grid border-t border-navy-border md:mt-16 md:grid-cols-3">
          {HUB.steps.map((step, index) => (
            <li key={step.title} className="border-b border-navy-border py-7 md:border-b-0 md:px-8 md:first:ps-0 md:[&:not(:first-child)]:border-s">
              <span aria-hidden className="grid size-16 place-items-center rounded-pill bg-sand">
                <Art name={HUB_STEP_ART[index]} size={42} />
              </span>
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
          <a href={HUB.url} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "surface", size: "lg" }), "w-full sm:w-auto")}>
            زور {HUB.name}
          </a>
        </div>
      </div>
    </Section>
  );
}

export { Hub };
