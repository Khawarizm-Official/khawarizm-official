import { ArrowDown } from "lucide-react";
import { Section, ServiceRows } from "@/components/blocks";
import { buttonVariants, RouteLink, SectionHeading } from "@/components/ui";
import { SERVICES_MORE } from "@/constants/services";
import { cn } from "@/lib/utils";
import { HOME_ANCHORS } from "@/router/routes";

/** 04 — Services in detail: exactly what we offer, one row each. */
function Services() {
  return (
    <Section id="services" tone="sand" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <SectionHeading index="02" eyebrow="الخدمات" title="كل خدمة بتفاصيلها" />

      <div className="mt-12 md:mt-16">
        <ServiceRows />
      </div>

      <div className="mt-14 flex flex-col items-center gap-6 text-center">
        <p className="max-w-xl text-lg leading-8 text-foreground">{SERVICES_MORE}</p>
        <RouteLink href={HOME_ANCHORS.contact} className={cn(buttonVariants({ size: "lg" }), "cta-breathe min-w-64")}>
          ابدأ مشروعك
          <ArrowDown aria-hidden className="size-5" />
        </RouteLink>
      </div>
    </Section>
  );
}

export { Services };
