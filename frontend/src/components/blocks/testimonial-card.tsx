import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

const RATING_STRIPS = [
  "testimonials/rating-1.svg",
  "testimonials/rating-2.svg",
  "testimonials/rating-3.svg",
  "testimonials/rating-4.svg",
] as const;

const CARD_CORNER: Record<number, string> = {
  0: "rounded-t-md md:rounded-tr-none md:rounded-bl-none md:rounded-br-none",
  1: "rounded-md md:rounded-tl-none md:rounded-bl-none md:rounded-br-none",
  2: "rounded-md md:rounded-tl-none md:rounded-tr-none",
  3: "rounded-md md:rounded-tl-none md:rounded-tr-none md:rounded-bl-none",
};

type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
  index: number;
  sourceUrl?: string;
  className?: string;
};

function TestimonialCard({
  quote,
  name,
  role,
  avatar,
  index,
  sourceUrl,
  className,
}: TestimonialCardProps) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col border border-border p-6 md:p-10",
        CARD_CORNER[index % 4],
        index === 0 && "bg-surface shadow-[0_32px_64px_rgba(15,31,69,0.04)]",
        className,
      )}
    >
      {sourceUrl ? (
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#e62117]">
          <Play className="size-5 fill-current" />
          تعليق من YouTube
        </div>
      ) : (
        <img
          src={`/assets/${RATING_STRIPS[index % RATING_STRIPS.length]}`}
          alt="تقييم 5 من 5"
          className="h-6 w-38 object-contain object-right"
        />
      )}
      <blockquote className="mt-7 flex-1 whitespace-pre-wrap text-base leading-8 text-muted">
        {quote}
      </blockquote>
      <div className="mt-8 flex items-center gap-4">
        {avatar ? (
          <img
            src={avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="size-14 shrink-0 rounded-full object-cover md:size-16"
          />
        ) : (
          <span
            aria-hidden
            className="flex size-14 shrink-0 items-center justify-center rounded-full bg-navy-surface font-display text-2xl font-extrabold text-white md:size-16"
          >
            {name.charAt(0)}
          </span>
        )}
        <div className="min-w-0">
          <figcaption className="break-words font-heading text-lg font-bold leading-7 md:text-xl">
            {name}
          </figcaption>
          <p className="mt-0.5 text-sm leading-6 text-foreground">{role}</p>
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#c5221f] underline-offset-4 hover:underline"
            >
              عرض التعليق الأصلي
              <Play className="size-4 fill-current" />
            </a>
          ) : null}
        </div>
      </div>
    </figure>
  );
}

export { TestimonialCard, type TestimonialCardProps };
