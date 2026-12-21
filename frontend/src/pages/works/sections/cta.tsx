import { CtaBand, Section } from "@/components/blocks";
import { WHATSAPP_LINKS } from "@/constants/contact";
import { ROUTES } from "@/router/routes";

/** Gold CTA closing the works page. */
function WorksCta() {
  return (
    <Section tone="background" containerClassName="py-16 md:py-24">
      <CtaBand
        title="مشروعك الجاي ممكن يبقى هنا"
        description="احكيلنا الفكرة، وهنرد عليك بالخطوة الأنسب."
        cta={{ href: ROUTES.contact, label: "ابدأ مشروعك" }}
        secondary={{ href: WHATSAPP_LINKS[2].href, label: "كلمنا على واتساب", external: true }}
      />
    </Section>
  );
}

export { WorksCta };
