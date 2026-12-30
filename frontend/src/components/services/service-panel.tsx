import { ArrowDown, Check } from "lucide-react";
import { useLocation } from "react-router";
import { buttonVariants, RouteLink } from "@/components/ui";
import { cn } from "@/lib/utils";
import { contactHref } from "@/router/routes";
import type { ServiceDetail } from "@/types";
import { ServiceBoard } from "./boards";
import { SERVICE_LOOK } from "./catalog";
import { Glyph } from "./glyph";

/**
 * One service. Same order everywhere: words on the right (Arabic title, English under it), its board
 * on the left, then what you get, how we go, what moves the price and the request button.
 */
function ServicePanel({ service, heading: Heading = "h3" }: { service: ServiceDetail; heading?: "h2" | "h3" }) {
  const contact = contactHref(useLocation().pathname);
  const look = SERVICE_LOOK[service.id];

  return (
    <article className="rounded-[28px] border-2 border-navy bg-surface p-4 text-foreground sm:p-6 lg:p-8">
      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-5">
          <div className="flex items-center gap-4">
            <Glyph name={look.glyph} size={68} className="shrink-0" />
            <div>
              <Heading className="font-heading text-2xl leading-snug font-extrabold md:text-3xl">{service.title}</Heading>
              <p dir="ltr" className="w-fit text-sm font-semibold text-muted">{service.en}</p>
            </div>
          </div>
          <p className="mt-6 font-heading text-xl leading-9 font-bold md:text-2xl md:leading-10">{service.heading}</p>
          <p className="mt-3 text-base leading-8 text-muted">{service.body}</p>
          <ul className="mt-6 grid gap-2.5">
            {service.points.map((point) => (
              <li key={point} className="flex items-start gap-3 leading-7 font-semibold">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border-2 border-navy bg-brand">
                  <Check aria-hidden className="size-3.5 stroke-[3.5]" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <ServiceBoard id={service.id} />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-heading text-sm font-extrabold">أمثلة:</span>
            {service.outputs.map((output) => (
              <span key={output} className={cn("rounded-pill border-2 border-navy px-3.5 py-0.5 text-sm font-semibold", service.id === "ai-integrations" ? "bg-navy text-navy-foreground" : look.shade)}>{output}</span>
            ))}
          </div>
        </div>
      </div>

      <ol aria-label={`مراحل ${service.title}`} className="mt-8 grid grid-cols-2 gap-x-3 gap-y-5 lg:grid-cols-4">
        {service.flow.map((step, i) => (
          <li key={step} className="border-t-4 border-navy pt-3">
            <span className="font-heading text-sm font-extrabold text-brand-ink">{(i + 1).toLocaleString("ar-EG")}</span>
            <span className="block font-heading leading-7 font-bold">{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-7 flex flex-col gap-5 rounded-[18px] bg-sand p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl leading-8">
          <strong className="font-heading font-extrabold">السعر بيتحدد حسب: </strong>
          {service.priceBy}
        </p>
        <RouteLink href={contact.replace("#", `?service=${service.id}#`)} className={cn(buttonVariants({ size: "lg" }), "shrink-0")}>
          اطلب الخدمة دي
          <ArrowDown aria-hidden className="size-5" />
        </RouteLink>
      </div>
    </article>
  );
}

export { ServicePanel };
