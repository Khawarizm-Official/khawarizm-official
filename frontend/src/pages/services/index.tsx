import { PageHero } from "@/components/blocks";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { ServicesCta } from "./sections/cta";
import { ServicesList } from "./sections/services-list";
import { ServiceSteps } from "./sections/steps";

/** Services: learning and digital product services, with a clear path from brief to delivery. */
function ServicesPage() {
  return (
    <>
      <SEO
        title="خدماتنا"
        description="تعلّم البرمجة بالعربية، أو نفّذ موقعك وتطبيقك مع خوارزم — من فهم الفكرة إلى تجربة جاهزة للاستخدام."
        canonical={ROUTES.services}
        keywords={["تعليم البرمجة", "تصميم مواقع", "تطوير تطبيقات", "حلول رقمية"]}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "خدماتنا" },
        ]}
      />
      <PageHero
        title="خدمات خوارزم"
        lead="نتعلّم التقنية ونحوّل الأفكار إلى منتجات رقمية واضحة وسهلة الاستخدام."
      />
      <ServicesList />
      <ServiceSteps />
      <ServicesCta />
    </>
  );
}

export { ServicesPage };
export default ServicesPage;
