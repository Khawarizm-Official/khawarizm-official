import { ArrowDown } from "lucide-react";
import { Section } from "@/components/blocks";
import { ServicePanel } from "@/components/services/service-panel";
import { buttonVariants, RouteLink } from "@/components/ui";
import { SERVICES_DETAIL, SERVICES_MORE } from "@/constants/services";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";

/** The four services in detail, then a line for everything else. */
function ServicesList() {
  return (
    <Section tone="sand" containerClassName="py-16 md:py-24">
      <div className="grid grid-cols-1 gap-8 md:gap-10">
        {SERVICES_DETAIL.map((service) => (
          <div key={service.id} id={service.id} className="scroll-mt-24">
            <ServicePanel service={service} heading="h2" />
          </div>
        ))}
      </div>
      <div className="mt-14 flex flex-col items-center gap-6 text-center">
        <p className="max-w-xl text-lg leading-8 text-foreground">{SERVICES_MORE}</p>
        <RouteLink href={`${ROUTES.services}#contact`} className={cn(buttonVariants({ size: "lg" }), "cta-breathe min-w-64")}>
          ابدأ مشروعك
          <ArrowDown aria-hidden className="size-5" />
        </RouteLink>
      </div>
    </Section>
  );
}

export { ServicesList };
