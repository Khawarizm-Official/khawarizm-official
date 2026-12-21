import { ArrowUpLeft } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { buttonVariants } from "@/components/ui";
import { COURSES } from "@/constants/home";
import { useYoutubePlaylistCount } from "@/hooks/use-youtube-playlist-count";
import { cn } from "@/lib/utils";

/** Every course as a numbered row. The video count comes live from YouTube. Shared by Home and /courses. */
function CourseRows({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  const { count, error } = useYoutubePlaylistCount();
  const countLabel = count !== null ? `${count} فيديو منشور` : error ? "الدروس بتتنشر تدريجيًا" : "جارٍ تحديث العدد";

  return (
    <ol className="border-t border-border-strong">
      {COURSES.map((course, index) => (
        <li key={course.title} className="grid gap-8 border-b border-border-strong py-10 md:grid-cols-12 md:gap-10 md:py-14">
          <FadeIn className="md:col-span-5" y={16}>
            <p className="flex items-center gap-3 font-mono text-sm font-medium text-brand-ink" dir="ltr">
              {String(index + 1).padStart(2, "0")}
              <span aria-hidden className="h-px w-8 bg-current opacity-60" />
              <span className="font-sans text-sm">{countLabel}</span>
            </p>
            <Heading className="mt-5 font-heading text-3xl leading-snug font-bold text-balance text-foreground md:text-4xl">{course.title}</Heading>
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
  );
}

export { CourseRows };
