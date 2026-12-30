import { ArrowUpLeft } from "lucide-react";
import { Section, ServiceRows } from "@/components/blocks";
import { buttonVariants, RouteLink, SectionHeading } from "@/components/ui";
import { SERVICES_MORE } from "@/constants/services";
import { cn } from "@/lib/utils";
import { HOME_ANCHORS } from "@/router/routes";

/** 04 — Services in detail: exactly what we offer, one row each. */
function Services() {
  return (
    <Section id="services" tone="sand" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <SectionHeading index="02" eyebrow="الخدمات" title="بنقدّم إيه بالظبط" />

      <div className="mt-12 md:mt-16">
        <ServiceRows />
      </div>

      <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-lg leading-8 text-foreground">{SERVICES_MORE}</p>
        <RouteLink href={HOME_ANCHORS.contact} className={cn(buttonVariants({ size: "lg" }), "w-full md:w-auto")}>
          ابدأ مشروعك
          <ArrowUpLeft aria-hidden className="size-5" />
        </RouteLink>
      </div>
    </Section>
  );
}

export { Services };
