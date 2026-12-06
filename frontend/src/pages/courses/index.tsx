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

      <Section tone="background" containerClassName="py-16 md:py-24">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-brand-ink">تعلّم على راحتك</p>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-[1.4] text-foreground md:text-4xl md:leading-[1.3]">
              ابدأ بالكورس المتاح
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              المحتوى بيتضاف تدريجيًا؛ وهنعلن عن أي دورة جديدة أول ما تكون جاهزة للمشاهدة.
            </p>
          </div>
          <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-pill border border-brand/35 bg-brand/10 px-4 py-2.5 text-sm font-semibold text-brand-ink">
            <BookOpen className="size-4" />
            {COURSES.length} {COURSES.length === 1 ? "دورة متاحة" : "دورات متاحة"}
          </span>
        </div>

        <div className="space-y-6">
          {COURSES.map((course, index) => (
            <CourseCard
              key={course.title}
              className="mx-auto max-w-5xl"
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

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm leading-6 text-muted">
          <GraduationCap className="size-5 shrink-0 text-brand-ink" />
          <span>الدروس متاحة أونلاين، وتقدر تتابعها في الوقت المناسب ليك.</span>
        </div>
      </Section>

      <Testimonials limit={8} />

      <Section tone="navy" containerClassName="py-12 md:py-16">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-right">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand">لسه عندك سؤال؟</p>
            <h2 className="mt-3 font-heading text-2xl font-bold leading-[1.4] text-white md:text-3xl md:leading-[1.3]">
              محتاج مساعدة تختار تبدأ منين؟
            </h2>
          </div>
          <a
            href={ROUTES.contact}
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-control bg-brand px-6 py-3 text-sm font-bold text-navy transition hover:bg-brand-hover"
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
