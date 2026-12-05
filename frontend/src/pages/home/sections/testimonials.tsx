import { useEffect, useState } from "react";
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

function Testimonials() {
  const [items, setItems] = useState<YouTubeTestimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/youtube-testimonials", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load YouTube comments");
        return response.json() as Promise<{ items?: YouTubeTestimonial[] }>;
      })
      .then((data) => setItems(data.items ?? []))
      .finally(() => setLoading(false))
      .catch(() => {
        if (!controller.signal.aborted) setItems([]);
      });

    return () => controller.abort();
  }, []);

  return (
    <Section
      tone="background"
      containerClassName="pt-16 pb-16 md:pt-32 md:pb-24"
    >
      <SectionHeading
        align="center"
        eyebrow="من YouTube"
        title="تعليقات مجتمع خوارزم"
      />

      {items.length > 0 ? (
        <StaggerGrid
          className="mt-10 grid-cols-1 gap-6 md:mt-16 md:grid-cols-2"
          viewport={{ once: true, amount: 0.15 }}
        >
          {items.map((item) => (
            <StaggerItem key={item.id} variants={reviewCardVariants}>
              <TestimonialCard
                index={0}
                quote={item.quote}
                name={item.name}
                role={item.role}
                avatar={item.avatar}
                sourceUrl={item.sourceUrl}
                className="h-full"
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      ) : (
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-surface px-6 py-10 text-center md:mt-14">
          <p className="font-heading text-lg font-bold text-foreground">
            {loading ? "بنحمّل أحدث التعليقات..." : "تعليقاتكم هتظهر هنا قريبًا"}
          </p>
          <p className="mt-3 text-sm leading-7 text-muted">
            تابعوا قناتنا على YouTube، وأي تعليق عام جديد هيظهر هنا تلقائيًا.
          </p>
          <a
            href="https://www.youtube.com/@KhawarizmTech"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-lg bg-brand px-5 py-3 text-sm font-bold text-brand-foreground transition hover:bg-brand-hover"
          >
            زيارة قناة خوارزم
          </a>
        </div>
      )}
    </Section>
  );
}

export { Testimonials };
