import { CourseRows, CtaBand, PageHero, Section } from "@/components/blocks";
import { WHATSAPP_LINKS } from "@/constants/contact";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";

/** Courses: every course in full, then where to follow new ones. */
function CoursesPage() {
  return (
    <>
      <SEO
        title="الكورسات"
        description="كورسات برمجة بالعربي من خوارزم: دروس مجانية على يوتيوب ومجتمع يسندك وإنت بتتعلّم."
        canonical={ROUTES.courses}
        keywords={["كورسات برمجة", "تعلم Go", "Golang بالعربي", "تعلم البرمجة بالعربي"]}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "الكورسات" },
        ]}
      />

      <PageHero
        art={["learn", "play", "arabic"]}
        eyebrow="الكورسات"
        title="بنعلّم البرمجة بالعربي"
        lead="دروس مجانية على يوتيوب، خطوة بخطوة، ومعاها مجتمع بيسندك وإنت بتتعلّم."
      />

      <Section tone="background" containerClassName="py-16 md:py-24">
        <CourseRows heading="h2" />
        <p className="mt-10 max-w-2xl text-lg leading-8 text-foreground">
          كورسات جديدة بتتجهّز، وبنعلن عنها أول بأول في قناة خوارزم على واتساب.
        </p>
      </Section>

      <Section tone="background" containerClassName="pb-16 md:pb-24">
        <CtaBand
          title="محتاج تبدأ منين؟"
          description="احكيلنا مستواك وهدفك، ونرشّحلك البداية المناسبة."
          cta={{ href: ROUTES.contact, label: "كلمنا" }}
          secondary={{ href: WHATSAPP_LINKS[0].href, label: "تابع القناة على واتساب", external: true }}
        />
      </Section>
    </>
  );
}

export { CoursesPage };
export default CoursesPage;
