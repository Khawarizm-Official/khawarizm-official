import { ArrowUpLeft } from "lucide-react";
import { LaunchPad } from "@/components/launch/launch-pad";
import { Container } from "@/components/layout";
import { Magnetic } from "@/components/motion";
import { buttonVariants, RouteLink } from "@/components/ui";
import { HOME_ANCHORS } from "@/router/routes";
import { cn } from "@/lib/utils";

/** Studio hero: one line about what we build, then the launch that shows it. */
function Hero() {
  return (
    <section className="overflow-hidden bg-navy text-navy-foreground">
      <Container className="grid grid-cols-1 items-center gap-10 pt-10 pb-14 md:pt-14 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-8 lg:py-10">
        {/* no entrance fade: this text is the largest paint, it should be there at once */}
        <div className="min-w-0 lg:col-span-5">
          <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.22] font-black">
            فكرتك
            <br />
            جاهزة <span className="text-brand">للإطلاق</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-9 text-navy-muted md:text-xl md:leading-10">
            خوارزم استوديو تقني: بنصمّم ونبني مواقع وأنظمة، ونركّب فيها ذكاء اصطناعي وأتمتة، ونطلقها معاك.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Magnetic className="w-full sm:w-auto">
              <RouteLink href={HOME_ANCHORS.contact} className={cn(buttonVariants({ size: "lg" }), "w-full border-brand hover:border-surface sm:w-auto")}>
                ابدأ مشروعك
                <ArrowUpLeft aria-hidden className="size-5" />
              </RouteLink>
            </Magnetic>
            <RouteLink href={HOME_ANCHORS.works} className={cn(buttonVariants({ variant: "light", size: "lg" }), "w-full sm:w-auto")}>
              شاهد أعمالنا
            </RouteLink>
          </div>
        </div>

        <LaunchPad className="lg:col-span-7" />
      </Container>
    </section>
  );
}

export { Hero };
