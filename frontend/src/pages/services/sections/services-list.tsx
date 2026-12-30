import { ArrowUpLeft } from "lucide-react";
import { Section, ServiceRows } from "@/components/blocks";
import { buttonVariants, RouteLink } from "@/components/ui";
import { SERVICES_MORE } from "@/constants/services";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";

/** The four services in detail, then a line for everything else. */
function ServicesList() {
  return (
    <Section tone="sand" containerClassName="py-16 md:py-24">
      <ServiceRows heading="h2" />
      <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-lg leading-8 text-foreground">{SERVICES_MORE}</p>
        <RouteLink href={`${ROUTES.services}#contact`} className={cn(buttonVariants({ size: "lg" }), "w-full md:w-auto")}>
          ابدأ مشروعك
          <ArrowUpLeft aria-hidden className="size-5" />
        </RouteLink>
      </div>
    </Section>
  );
}

export { ServicesList };
