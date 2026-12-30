import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TestimonialCard } from "./testimonial-card";
import type { Testimonial } from "@/types";

const arrowClass =
  "grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-navy bg-surface text-foreground transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-blue disabled:cursor-default disabled:border-border-strong disabled:text-foreground/30 disabled:hover:bg-surface";

/**
 * Opinions on a sideways track: swipe, scroll or use the arrows. Any number of new ones
 * just makes the track longer, the page stays the same height.
 */
function TestimonialTrack({ items, label }: { items: Testimonial[]; label: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  // how far along (0..1) and how much of the track is on screen (0..1); RTL reports negative scrollLeft
  const [view, setView] = useState({ at: 0, size: 1 });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setView({ at: max > 1 ? Math.min(1, Math.abs(track.scrollLeft) / max) : 0, size: track.clientWidth / track.scrollWidth });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure, items.length]);

  if (items.length === 0) return null;

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: -direction * track.clientWidth * 0.9 });
  };
  const scrollable = view.size < 0.999;

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={trackRef}
        onScroll={measure}
        tabIndex={0}
        aria-label={label}
        className="-mx-1 flex snap-x snap-mandatory scroll-px-1 gap-5 overflow-x-auto px-1 pt-2 pb-4 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-action-blue [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li key={item.id} className="w-[86%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">
            <TestimonialCard item={item} />
          </li>
        ))}
      </ul>

      {scrollable && (
        <div className="mt-6 flex items-center gap-4">
          <button type="button" onClick={() => move(-1)} disabled={view.at <= 0.01} aria-label="الآراء السابقة" className={arrowClass}>
            <ArrowRight aria-hidden className="size-5" />
          </button>
          <span aria-hidden className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-border-strong">
            <span className="absolute inset-y-0 rounded-full bg-navy" style={{ width: `${view.size * 100}%`, insetInlineStart: `${view.at * (1 - view.size) * 100}%` }} />
          </span>
          <button type="button" onClick={() => move(1)} disabled={view.at >= 0.99} aria-label="الآراء التالية" className={arrowClass}>
            <ArrowLeft aria-hidden className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}

export { TestimonialTrack };
