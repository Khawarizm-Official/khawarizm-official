import { ArrowUpLeft } from "lucide-react";
import { FadeIn, Magnetic } from "@/components/motion";
import { Container } from "@/components/layout";
import { buttonVariants, RouteLink } from "@/components/ui";
import { HOME_ANCHORS, ROUTES } from "@/router/routes";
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
            بنبني مواقع وأنظمة وحلول ذكاء اصطناعي
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-9 text-muted md:text-xl md:leading-10">
            من الفكرة لحد الإطلاق: بنصمّم ونبرمج ونضيف الذكاء الاصطناعي لمشروعك، وكل مشروع بهوية تخصّه.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Magnetic className="w-full sm:w-auto">
              <RouteLink href={HOME_ANCHORS.contact} className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>
                ابدأ مشروعك
                <ArrowUpLeft aria-hidden className="size-5" />
              </RouteLink>
            </Magnetic>
            <RouteLink href={ROUTES.works} className={cn(buttonVariants({ variant: "dark", size: "lg" }), "w-full sm:w-auto")}>
              شاهد أعمالنا
            </RouteLink>
          </div>
        </FadeIn>

        <FadeIn className="min-w-0 lg:col-span-7" y={24} delay={0.1}>
          {/* a navy mat lifts the live window clearly off the cream page */}
          <div className="rounded-[20px] bg-navy p-3 md:p-6">
            <BuildStage legend={false} scenes={HERO_SCENES} label="رسم متحرّك: فريق خوارزم بيبني موقع كامل، ويصمّم ويبرمج ويضيف ذكاء اصطناعي ويطلق" />
          </div>
        </FadeIn>
      </Container>

    </section>
  );
}

const HERO_SCENES = [SITE, ERP];

export { Hero };
