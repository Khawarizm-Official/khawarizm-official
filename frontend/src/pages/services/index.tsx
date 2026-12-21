import { PageHero } from "@/components/blocks";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { ServicesCta } from "./sections/cta";
import { ServicesList } from "./sections/services-list";
import { ServiceSteps } from "./sections/steps";

/** Services: the studio's offering in detail, then how we work. */
function ServicesPage() {
  return (
    <>
      <SEO
        title="خدماتنا"
        description="استوديو خوارزم بيقدّم مواقع إلكترونية وتطبيقات وAI Integrations وAI Automations، من فهم الفكرة لحد الإطلاق."
        canonical={ROUTES.services}
        keywords={["تصميم مواقع", "تطوير تطبيقات", "AI Integrations", "AI Automations", "استوديو برمجة"]}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "خدماتنا" },
        ]}
      />
      <PageHero
        art={["automation", "ai-chat", "code"]}
        eyebrow="الخدمات"
        title="بنبني اللي مشروعك محتاجه"
        lead="مواقع وتطبيقات وحلول ذكاء اصطناعي وأتمتة، بخطوات واضحة من الفكرة للإطلاق."
      />
      <ServicesList />
      <ServiceSteps />
      <ServicesCta />
    </>
  );
}

export { ServicesPage };
export default ServicesPage;
