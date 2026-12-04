import { useEffect, useState } from "react";
import type { Variants } from "motion/react";
import { Section, TestimonialCard, StaggerGrid, StaggerItem, lift } from "@/components/blocks";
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

const reviewCardVariants = (index: number): Variants => ({
  hidden: {
    opacity: 0,
    y: index % 2 === 0 ? 30 : -30,
    rotate: index % 2 === 0 ? -1.2 : 1.2,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
});

const LIFTS = ["md:-top-10", "md:top-12", "md:-top-8", "md:top-10"];

function Testimonials() {
  const [items, setItems] = useState<YouTubeTestimonial[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/youtube-testimonials", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load testimonials");
        return response.json() as Promise<{ items?: YouTubeTestimonial[] }>;
      })
      .then((data) => setItems(data.items ?? []))
      .catch(() => {
        if (!controller.signal.aborted) setItems([]);
      });

    return () => controller.abort();
  }, []);

  if (items.length === 0) return null;

  return (
    <Section
      tone="background"
      containerClassName="pt-16 pb-16 md:pt-32 md:pb-24"
    >
      <SectionHeading
        align="center"
        eyebrow="آراء من مجتمع خوارزم"
        title="كلماتكم عن تجربتكم معنا"
      />

      <StaggerGrid
        className="mt-10 md:mt-16 md:grid-cols-2 md:items-start"
        viewport={{ once: true, amount: 0.15 }}
      >
        {items.map((item, i) => (
          <StaggerItem
            key={item.id}
            variants={reviewCardVariants(i)}
            className={lift(i, LIFTS)}
          >
            <TestimonialCard
              index={i}
              quote={item.quote}
              name={item.name}
              role={item.role}
              avatar={item.avatar}
              sourceUrl={item.sourceUrl}
            />
          </StaggerItem>
        ))}
      </StaggerGrid>
    </Section>
  );
}

export { Testimonials };
