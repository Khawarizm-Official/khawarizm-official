import { ContactSection } from "@/components/contact";
import { PageHero } from "@/components/blocks";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { ServicesList } from "./sections/services-list";
import { ServiceSteps } from "./sections/steps";

/** Services: the studio's offering in detail, then how we work. */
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
        art={["automation", "ai-chat", "code"]}
        eyebrow="الخدمات"
        title="بنبني اللي مشروعك محتاجه"
        lead="مواقع وأنظمة وحلول ذكاء اصطناعي وأتمتة، بخطوات واضحة من الفكرة للإطلاق."
      />
      <ServicesList />
      <ServiceSteps />
      <ContactSection title="عندك فكرة نبدأ منها؟" description="احكيلنا عن مشروعك، وهنرد عليك بالخطوة الأنسب." />
    </>
  );
}

export { ServicesPage };
export default ServicesPage;
