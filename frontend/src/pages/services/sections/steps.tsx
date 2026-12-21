import { Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/ui";
import { SERVICE_STEPS } from "@/constants/services";

/** A simple, transparent delivery process. */
function ServiceSteps() {
  return (
    <Section tone="background" containerClassName="py-16 md:py-24">
      <FadeIn className="grid items-start gap-10 md:grid-cols-[0.85fr_1.5fr] md:gap-20">
        <div>
          <SectionHeading eyebrow="طريقة العمل" title="كل خطوة واضحة" />
          <p className="mt-6 text-base leading-8 text-muted">
            نحدّد المطلوب معك أولًا، ونشاركك صورة واضحة عن مراحل التنفيذ قبل التسليم.
          </p>
        </div>
        <ol className="divide-y divide-border-strong border-t border-border-strong">
          {SERVICE_STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-5 py-7 first:pt-7 md:gap-8 md:py-8">
              <span className="font-mono text-3xl font-medium leading-none text-brand-ink md:text-4xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-lg font-bold text-foreground md:text-xl">{step.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-muted md:text-base">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </FadeIn>
    </Section>
  );
}

export { ServiceSteps };
