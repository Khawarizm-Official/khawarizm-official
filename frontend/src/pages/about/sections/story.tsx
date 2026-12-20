import { Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/ui";

/** Why the name — kept short and true: the scholar, the idea, the way we work. */
export function AboutStory() {
  return (
    <Section id="about-story" tone="background" className="scroll-mt-24" containerClassName="py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-12 md:gap-16">
        <SectionHeading className="md:col-span-5" index="02" eyebrow="الاسم" title="ليه خوارزم؟" />
        <FadeIn className="space-y-5 md:col-span-7" y={16}>
          <p className="text-xl leading-10 text-foreground">
            اخترنا الاسم من العالم محمد بن موسى الخوارزمي، أحد الأسماء البارزة في تاريخ الرياضيات، والاسم اللي ارتبط بمفهوم الخوارزميات.
          </p>
          <p className="text-lg leading-9 text-muted">
            بالنسبة لنا الاسم بيلخّص طريقتنا في الشغل: نفهم المشكلة، نقسّمها لخطوات واضحة، ونوصل لحل بسيط وقابل للاستخدام.
          </p>
        </FadeIn>
      </div>
    </Section>
  );
}
