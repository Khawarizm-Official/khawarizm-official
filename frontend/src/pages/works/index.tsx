import { ContactSection } from "@/components/contact";
import { PageHero } from "@/components/blocks";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { WorksGallery } from "./sections/gallery";
import { WorksWorkshop } from "./sections/workshop";

/** Works: filterable gallery → CTA. Code in `./sections`; project content in `@/constants/home`. */
function WorksPage() {
  return (
    <>
      <SEO
        title="أعمالنا"
        description="أعمال استوديو خوارزم: مواقع وتطبيقات بتجربة وهوية خاصة بكل مشروع."
        canonical={ROUTES.works}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "أعمالنا" },
        ]}
      />
      <PageHero art={["layers", "web", "app"]} eyebrow="الأعمال" title="مشاريع بنيناها فعلًا" lead="مواقع وتطبيقات بتجربة وهوية خاصة بكل مشروع، افتح أي مشروع وشوف التفاصيل." />
      <WorksWorkshop />
      <WorksGallery />
      <ContactSection title="مشروعك الجاي ممكن يبقى هنا" description="احكيلنا الفكرة، وهنرد عليك بالخطوة الأنسب." />
    </>
  );
}

export { WorksPage };
export default WorksPage;
