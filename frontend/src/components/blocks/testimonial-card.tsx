import { useState } from "react";
import { Art } from "@/components/art";
import type { Testimonial } from "@/types";

const MAX_QUOTE = 260;

/** One opinion: who wrote it (avatar, name) and what they wrote. */
function TestimonialCard({ item }: { item: Testimonial }) {
  const [imageFailed, setImageFailed] = useState(false);
  const quote = item.quote.length > MAX_QUOTE ? `${item.quote.slice(0, MAX_QUOTE).trimEnd()}…` : item.quote;
  const initial = Array.from(item.name.trim())[0] ?? "؟";

  return (
    <figure className="flex h-full flex-col rounded-lg border border-border-strong bg-surface p-6 shadow-elevation-1 transition-[box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:shadow-elevation-2 motion-reduce:transition-none">
      <Art name="quote" size={40} className="mb-4" />
      {item.name && (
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
          </span>
        </figcaption>
      )}

      <blockquote className="mt-5 text-lg leading-9 text-foreground" dir="auto">
        {quote}
      </blockquote>

    </figure>
  );
}

export { TestimonialCard };
