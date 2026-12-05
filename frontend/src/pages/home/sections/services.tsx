import { Section, SectionAction, IconCard, StaggerGrid, StaggerItem } from "@/components/blocks";
import { SectionHeading } from "@/components/ui";
import { SERVICES } from "@/constants/home";
import { ROUTES } from "@/router/routes";

/** Homepage services preview with aligned cards and direct links to each service detail. */
function Services() {
  return (
    <Section
      id="services"
      tone="background"
      containerClassName="pt-16 pb-16 md:pt-24 md:pb-24"
    >
      <SectionHeading
        size="md"
        align="center"
        eyebrow="ما نقدمه"
        title="كل ما تحتاجه لرحلتك التقنية"
      />

      <StaggerGrid className="mt-10 gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
        {SERVICES.map(({ icon, title, description }, i) => (
          <StaggerItem key={title} className="h-full">
            <IconCard
              icon={icon}
              title={title}
              body={description}
              href={`${ROUTES.services}#service-${i + 1}`}
              linkLabel="اكتشف تفاصيل الخدمة"
              featured={i === 1}
              className="h-full"
            />
          </StaggerItem>
        ))}
      </StaggerGrid>

      <SectionAction
        href={ROUTES.services}
        variant="surface"
        rowClassName="mt-10 md:mt-12"
      >
        استكشف كل الخدمات
      </SectionAction>
    </Section>
  );
}

export { Services };
