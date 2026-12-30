import { ContactSection } from "@/components/contact";
import { PageHero } from "@/components/blocks";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { ServicesList } from "./sections/services-list";

/** Services: each service in detail, with its own stages. */
function ServicesPage() {
  return (
    <>
      <SEO
        title="خدماتنا"
        description="استوديو خوارزم بيقدّم مواقع إلكترونية وأنظمة وAI Integrations وAI Automations، من فهم الفكرة لحد الإطلاق."
        canonical={ROUTES.services}
        keywords={["تصميم مواقع", "تطوير أنظمة ولوحات تحكم", "AI Integrations", "AI Automations", "استوديو برمجة"]}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "خدماتنا" },
        ]}
      />
      <PageHero
        eyebrow="الخدمات"
        title="بنبني اللي مشروعك محتاجه"
        lead="مواقع وأنظمة وحلول ذكاء اصطناعي وأتمتة، بخطوات واضحة من الفكرة للإطلاق."
      />
      <ServicesList />
      <ContactSection title="عندك فكرة نبدأ منها؟" description="احكيلنا عن مشروعك، وهنرد عليك بالخطوة الأنسب." />
    </>
  );
}

export { ServicesPage };
export default ServicesPage;
