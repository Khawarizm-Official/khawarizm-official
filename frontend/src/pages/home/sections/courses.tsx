import { ArrowUpLeft } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { Section } from "@/components/blocks";
import { buttonVariants, SectionHeading } from "@/components/ui";
import { COURSES } from "@/constants/home";
import { WHATSAPP_LINKS } from "@/constants/contact";
import { useYoutubePlaylistCount } from "@/hooks/use-youtube-playlist-count";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";
import { RouteLink } from "@/components/ui";

/** 03 — Courses: every course, in full. The count comes live from YouTube. */
function Courses() {
  const { count, error } = useYoutubePlaylistCount();
  const countLabel = count !== null ? `${count} فيديو منشور` : error ? "الدروس بتتنشر تدريجيًا" : "جارٍ تحديث العدد";
  const channel = WHATSAPP_LINKS[0];

  return (
    <Section id="courses" tone="background" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <SectionHeading
          className="md:col-span-7"
          index="03"
          eyebrow="الكورسات"
          title="بنعلّم البرمجة بالعربي، خطوة بخطوة"
        />
        <p className="text-lg leading-9 text-muted md:col-span-5">
          كورسات مجانية على يوتيوب، ومعاها مجتمع بيسندك وإنت بتتعلّم.
        </p>
      </div>

      <ol className="mt-12 border-t border-border-strong md:mt-16">
        {COURSES.map((course, index) => (
          <li key={course.title} className="grid gap-8 border-b border-border-strong py-10 md:grid-cols-12 md:gap-10 md:py-14">
            <FadeIn className="md:col-span-5" y={16}>
              <p className="flex items-center gap-3 font-mono text-sm font-medium text-brand-ink" dir="ltr">
                {String(index + 1).padStart(2, "0")}
                <span aria-hidden className="h-px w-8 bg-current opacity-60" />
                <span className="font-sans text-sm">{countLabel}</span>
              </p>
              <h3 className="mt-5 font-heading text-3xl leading-snug font-bold text-balance text-foreground md:text-4xl">
                {course.title}
              </h3>
              <p className="mt-4 text-base text-muted">{course.level}</p>
            </FadeIn>
            <FadeIn className="md:col-span-7" y={16} delay={0.08}>
              <p className="text-lg leading-9 text-foreground">{course.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {course.youtubeUrl && (
                  <a href={course.youtubeUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>
                    شاهد على يوتيوب
                    <ArrowUpLeft aria-hidden className="size-5" />
                  </a>
                )}
                {course.communityUrl && (
                  <a href={course.communityUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full sm:w-auto")}>
                    جروب المتابعة
                  </a>
                )}
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-lg leading-8 text-foreground">كورسات جديدة بتتجهّز، وبنعلن عنها أول بأول في قناة خوارزم.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={channel.href} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "secondary" }), "w-full sm:w-auto")}>
            تابع القناة على واتساب
          </a>
          <RouteLink href={ROUTES.courses} className={cn(buttonVariants({ variant: "ghost" }), "w-full sm:w-auto")}>
            صفحة الكورسات
          </RouteLink>
        </div>
      </div>
    </Section>
  );
}

export { Courses };
