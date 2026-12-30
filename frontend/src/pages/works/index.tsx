import { PageHero } from "@/components/blocks";
import { ContactSection } from "@/components/contact";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { WorksGallery } from "./sections/gallery";

/** Works: page title → filterable gallery → contact. Code in `./sections`; project content in `@/constants/home`. */
function WorksPage() {
  return (
    <>
      <SEO
        title="أعمالنا"
        description="أعمال استوديو خوارزم: مواقع وأنظمة بتجربة وهوية خاصة بكل مشروع."
        canonical={ROUTES.works}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "أعمالنا" },
        ]}
      />
      <PageHero eyebrow="الأعمال" title="مشاريع بنيناها فعلًا" lead="مواقع وأنظمة بتجربة وهوية خاصة بكل مشروع، افتح أي مشروع وشوف التفاصيل." />
      <WorksGallery />
      <ContactSection title="مشروعك الجاي ممكن يبقى هنا" description="احكيلنا الفكرة، وهنرد عليك بالخطوة الأنسب." />
    </>
  );
}

export { WorksPage };
export default WorksPage;
