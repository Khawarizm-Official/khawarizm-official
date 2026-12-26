import { useState } from "react";
import { Art } from "@/components/art";
import type { Testimonial } from "@/types";

const MAX_QUOTE = 260;

/** One opinion: who (avatar, name, info), what they wrote, and — always — where it came from. */
function TestimonialCard({ item }: { item: Testimonial }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [proofOpen, setProofOpen] = useState(false);
  const quote = item.quote.length > MAX_QUOTE ? `${item.quote.slice(0, MAX_QUOTE).trimEnd()}…` : item.quote;
  const initial = Array.from(item.name.trim())[0] ?? "؟";

  return (
    <figure className="flex h-full flex-col rounded-lg border border-border-strong bg-surface p-6 shadow-elevation-1 transition-[box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:shadow-elevation-2 motion-reduce:transition-none">
      <Art name="quote" size={40} className="mb-4" />
      <figcaption className="flex items-center gap-3">
        {item.avatar && !imageFailed ? (
          <img
            src={item.avatar}
            alt=""
            width={44}
            height={44}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="size-11 shrink-0 rounded-full border border-border object-cover"
          />
        ) : (
          <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-navy font-heading text-lg font-bold text-brand">
            {initial}
          </span>
        )}
        <span className="min-w-0">
          <span className="block truncate font-heading text-base font-bold text-foreground" dir="auto">
            {item.name}
          </span>
          {item.role && <span className="block text-sm leading-6 text-muted">{item.role}</span>}
        </span>
      </figcaption>

      <blockquote className="mt-5 mb-5 text-lg leading-9 text-foreground" dir="auto">
        {quote}
      </blockquote>

      <div className="mt-auto border-t border-border pt-4 text-sm">
        {item.source.kind === "youtube" ? (
          <p className="flex flex-wrap items-center justify-between gap-2 text-muted">
            <span className="flex items-center gap-2.5">
              <Art name="play" size={30} />
              الأصل: تعليق على يوتيوب
            </span>
            <a href={item.source.url} target="_blank" rel="noopener noreferrer" className="font-heading font-semibold text-link underline underline-offset-4 hover:text-link-hover">
              شوف التعليق
            </a>
          </p>
        ) : (
          <>
            <p className="flex flex-wrap items-center justify-between gap-2 text-muted">
              <span className="flex items-center gap-2.5">
                <Art name="form" size={30} />
                الأصل: {item.source.label}
              </span>
              <button
                type="button"
                aria-expanded={proofOpen}
                onClick={() => setProofOpen((open) => !open)}
                className="cursor-pointer font-heading font-semibold text-link underline underline-offset-4 hover:text-link-hover"
              >
                {proofOpen ? "إخفاء الصورة" : "شوف الصورة الأصلية"}
              </button>
            </p>
            {proofOpen && (
              <img
                src={item.source.image}
                alt={`لقطة الشاشة الأصلية لرأي ${item.name}`}
                loading="lazy"
                className="mt-3 w-full rounded-md border border-border"
              />
            )}
          </>
        )}
      </div>
    </figure>
  );
}

export { TestimonialCard };
