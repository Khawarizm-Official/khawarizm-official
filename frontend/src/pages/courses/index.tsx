import { ArrowUpLeft, BookOpen, GraduationCap } from "lucide-react";
import { CourseCard, PageHero, Section } from "@/components/blocks";
import { COURSES } from "@/constants/home";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { Testimonials } from "../home/sections/testimonials";

function CoursesPage() {
  return (
    <>
      <SEO
        title="دوراتنا"
        description="تعلّم البرمجة مع خوارزم من خلال دورات تقنية باللغة العربية ومحتوى عملي يُنشر تدريجيًا."
        canonical={ROUTES.courses}
        keywords={["دورات برمجة", "تعلم Go", "Golang بالعربي"]}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "دوراتنا" },
        ]}
      />

      <PageHero
        title="دوراتنا"
        lead="ابدأ من الأساسيات، تابع الدروس على راحتك، وطبّق كل فكرة خطوة بخطوة."
      />

      <Section tone="background" containerClassName="py-9 md:py-12">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold text-brand-ink">تعلّم على راحتك</p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl">
              ابدأ بالكورس المتاح
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
              المحتوى بيتضاف تدريجيًا؛ وهنعلن عن أي دورة جديدة أول ما تكون جاهزة للمشاهدة.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/35 bg-brand/10 px-3 py-2 text-xs font-semibold text-brand-ink">
            <BookOpen className="size-4" />
            {COURSES.length} {COURSES.length === 1 ? "دورة متاحة" : "دورات متاحة"}
          </span>
        </div>

        <div className="space-y-5">
          {COURSES.map((course, index) => (
            <CourseCard
              key={course.title}
              className="mx-auto max-w-5xl shadow-lg shadow-navy/10"
              index={index + 1}
              level={course.level}
              duration={course.duration}
              title={course.title}
              body={course.description}
              href={course.youtubeUrl ?? "/"}
              youtubeUrl={course.youtubeUrl}
              communityUrl={course.communityUrl}
            />
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-xs text-muted">
          <GraduationCap className="size-4 text-brand-ink" />
          <span>الدروس متاحة أونلاين، وتقدر تتابعها في الوقت المناسب ليك.</span>
        </div>
      </Section>

      <Testimonials />

      <Section tone="navy" containerClassName="py-8 md:py-10">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-right">
          <div>
            <p className="text-xs font-semibold text-brand">لسه عندك سؤال؟</p>
            <h2 className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl">
              محتاج مساعدة تختار تبدأ منين؟
            </h2>
          </div>
          <a
            href={ROUTES.contact}
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-navy transition hover:bg-brand-hover"
          >
            تواصل معانا
            <ArrowUpLeft className="size-4" />
          </a>
        </div>
      </Section>
    </>
  );
}

export { CoursesPage };
export default CoursesPage;
