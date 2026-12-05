import { ArrowUpLeft, BookOpen, GraduationCap, Play, Users } from "lucide-react";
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

/** A calm, editorial course card built from Khawarizm's cream, navy and gold foundations. */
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
        "grid w-full overflow-hidden rounded-large border border-border bg-surface shadow-elevation-1 md:grid-cols-2",
        className,
      )}
    >
      <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex size-10 items-center justify-center rounded-control bg-brand text-sm font-extrabold text-brand-foreground" dir="ltr">
            {String(index).padStart(2, "0")}
          </span>
          <span className="inline-flex items-center gap-2 rounded-pill border border-brand/40 bg-brand/10 px-3 py-2 text-xs font-bold text-brand-ink">
            <span className="size-1.5 rounded-full bg-brand-ink" />
            متاح للمشاهدة
          </span>
        </div>

        <p className="mt-7 text-sm font-bold text-brand-ink">دورات خوارزم</p>
        <h3 className="mt-2 font-heading text-2xl font-bold leading-[1.45] text-foreground sm:text-3xl sm:leading-[1.4]">
          {title}
        </h3>
        <p className="mt-4 text-base leading-8 text-muted">
          {body}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-control bg-sand px-3 py-2.5 text-xs font-semibold text-foreground">
            <GraduationCap className="size-4 text-brand-ink" />
            {level}
          </span>
          <span className="inline-flex items-center gap-2 rounded-control bg-sand px-3 py-2.5 text-xs font-semibold text-foreground">
            <BookOpen className="size-4 text-brand-ink" />
            {duration}
          </span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={youtubeUrl ?? href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-control bg-brand px-5 py-3 font-heading text-sm font-bold text-brand-foreground transition hover:bg-brand-hover"
          >
            <Play className="size-4 fill-current" />
            شاهد الكورس
            <ArrowUpLeft className="size-4" />
          </a>
          {communityUrl ? (
            <a
              href={communityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-control border border-border-strong bg-surface px-5 py-3 font-heading text-sm font-semibold text-foreground transition hover:border-brand hover:text-brand-ink"
            >
              <Users className="size-4" />
              جروب المتابعة
            </a>
          ) : null}
        </div>
      </div>

      <div className="flex items-center bg-sand p-4 sm:p-6 md:p-8">
        <div className="w-full overflow-hidden rounded-thumbnail border border-border bg-navy shadow-elevation-1">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
            <span className="text-xs font-bold text-white">معاينة الكورس</span>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-navy-muted">
              <span className="size-1.5 rounded-full bg-brand" />
              قائمة التشغيل
            </span>
          </div>
          <div className="relative aspect-video w-full bg-navy">
            {playlistId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}`}
                title={`معاينة قائمة تشغيل: ${title}`}
                className="absolute inset-0 size-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <div className="flex size-full items-center justify-center text-brand">
                <Play className="size-12" />
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export { CourseCard, type CourseCardProps };
