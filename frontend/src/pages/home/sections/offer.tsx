import { ArrowDown } from "lucide-react";
import { Art } from "@/components/art";
import { Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { RouteLink } from "@/components/ui";
import { SERVICE_ART } from "@/constants/art-map";
import { SERVICE_TONES } from "@/constants/service-tones";
import { SERVICES_DETAIL } from "@/constants/services";
import { cn } from "@/lib/utils";

/** What leaves the studio, said once: four things, each jumping to its own details further down. */
function Offer() {
  return (
    <Section id="offer" tone="background" containerClassName="pt-4 pb-16 md:pb-24">
      <h2 className="font-heading text-2xl font-bold text-balance text-foreground md:text-3xl">بنسلّم أربع حاجات</h2>

      <FadeIn y={16}>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_DETAIL.map((service) => {
            const tone = SERVICE_TONES[service.id];
            return (
              <li key={service.id} className="flex">
                <RouteLink
                  href={`/#${service.id}`}
                  className={cn(
                    "group flex w-full flex-col rounded-2xl border p-4 sm:p-6 transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-elevation-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none",
                    tone.card,
                  )}
                >
                  <span className="flex items-center gap-4 sm:block">
                    <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-sand sm:size-[76px]">
                      <Art name={SERVICE_ART[service.id].art} size={52} />
                    </span>
                    <span className="block sm:mt-5">
                      <span className="block font-heading text-lg leading-8 font-bold sm:text-xl">{service.title}</span>
                      <span dir="ltr" className={cn("block text-right text-sm", tone.soft)}>{service.en}</span>
                    </span>
                  </span>
                  <span className="mt-4 flex flex-wrap gap-2">
                    {service.outputs.map((output) => (
                      <span key={output} className={cn("rounded-control px-2.5 py-1 text-sm font-semibold", tone.chip)}>
                        {output}
                      </span>
                    ))}
                  </span>
                  <span className="mt-auto flex items-center gap-2 pt-4 font-heading sm:pt-6 text-sm font-bold">
                    التفاصيل
                    <ArrowDown aria-hidden className="size-4 transition-transform group-hover:translate-y-1 motion-reduce:transform-none" />
                  </span>
                </RouteLink>
              </li>
            );
          })}
        </ul>
      </FadeIn>
    </Section>
  );
}

export { Offer };
