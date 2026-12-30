import { ArrowUpLeft } from "lucide-react";
import { Art } from "@/components/art";
import { FadeIn } from "@/components/motion";
import { buttonVariants } from "@/components/ui";
import { COURSES } from "@/constants/home";
import { cn } from "@/lib/utils";

/** Every course as a numbered row. Used on /courses. */
function CourseRows({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ol className="border-t border-border-strong">
      {COURSES.map((course) => (
        <li key={course.title} className="grid gap-8 border-b border-border-strong py-10 md:grid-cols-12 md:gap-10 md:py-14">
          <FadeIn className="min-w-0 md:col-span-5" y={16}>
            <Art name="learn" size={84} />
            <Heading className="mt-5 font-heading text-3xl leading-snug font-bold text-balance text-foreground md:text-4xl">{course.title}</Heading>
            <p className="mt-4 text-base text-muted">{course.level}</p>
          </FadeIn>
          <FadeIn className="min-w-0 md:col-span-7" y={16} delay={0.08}>
            <p className="text-lg leading-9 text-foreground">{course.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {course.hubUrl && (
                <a href={course.hubUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "h-auto min-h-13 w-full py-2 text-center whitespace-normal sm:w-auto")}>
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
