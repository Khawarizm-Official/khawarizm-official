import { ArrowLeft, Sparkles } from "lucide-react";
import { Section } from "@/components/blocks";
import { RouteLink, buttonVariants } from "@/components/ui";
import { ROUTES } from "@/router/routes";
import { cn } from "@/lib/utils";

function WhoWeAre() {
  return (
    <Section tone="surface" containerClassName="pb-16 md:pb-24">
      <div className="relative overflow-hidden rounded-md bg-navy px-6 py-10 text-white md:px-14 md:py-14">
        <div aria-hidden className="pointer-events-none absolute -left-12 -top-20 size-64 rounded-full border border-white/10" />
        <div aria-hidden className="pointer-events-none absolute -bottom-28 right-[28%] size-72 rounded-full border border-gold/20" />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-gold">
              <Sparkles className="size-4" />
              الحكاية وراء خوارزم
            </span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold leading-relaxed md:text-4xl">
              إحنا مين؟ وإيه اللي بنحاول نبنيه؟
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-8 text-white/75 md:text-base">
              خوارزم أكاديمية تقنية واستوديو رقمي؛ بنساعد الشباب يتعلموا البرمجة
              بعقلية عملية، وبنحوّل الأفكار إلى مواقع ومنتجات رقمية.
            </p>
          </div>
          <RouteLink
            href={ROUTES.about}
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "shrink-0 gap-3")}
          >
            اكتشف قصتنا
            <ArrowLeft className="size-4" />
          </RouteLink>
        </div>
      </div>
    </Section>
  );
}

export { WhoWeAre };
