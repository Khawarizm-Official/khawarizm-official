import { buttonVariants } from "@/components/ui";
import { cn } from "@/lib/utils";
import { ContactSection } from "@/components/contact";
import { CourseLessons, CourseRows, PageHero, Section, TestimonialPager } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/ui";
import { COURSES } from "@/constants/home";
import { WHATSAPP_LINKS } from "@/constants/contact";
import { useYoutubeComments } from "@/hooks/use-youtube-comments";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";

/** Courses: the course in full, its published lessons, what learners wrote on YouTube, then where to follow new ones. */
function CoursesPage() {
  const comments = useYoutubeComments(12);
  const hubUrl = COURSES[0]?.hubUrl;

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
      </Section>

      <Section id="lessons" tone="sand" className="scroll-mt-24" containerClassName="py-16 md:py-24">
        <SectionHeading index="01" eyebrow="الدروس" title="الدروس المنشورة لحد دلوقتي" />
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
          بتتنشر تدريجيًا. القايمة الكاملة والمحدّثة دايمًا في صفحة الكورس على خوارزم هاب.
          {hubUrl && (
            <>
              {" "}
              <a href={hubUrl} target="_blank" rel="noopener noreferrer" className="font-heading font-semibold text-link underline underline-offset-4 hover:text-link-hover">
                افتح صفحة الكورس
              </a>
            </>
          )}
        </p>
        <div className="mt-10 md:mt-12">
          <CourseLessons />
        </div>
      </Section>

      {comments.length > 0 && (
        <Section id="comments" tone="background" className="scroll-mt-24" containerClassName="py-16 md:py-24">
          <SectionHeading index="02" eyebrow="من المتعلّمين" title="اللي كتبوه على يوتيوب" />
          <FadeIn y={16} className="mt-10 md:mt-12">
            <TestimonialPager items={comments} label="تعليقات المتعلّمين على يوتيوب" />
          </FadeIn>
        </Section>
      )}

      <Section tone="background" containerClassName="pb-16 md:pb-24">
        <p className="mb-6 max-w-2xl text-lg leading-8 text-foreground">
          كورسات جديدة بتتجهّز، وبنعلن عنها أول بأول في قناة خوارزم على واتساب.
        </p>
        <a href={WHATSAPP_LINKS[0].href} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "dark" }))}>
          تابع القناة على واتساب
        </a>
      </Section>

      <ContactSection title="محتاج تبدأ منين؟" description="احكيلنا مستواك وهدفك، ونرشّحلك البداية المناسبة." />
    </>
  );
}

export { CoursesPage };
export default CoursesPage;
