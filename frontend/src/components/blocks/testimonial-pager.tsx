import { useMemo, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TestimonialCard } from "./testimonial-card";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

const DESKTOP = "(min-width: 1024px)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/** Three opinions at a time on a wide screen, one on a phone. */
function usePerPage() {
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP).matches,
    () => true,
  );
  return wide ? 3 : 1;
}

/** Opinions in pages: a few at a time, with previous / next, a counter and dots. Keeps a long list calm and readable. */
function TestimonialPager({ items, label }: { items: Testimonial[]; label: string }) {
  const perPage = usePerPage();
  const [requested, setPage] = useState(0);
  const pages = useMemo(() => {
    const chunks: Testimonial[][] = [];
    for (let i = 0; i < items.length; i += perPage) chunks.push(items.slice(i, i + perPage));
    return chunks;
  }, [items, perPage]);

  if (pages.length === 0) return null;
  const page = Math.min(requested, pages.length - 1);
  const go = (next: number) => setPage((next + pages.length) % pages.length);

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <motion.ul
        key={`${perPage}-${page}`}
        className="grid gap-6 lg:grid-cols-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: EASE_OUT }}
        aria-live="polite"
      >
        {pages[page].map((item) => (
          <li key={item.id} className="min-w-0">
            <TestimonialCard item={item} />
          </li>
        ))}
      </motion.ul>

      {pages.length > 1 && (
        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => go(page - 1)}
            aria-label="الآراء السابقة"
            className="grid size-12 cursor-pointer place-items-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-blue"
          >
            <ArrowRight aria-hidden className="size-5" />
          </button>

          <div className="flex flex-col items-center gap-3">
            <span dir="ltr" className="font-mono text-sm font-medium text-muted">
              {page + 1} / {pages.length}
            </span>
            <div className="flex items-center gap-2">
              {pages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i)}
                  aria-label={`الصفحة ${i + 1} من ${pages.length}`}
                  aria-current={i === page ? "true" : undefined}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-[width,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-blue",
                    i === page ? "w-7 bg-navy" : "w-2 bg-border-strong hover:bg-navy-300",
                  )}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => go(page + 1)}
            aria-label="الآراء التالية"
            className="grid size-12 cursor-pointer place-items-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-blue"
          >
            <ArrowLeft aria-hidden className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}

export { TestimonialPager };
