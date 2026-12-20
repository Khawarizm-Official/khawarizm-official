import { Section, TestimonialCard } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/ui";
import { SCREENSHOT_TESTIMONIALS } from "@/constants/testimonials";
import { useYoutubeComments } from "@/hooks/use-youtube-comments";

/** 05 — what people wrote. Screenshots and live YouTube comments share one card; each card says where it came from. */
function Testimonials() {
  const youtube = useYoutubeComments(3);
  const items = [...youtube, ...SCREENSHOT_TESTIMONIALS];

  return (
    <Section id="testimonials" tone="background" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <SectionHeading index="05" eyebrow="آراء" title="اللي الناس كتبته عننا" />
      <FadeIn y={16}>
        <div className="mt-12 gap-6 md:mt-16 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {items.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}

export { Testimonials };
