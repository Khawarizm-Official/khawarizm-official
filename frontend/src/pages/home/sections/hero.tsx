import { ArrowUpLeft } from "lucide-react";
import { FadeIn, Magnetic } from "@/components/motion";
import { Container } from "@/components/layout";
import { buttonVariants, RouteLink } from "@/components/ui";
import { Art, Hint } from "@/components/art";
import { SERVICE_ART } from "@/constants/art-map";
import { SERVICES_DETAIL } from "@/constants/services";
import { ROUTES } from "@/router/routes";
import { cn } from "@/lib/utils";
import { BuildStage } from "@/components/build";
import { ERP, SITE } from "@/components/build/scenes";

/** Studio hero: says what we build in one line, then shows it being built (STORY.md §4). */
function Hero() {
  return (
    <section className="bg-background">
      <Container className="grid grid-cols-1 items-center gap-12 pb-16 pt-10 md:pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-16">
        <FadeIn className="min-w-0 lg:col-span-5" y={20}>
          <h1 className="text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.2] font-bold text-balance text-foreground">
            بنبني مواقع وتطبيقات وحلول ذكاء اصطناعي
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-9 text-muted md:text-xl md:leading-10">
            من الفكرة لحد الإطلاق: بنصمّم ونبرمج ونضيف الذكاء الاصطناعي لمشروعك، وكل مشروع بهوية تخصّه.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Magnetic className="w-full sm:w-auto">
              <RouteLink href={ROUTES.contact} className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>
                ابدأ مشروعك
                <ArrowUpLeft aria-hidden className="size-5" />
              </RouteLink>
            </Magnetic>
            <RouteLink href={ROUTES.works} className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full sm:w-auto")}>
              شاهد أعمالنا
            </RouteLink>
          </div>
        </FadeIn>

        <FadeIn className="min-w-0 lg:col-span-7" y={24} delay={0.1}>
          <BuildStage scenes={HERO_SCENES} label="رسم متحرّك: فريق خوارزم بيبني موقع كامل، ويصمّم ويبرمج ويضيف ذكاء اصطناعي ويطلق" />
        </FadeIn>
      </Container>

      <Container>
        <nav aria-label="خدماتنا" className="border-t border-border-strong">
          <ul className="grid grid-cols-2 lg:grid-cols-4">
            {SERVICES_DETAIL.map((service) => (
              <li key={service.id} className="border-b border-border md:border-b-0 [&:nth-child(odd)]:border-e lg:border-e lg:[&:nth-child(4n)]:border-e-0">
                <RouteLink
                  href={`${ROUTES.services}#${service.id}`}
                  className="group flex min-h-24 flex-col justify-between gap-6 p-5 transition-colors hover:bg-sand md:p-6"
                >
                  <Hint text={SERVICE_ART[service.id].hint} decorative className="self-start">
                    <Art name={SERVICE_ART[service.id].art} size={60} className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transform-none" />
                  </Hint>
                  <span className="flex items-center justify-between gap-2 font-heading text-base font-bold text-foreground sm:text-lg md:text-xl">
                    <span className="min-w-0">{service.title}</span>
                    <ArrowUpLeft aria-hidden className="size-5 shrink-0 opacity-40 transition group-hover:opacity-100" />
                  </span>
                </RouteLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}

const HERO_SCENES = [SITE, ERP];

export { Hero };
