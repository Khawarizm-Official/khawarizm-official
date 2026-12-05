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

/** Brand-led course feature card with an embedded YouTube playlist preview. */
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
        "relative grid w-full overflow-hidden rounded-[1.75rem] border border-brand/25 bg-[#14213D] shadow-[0_24px_70px_rgba(15,31,69,0.16)] md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]",
        className,
      )}
    >
      <div className="relative min-h-64 overflow-hidden bg-[#0B1730] md:min-h-[390px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(214,178,94,0.16),transparent_38%)]" />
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
          <div className="relative flex h-full min-h-64 items-center justify-center text-brand">
            <Play className="size-12" />
          </div>
        )}
        <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-[#101D36]/95 px-3.5 py-2 text-xs font-bold text-brand shadow-lg backdrop-blur">
          <span className="size-1.5 rounded-full bg-brand" />
          معاينة قائمة التشغيل
        </span>
      </div>

      <div className="relative flex flex-col justify-center overflow-hidden p-6 sm:p-8 md:p-10 lg:p-12">
        <div className="pointer-events-none absolute -left-20 -top-20 size-56 rounded-full border border-brand/10" />
        <div className="pointer-events-none absolute -left-12 -top-12 size-40 rounded-full border border-brand/10" />

        <div className="relative">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl border border-brand/35 bg-brand/10 font-display text-lg font-extrabold text-brand">
              K
            </span>
            <div>
              <p className="font-heading text-xs font-extrabold tracking-[0.18em] text-brand">
                KHAWARIZM
              </p>
              <p className="mt-0.5 text-[11px] font-medium tracking-wide text-white/45">
                LEARNING EXPERIENCE
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-brand px-3 py-1.5 font-extrabold text-[#14213D]" dir="ltr">
              {String(index).padStart(2, "0")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-white/75">
              <GraduationCap className="size-3.5 text-brand" />
              {level}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-white/75">
              <BookOpen className="size-3.5 text-brand" />
              {duration}
            </span>
          </div>

          <h3 className="mt-6 font-heading text-2xl font-extrabold leading-relaxed text-white md:text-3xl">
            {title}
          </h3>
          <div className="mt-3 h-1 w-16 rounded-full bg-brand" />
          <p className="mt-5 max-w-2xl text-sm leading-8 text-white/70 md:text-base">
            {body}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={youtubeUrl ?? href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand px-5 py-3 font-heading text-sm font-extrabold text-[#14213D] shadow-lg shadow-brand/10 transition hover:-translate-y-0.5 hover:bg-brand-hover"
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
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 px-5 py-3 font-heading text-sm font-semibold text-white/85 transition hover:border-brand hover:text-brand"
              >
                <Users className="size-4" />
                جروب المتابعة
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export { CourseCard, type CourseCardProps };
