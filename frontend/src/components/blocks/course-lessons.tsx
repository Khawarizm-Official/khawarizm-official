import { ArrowUpLeft } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { GO_LESSONS, watchUrl } from "@/constants/courses";

/** The lessons published so far, numbered like the videos, each opening on YouTube. */
function CourseLessons() {
  return (
    <FadeIn y={16}>
      <ol className="grid gap-x-10 border-t border-border-strong md:grid-cols-2">
        {GO_LESSONS.map((lesson) => (
          <li key={lesson.videoId} className="border-b border-border-strong">
            <a
              href={watchUrl(lesson.videoId)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 py-5 transition-colors hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-blue"
            >
              <span dir="ltr" className="w-9 shrink-0 font-mono text-base font-semibold text-brand-ink">
                {lesson.number}
              </span>
              <span className="min-w-0 flex-1 font-heading text-lg font-semibold text-foreground group-hover:text-link" dir="auto">
                {lesson.title}
              </span>
              <span className="flex shrink-0 items-center gap-1.5 text-sm text-muted group-hover:text-link">
                شاهد
                <ArrowUpLeft aria-hidden className="size-4" />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </FadeIn>
  );
}

export { CourseLessons };
