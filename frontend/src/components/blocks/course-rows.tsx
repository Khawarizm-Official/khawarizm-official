import { ArrowUpLeft } from "lucide-react";
import { Art, Hint, type ArtName } from "@/components/art";
import { FadeIn } from "@/components/motion";
import { buttonVariants } from "@/components/ui";
import { COURSES } from "@/constants/home";
import { useYoutubePlaylistCount } from "@/hooks/use-youtube-playlist-count";
import { cn } from "@/lib/utils";
import type { CourseFact } from "@/types";

const FACTS: Record<CourseFact, { art: ArtName; label: string; hint: string }> = {
  free: { art: "gift", label: "مجاني", hint: "الكورس مجاني بالكامل" },
  arabic: { art: "arabic", label: "بالعربي", hint: "الشرح كله باللغة العربية" },
  youtube: { art: "play", label: "", hint: "الدروس على قناة خوارزم في يوتيوب" },
};

/** Every course as a numbered row. The video count comes live from YouTube. Shared by Home and /courses. */
function CourseRows({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  const { count, error } = useYoutubePlaylistCount();
  const countLabel = count !== null ? `${count} فيديو منشور` : error ? "الدروس بتتنشر تدريجيًا" : "جارٍ تحديث العدد";

  return (
    <ol className="border-t border-border-strong">
      {COURSES.map((course) => (
        <li key={course.title} className="grid gap-8 border-b border-border-strong py-10 md:grid-cols-12 md:gap-10 md:py-14">
          <FadeIn className="md:col-span-5" y={16}>
            <Art name="learn" size={84} />
            {course.facts && (
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {course.facts.map((fact) => (
                  <li key={fact}>
                    <Hint text={FACTS[fact].hint} focusable>
                      <span className="inline-flex items-center gap-2 rounded-pill border border-border-strong bg-surface py-1 ps-1.5 pe-4 font-heading text-sm font-semibold text-foreground">
                        <Art name={FACTS[fact].art} size={30} />
                        {fact === "youtube" ? countLabel : FACTS[fact].label}
                      </span>
                    </Hint>
                  </li>
                ))}
              </ul>
            )}
            <Heading className="mt-5 font-heading text-3xl leading-snug font-bold text-balance text-foreground md:text-4xl">{course.title}</Heading>
            <p className="mt-4 text-base text-muted">{course.level}</p>
          </FadeIn>
          <FadeIn className="md:col-span-7" y={16} delay={0.08}>
            <p className="text-lg leading-9 text-foreground">{course.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {course.hubUrl && (
                <a href={course.hubUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>
                  صفحة الكورس في خوارزم هاب
                  <ArrowUpLeft aria-hidden className="size-5" />
                </a>
              )}
              {course.youtubeUrl && (
                <a href={course.youtubeUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full sm:w-auto")}>
                  شاهد على يوتيوب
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
  );
}

export { CourseRows };
