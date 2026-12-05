import { Section, ServiceDetailCard } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/ui";
import { SERVICES_DETAIL } from "@/constants/services";

/** Services overview: clear separation between learning and digital delivery. */
function ServicesList() {
  return (
    <Section tone="background" containerClassName="py-20 md:py-28">
      <FadeIn className="grid items-end gap-8 border-b border-border pb-12 md:grid-cols-2 md:gap-20 md:pb-16">
        <SectionHeading
          size="md"
          eyebrow="مجالاتنا"
          title="مساحة للتعلّم، وفريق يساعدك على التنفيذ"
        />
        <p className="max-w-142.5 text-base leading-8 text-muted">
          سواء كنت تريد تعلّم البرمجة بنفسك أو تحتاج إلى موقع أو تطبيق يخدم مشروعك، ستجد في خوارزم مسارًا واضحًا يبدأ من احتياجك الحقيقي.
        </p>
      </FadeIn>

      <div className="mt-12 md:mt-16">
        {SERVICES_DETAIL.map((service, index) => (
          <div
            id={`service-${index + 1}`}
            key={service.title}
            className="scroll-mt-28 border-b border-border py-10 first:pt-0 md:py-14"
          >
            <FadeIn delay={index * 0.06}>
              <ServiceDetailCard
                title={service.title}
                heading={service.heading}
                body={service.body}
                icon={service.icon}
                points={service.points}
                defaultOpen={index === 0}
              />
            </FadeIn>
          </div>
        ))}
      </div>
    </Section>
  );
}

export { ServicesList };
