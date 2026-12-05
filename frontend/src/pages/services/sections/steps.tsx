import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/ui";
import { SERVICE_STEPS } from "@/constants/services";

/** A simple, transparent delivery process. */
function ServiceSteps() {
  return (
    <Section tone="sand" containerClassName="py-20 md:py-28">
      <FadeIn className="grid items-start gap-10 md:grid-cols-[0.85fr_1.5fr] md:gap-20">
        <div>
          <SectionHeading eyebrow="طريقة العمل" title="كل خطوة واضحة من البداية" />
          <p className="mt-6 text-base leading-8 text-muted">
            نحدّد المطلوب معك أولًا، ونشاركك صورة واضحة عن مراحل التنفيذ قبل التسليم.
          </p>
        </div>
        <ol className="divide-y divide-border border-t border-border">
          {SERVICE_STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-5 py-7 first:pt-7 md:gap-8 md:py-8">
              <span className="font-display text-4xl font-extrabold leading-none text-brand-ink md:text-5xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-heading text-lg font-bold text-foreground md:text-xl">
                    {step.title}
                  </h3>
                  <ArrowLeft aria-hidden className="size-4 text-brand-ink" />
                </div>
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
