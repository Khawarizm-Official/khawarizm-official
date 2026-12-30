import { Section } from "@/components/blocks";
import { ServiceConsole } from "@/components/services/service-console";
import { SectionHeading } from "@/components/ui";
import { SERVICES_DETAIL, SERVICES_MORE } from "@/constants/services";

/** What we build, said once: four services, one open at a time. */
function Services() {
  return (
    <Section id="services" tone="background" className="relative scroll-mt-16 md:scroll-mt-20" containerClassName="py-16 md:py-24">
      {SERVICES_DETAIL.map((service) => (
        <span key={service.id} id={service.id} aria-hidden className="absolute top-0 scroll-mt-16 md:scroll-mt-20" />
      ))}
      <SectionHeading index="01" eyebrow="الخدمات" title="بنعمل إيه؟" />
      <p className="mt-4 mb-10 max-w-2xl text-lg leading-9 text-muted">مواقع، أنظمة، ذكاء اصطناعي وأتمتة. اختار اللي يشبه احتياجك وشوفه وهو شغّال.</p>
      <ServiceConsole />
      <p className="mt-8 text-center text-lg leading-8">{SERVICES_MORE}</p>
    </Section>
  );
}

export { Services };
