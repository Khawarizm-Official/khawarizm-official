import { ArrowUpLeft } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { Container } from "@/components/layout";
import { BrowserFrame, buttonVariants, RouteLink } from "@/components/ui";
import { PROJECTS } from "@/constants/home";
import { SERVICES_DETAIL } from "@/constants/services";
import { SITE } from "@/constants/site";
import { ROUTES } from "@/router/routes";
import { cn } from "@/lib/utils";

const primary = PROJECTS.find((project) => project.id === "coffee-wizard");
const secondary = PROJECTS.find((project) => project.id === "modar-erp");

/** Studio hero: the promise, one CTA, real work as the visual, and the four services at a glance. */
function Hero() {
  return (
    <section className="bg-background">
      <Container className="grid grid-cols-1 items-center gap-14 pb-20 pt-10 md:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
        <FadeIn className="lg:col-span-6" y={20}>
          <p className="flex items-center gap-3 font-heading text-sm font-semibold text-brand-ink">
            <span dir="ltr" className="font-mono text-sm font-medium tracking-wider">KHAWARIZM STUDIO</span>
            <span aria-hidden className="h-px w-10 bg-current opacity-60" />
            <span>استوديو تقني</span>
          </p>
          <h1 className="mt-6 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.2] font-bold text-balance text-foreground">
            مواقع وتطبيقات{" "}
            <span className="underline decoration-brand decoration-[6px] underline-offset-[14px]">بشخصية</span>{" "}
            تخص مشروعك
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-9 text-muted md:text-xl md:leading-10">
            {SITE.pitch}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <RouteLink href={ROUTES.contact} className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>
              ابدأ مشروعك
              <ArrowUpLeft aria-hidden className="size-5" />
            </RouteLink>
            <RouteLink href={ROUTES.works} className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full sm:w-auto")}>
              شاهد أعمالنا
            </RouteLink>
          </div>
        </FadeIn>

        <FadeIn className="relative mb-12 lg:col-span-6 lg:mb-10" y={24} delay={0.1}>
          <span aria-hidden className="absolute -right-4 -top-4 hidden size-28 rounded-control bg-brand md:block" />
          {primary?.gallery[0] && (
            <BrowserFrame
              priority
              src={primary.gallery[0]}
              alt={`لقطة من موقع ${primary.title}`}
              address="coffee-wizard-one.vercel.app"
              className="relative"
            />
          )}
          {secondary?.gallery[0] && (
            <BrowserFrame
              src={secondary.gallery[0]}
              alt={`لقطة من نظام ${secondary.title}`}
              address="modar-erp.vercel.app"
              className="absolute -bottom-10 right-4 w-[56%] md:-bottom-12"
            />
          )}
        </FadeIn>
      </Container>

      <Container>
        <nav aria-label="خدماتنا" className="border-t border-border-strong">
          <ul className="grid grid-cols-2 lg:grid-cols-4">
            {SERVICES_DETAIL.map((service, index) => (
              <li key={service.id} className="border-b border-border md:border-b-0 [&:nth-child(odd)]:border-e lg:border-e lg:[&:nth-child(4n)]:border-e-0">
                <RouteLink
                  href={`${ROUTES.services}#${service.id}`}
                  className="group flex min-h-24 flex-col justify-between gap-6 p-5 transition-colors hover:bg-sand md:p-6"
                >
                  <span dir="ltr" className="font-mono text-xs font-medium tracking-wider text-brand-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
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

export { Hero };
