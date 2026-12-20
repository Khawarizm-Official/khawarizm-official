import { CtaBand, Section } from "@/components/blocks";
import { WHATSAPP_LINKS } from "@/constants/contact";
import { ROUTES } from "@/router/routes";

/** Closing call to action: the single goal of the site is to start a project. */
function Cta() {
  const whatsapp = WHATSAPP_LINKS[2];
  return (
    <Section id="contact" tone="background" containerClassName="py-20 md:py-28">
      <CtaBand
        title="عندك فكرة؟ خلّينا نبنيها"
        description="احكيلنا عن مشروعك، وهنرجعلك بخطوة واضحة تبدأ بيها."
        cta={{ href: ROUTES.contact, label: "ابدأ مشروعك" }}
        secondary={{ href: whatsapp.href, label: "أو كلّمنا مباشرة على واتساب", external: true }}
      />
    </Section>
  );
}

export { Cta };
