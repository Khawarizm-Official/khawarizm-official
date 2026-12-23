import { useState } from "react";
import { Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/ui";

const PORTRAIT = "https://commons.wikimedia.org/wiki/Special:FilePath/1983_CPA_5426_(1).png";

/** Why the name: the scholar's portrait (as on the first version of the site), then the story. If the portrait can't load, the brand mark stands in. */
export function AboutStory() {
  const [failed, setFailed] = useState(false);

  return (
    <Section id="about-story" tone="background" className="scroll-mt-24" containerClassName="py-16 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
        <FadeIn className="mx-auto w-full max-w-[340px] md:col-span-4" y={16}>
          <figure className="rounded-thumbnail border border-border-strong bg-surface p-3 shadow-elevation-1">
            <div className={`overflow-hidden rounded-control ${failed ? "bg-white" : "bg-sand"}`}>
              {failed ? (
                <img src="/assets/brand/logo.svg" alt="محمد بن موسى الخوارزمي" className="aspect-[4/5] w-full object-contain p-6" loading="lazy" />
              ) : (
                <img
                  src={PORTRAIT}
                  alt="محمد بن موسى الخوارزمي"
                  className="aspect-[4/5] w-full object-cover object-top"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setFailed(true)}
                />
              )}
            </div>
            <figcaption className="px-2 pt-4 pb-2 text-center">
              <span className="block font-heading text-lg font-semibold text-foreground">محمد بن موسى الخوارزمي</span>
              <span className="mt-1.5 block text-sm leading-6 text-muted">عالم ارتبط اسمه بتاريخ الرياضيات والخوارزميات</span>
            </figcaption>
          </figure>
        </FadeIn>

        <div className="md:col-span-8">
          <SectionHeading index="02" eyebrow="حكاية الاسم والبداية" title="اسم له حكاية… وفكرة لسه بتكبر." />
          <FadeIn className="mt-8 space-y-5" y={16}>
            <p className="text-xl leading-10 text-foreground">
              اخترنا اسم خوارزم استلهامًا من العالم محمد بن موسى الخوارزمي؛ أحد الأسماء البارزة في تاريخ الرياضيات، والاسم الذي ارتبط بمفهوم الخوارزميات.
            </p>
            <p className="text-lg leading-9 text-muted">
              بالنسبة لنا، الاسم مش مجرد عنوان. هو تذكير إن كل فكرة كبيرة ممكن تبدأ بسؤال، وإن التفكير المنطقي وتقسيم المشكلة لخطوات واضحة يقدروا يحوّلوا التعقيد لحل.
            </p>
            <p className="text-lg leading-9 text-muted">
              ومن هنا اتكوّنت فكرة خوارزم: مساحة نقرّب فيها التكنولوجيا للناس، ونشارك المعرفة بشكل عملي، ونشتغل على مواقع وحلول رقمية تبدأ من احتياج حقيقي.
            </p>
            <p className="text-lg leading-9 text-muted">
              لسه بنبني ونتعلّم ونجرّب؛ وكل خطوة جديدة جزء من حكاية أكبر عنوانها إن المعرفة قيمتها الحقيقية بتظهر لما نستخدمها ونصنع بيها حاجة مفيدة.
            </p>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
