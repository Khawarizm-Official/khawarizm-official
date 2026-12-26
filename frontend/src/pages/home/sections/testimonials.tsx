import { useMemo } from "react";
import { Section, TestimonialPager } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/ui";
import { SCREENSHOT_TESTIMONIALS } from "@/constants/testimonials";
import { useYoutubeComments } from "@/hooks/use-youtube-comments";
import type { Testimonial } from "@/types";

/** Alternate the two kinds so every page mixes a live YouTube comment with a screenshot. */
function interleave(a: Testimonial[], b: Testimonial[]) {
  const out: Testimonial[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i]) out.push(a[i]);
    if (b[i]) out.push(b[i]);
  }
  return out;
}

/** 06 — what people wrote, three at a time. Screenshots and live YouTube comments share one card; each card says where it came from. */
function Testimonials() {
  const youtube = useYoutubeComments(9);
  const items = useMemo(() => interleave(youtube, SCREENSHOT_TESTIMONIALS), [youtube]);

  return (
    <Section id="testimonials" tone="background" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <SectionHeading index="06" eyebrow="آراء" title="اللي الناس كتبته عننا" />
      <FadeIn y={16} className="mt-12 md:mt-16">
        <TestimonialPager items={items} label="آراء الناس عننا" />
      </FadeIn>
    </Section>
  );
}

export { Testimonials };
