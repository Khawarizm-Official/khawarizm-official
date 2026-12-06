import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Variants } from "motion/react";
import { Section, TestimonialCard, StaggerGrid, StaggerItem } from "@/components/blocks";
import { SectionHeading } from "@/components/ui";

type YouTubeTestimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar?: string;
  sourceUrl: string;
  publishedAt?: string;
};

const reviewCardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

type TestimonialsProps = {
  limit?: number;
};

function Testimonials({ limit = 2 }: TestimonialsProps) {
  const [items, setItems] = useState<YouTubeTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setActivePage(0);

    fetch("/api/youtube-testimonials", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load YouTube comments");
        return response.json() as Promise<{ items?: YouTubeTestimonial[] }>;
      })
      .then((data) => setItems((data.items ?? []).slice(0, limit)))
      .catch(() => {
        if (!controller.signal.aborted) setItems([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [limit]);

  const pageCount = Math.ceil(items.length / 2);
  const visibleItems = items.slice(activePage * 2, activePage * 2 + 2);

  const move = (direction: -1 | 1) => {
    if (pageCount < 2) return;
    setActivePage((current) => (current + direction + pageCount) % pageCount);
  };

  if (loading || items.length === 0) return null;

  return (
    <Section tone="background" containerClassName="pt-16 pb-16 md:pt-24 md:pb-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          align="start"
          eyebrow="آراء وتجارب"
          title="كلام من مجتمع خوارزم"
        />
        <p className="max-w-xl text-base leading-8 text-muted md:text-left">
          آراء حقيقية من الناس اللي اتعلموا وتفاعلوا معانا، وهنضيف هنا تجارب من
          منصات مختلفة قريبًا.
        </p>
      </div>

      <div className="relative mt-10 md:mt-14">
        <StaggerGrid
          key={activePage}
          className="grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
          viewport={{ once: true, amount: 0.15 }}
        >
          {visibleItems.map((item, index) => (
            <StaggerItem key={item.id} variants={reviewCardVariants}>
              <TestimonialCard
                index={index}
                quote={item.quote}
                name={item.name}
                role={item.role}
                avatar={item.avatar}
                sourceUrl={item.sourceUrl}
                className="h-full min-h-72 rounded-md border-border bg-surface p-6 shadow-[0_18px_48px_rgba(15,31,69,0.05)] md:p-8"
              />
            </StaggerItem>
          ))}
        </StaggerGrid>

        {pageCount > 1 ? (
          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="التعليق السابق"
              className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-navy transition hover:border-gold hover:bg-sand"
            >
              <ChevronRight className="size-5" />
            </button>
            <span className="min-w-12 text-center font-mono text-sm text-muted" dir="ltr" aria-live="polite">
              {activePage + 1} / {pageCount}
            </span>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="التعليق التالي"
              className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-navy transition hover:border-gold hover:bg-sand"
            >
              <ChevronLeft className="size-5" />
            </button>
          </div>
        ) : null}
      </div>
    </Section>
  );
}

export { Testimonials };
