import { CtaBand, Section } from "@/components/blocks";
import { ROUTES } from "@/router/routes";

/** Closing invitation to discuss a learning or digital project. */
function ServicesCta() {
  return (
    <Section tone="background" containerClassName="py-20 md:py-24">
      <CtaBand
        title="عندك فكرة نبدأ منها؟"
        description="احكيلنا عن هدفك أو احتياجك، وخلّينا نحدّد معًا الخطوة المناسبة."
        cta={{ href: ROUTES.contact, label: "ابدأ التواصل" }}
        media={<img src="/assets/shared/cta-illustration.svg" alt="" className="mx-auto w-full max-w-110 object-contain" />}
        className="md:gap-16 md:py-20"
      />
    </Section>
  );
}

export { ServicesCta };
