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

  if (loading || items.length === 0) return null;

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
    </Section>
  );
}

export { Testimonials };
