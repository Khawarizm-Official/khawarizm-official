import { CourseCard, PageHero } from "@/components/blocks";
import { COURSES } from "@/constants/home";
import { Section } from "@/components/blocks";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";

function CoursesPage() {
  return (
    <>
      <SEO
        title="دوراتنا"
        description="تعرّف على الدورات التعليمية المتاحة حاليًا من أكاديمية خوارزم."
        canonical={ROUTES.courses}
        keywords={["دورات برمجة", "تعلم Go", "Golang بالعربي"]}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "دوراتنا" },
        ]}
      />
      <PageHero
        title="دوراتنا"
        lead="نتعلم ونشارك المعرفة خطوة بخطوة. دي الدورة المتاحة حاليًا، ومع إطلاق دورات جديدة هتلاقوها هنا."
      />
      <Section
        tone="navy"
        className="scroll-mt-24"
        containerClassName="pt-8 pb-20 md:pt-12 md:pb-28"
      >
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm font-semibold text-brand">
            متاح حاليًا
          </span>
          <h2 className="mt-5 font-heading text-2xl font-bold text-white md:text-3xl">
            ابدأ بلغة Go
          </h2>
          <p className="mt-3 text-base leading-8 text-white/65">
            بنركز حاليًا على تقديم كورس Go واحد، وهنضيف أي دورة جديدة بعد ما تكون جاهزة ومتاحة فعلًا.
          </p>
        </div>
        <div className="mx-auto max-w-6xl">
          {COURSES.map((course, index) => (
            <CourseCard
              key={course.title}
              className="w-full"
              index={index + 1}
              level={course.level}
              duration="جاري نشر الدروس"
              title={course.title}
              body={course.description}
              href={course.youtubeUrl ?? "/"}
              youtubeUrl={course.youtubeUrl}
              communityUrl={course.communityUrl}
            />
          ))}
        </div>
      </Section>
    </>
  );
}

export { CoursesPage };
export default CoursesPage;
