import { CtaBand, Section } from "@/components/blocks";
import { WHATSAPP_LINKS } from "@/constants/contact";
import { ROUTES } from "@/router/routes";

/** Closing invitation to start a project. */
function ServicesCta() {
  return (
    <Section tone="background" containerClassName="py-16 md:py-24">
      <CtaBand
        title="عندك فكرة نبدأ منها؟"
        description="احكيلنا عن مشروعك، وهنرد عليك بالخطوة الأنسب."
        cta={{ href: ROUTES.contact, label: "ابدأ مشروعك" }}
        secondary={{ href: WHATSAPP_LINKS[2].href, label: "كلمنا على واتساب", external: true }}
      />
    </Section>
  );
}

export { ServicesCta };
