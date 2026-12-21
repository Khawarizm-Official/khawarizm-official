import { CtaBand, Section } from "@/components/blocks";
import { WHATSAPP_LINKS } from "@/constants/contact";
import { ROUTES } from "@/router/routes";

export function AboutCta() {
  return (
    <Section tone="background" containerClassName="py-16 md:py-24">
      <CtaBand
        title="عندك فكرة؟ خلّينا نبنيها"
        description="احكيلنا عن مشروعك، وهنرد عليك بالخطوة الأنسب."
        cta={{ href: ROUTES.contact, label: "ابدأ مشروعك" }}
        secondary={{ href: WHATSAPP_LINKS[2].href, label: "كلمنا على واتساب", external: true }}
      />
    </Section>
  );
}
