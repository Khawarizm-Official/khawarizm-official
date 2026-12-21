import { Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { RouteLink, SectionHeading } from "@/components/ui";
import { ROUTES } from "@/router/routes";

const PILLARS = [
  {
    number: "01",
    title: "بنبني",
    text: "استوديو بيصمّم وينفّذ مواقع وتطبيقات وحلول ذكاء اصطناعي وأتمتة، بهوية خاصة لكل مشروع.",
    href: ROUTES.services,
    label: "الخدمات",
  },
  {
    number: "02",
    title: "بنعلّم",
    text: "كورسات برمجة بالعربي، مجانية على يوتيوب، ومعاها مجتمع بيسندك وإنت بتتعلّم.",
    href: ROUTES.courses,
    label: "الكورسات",
  },
  {
    number: "03",
    title: "بنشارك",
    text: "في خوارزم هاب بنشارك الفرص والمنح والخدمات المجانية، وبنوضّح توجّهنا في دعم اللي بيبدأوا.",
    href: `${ROUTES.home}#hub`,
    label: "خوارزم هاب",
  },
] as const;

/** What the team does, in the same order as the site: studio, courses, hub. */
export function AboutIdentity() {
  return (
    <Section id="what-we-do" tone="sand" className="scroll-mt-24" containerClassName="py-16 md:py-24">
      <SectionHeading index="03" eyebrow="شغلنا" title="بنعمل إيه في خوارزم؟" />
      <ol className="mt-12 border-t border-border-strong md:mt-16">
        {PILLARS.map((pillar) => (
          <li key={pillar.number} className="grid gap-4 border-b border-border-strong py-9 md:grid-cols-12 md:gap-10 md:py-11">
            <div className="md:col-span-4">
              <p className="font-mono text-sm font-medium text-brand-ink" dir="ltr">
                {pillar.number}
              </p>
              <h3 className="mt-3 font-heading text-3xl font-bold text-foreground">{pillar.title}</h3>
            </div>
            <FadeIn className="md:col-span-8" y={16}>
              <p className="max-w-2xl text-lg leading-9 text-foreground">{pillar.text}</p>
              <RouteLink href={pillar.href} className="mt-4 inline-block font-heading text-base font-semibold text-link underline underline-offset-4 hover:text-link-hover">
                {pillar.label}
              </RouteLink>
            </FadeIn>
          </li>
        ))}
      </ol>
    </Section>
  );
}
