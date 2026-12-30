import { ContactSection } from "@/components/contact";
import { PageHero } from "@/components/blocks";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";

function ContactPage() {
  return (
    <>
      <SEO
        title="ابدأ مشروعك"
        description="احكيلنا عن مشروعك (موقع، نظام، دمج أو أتمتة بالذكاء الاصطناعي) وفريق خوارزم هيرد عليك بالخطوة الأنسب."
        canonical={ROUTES.contact}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "ابدأ مشروعك" },
        ]}
      />

      <PageHero art={["chat", "mail", "phone"]} eyebrow="تواصل" title="ابدأ مشروعك" lead="احكيلنا عن فكرتك أو احتياجك، وهنرد عليك بالخطوة الأنسب." />

      <ContactSection />
    </>
  );
}

export { ContactPage };
export default ContactPage;
