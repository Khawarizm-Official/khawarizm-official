import { ArrowUpLeft, Clock3, GraduationCap, Play, Users } from "lucide-react";
import { cn } from "@/lib/utils";

type CourseCardProps = {
  index: number;
  level: string;
  duration: string;
  title: string;
  body: string;
  href: string;
  youtubeUrl?: string;
  communityUrl?: string;
  className?: string;
};

/** Wide course feature card with an embedded YouTube playlist preview. */
function CourseCard({
  index,
  level,
  duration,
  title,
  body,
  href,
  youtubeUrl,
  communityUrl,
  className,
}: CourseCardProps) {
  const playlistId = youtubeUrl?.match(/[?&]list=([^&]+)/)?.[1];

  return (
    <article
      className={cn(
        "grid w-full overflow-hidden rounded-2xl border border-white/10 bg-navy-surface/70 shadow-2xl shadow-black/10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]",
        className,
      )}
    >
      <div className="relative min-h-60 bg-black md:min-h-[360px]">
        {playlistId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}`}
            title={`معاينة قائمة تشغيل: ${title}`}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full min-h-60 items-center justify-center text-white/70">
            <Play className="size-12" />
          </div>
        )}
        <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-navy/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          معاينة قائمة التشغيل
        </span>
      </div>

      <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/75">
          <span className="rounded-full bg-white/10 px-3 py-1.5" dir="ltr">
            {String(index).padStart(2, "0")}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
            <GraduationCap className="size-3.5" />
            {level}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
            <Clock3 className="size-3.5" />
            {duration}
          </span>
        </div>

        <h3 className="mt-6 font-heading text-2xl font-bold leading-relaxed text-white md:text-3xl">
          {title}
        </h3>
        <p className="mt-4 max-w-2xl text-base leading-8 text-white/70">
          {body}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={youtubeUrl ?? href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-5 py-3 font-heading text-sm font-bold text-brand-foreground transition hover:bg-brand-hover"
          >
            <Play className="size-4 fill-current" />
            شاهد الكورس على YouTube
            <ArrowUpLeft className="size-4" />
          </a>
          {communityUrl ? (
            <a
              href={communityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/20 px-5 py-3 font-heading text-sm font-semibold text-white transition hover:border-brand hover:text-brand"
            >
              <Users className="size-4" />
              جروب المتابعة
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export { CourseCard, type CourseCardProps };
