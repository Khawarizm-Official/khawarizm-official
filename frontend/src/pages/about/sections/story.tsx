import { useState } from "react";
import { Container } from "@/components/layout";
import { FadeIn } from "@/components/motion";

export function AboutStory() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="about-story" className="scroll-mt-24 overflow-hidden bg-background py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16" dir="rtl">
          <FadeIn className="relative mx-auto w-full max-w-[360px]">
            <div className="absolute -inset-3 rounded-large border border-brand/40" aria-hidden="true" />
            <div className="group relative overflow-hidden rounded-large bg-[#f1eee6] p-3 shadow-elevation-2 transition duration-[250ms] hover:-translate-y-1 hover:shadow-elevation-2">
              {portraitFailed ? (
                <div
                  role="img"
                  aria-label="محمد بن موسى الخوارزمي"
                  className="grid h-[360px] w-full place-items-center rounded-thumbnail bg-navy font-display text-[120px] font-extrabold text-brand"
                >
                  خ
                </div>
              ) : (
                <img
                  src="https://commons.wikimedia.org/wiki/Special:FilePath/1983_CPA_5426_(1).png"
                  alt="محمد بن موسى الخوارزمي"
                  className="max-h-[440px] w-full rounded-thumbnail object-cover object-top transition duration-[250ms] group-hover:scale-[1.02]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                />
              )}
              <div className="px-3 pb-2 pt-4 text-center">
                <p className="font-heading text-lg font-semibold text-[#252b43]">محمد بن موسى الخوارزمي</p>
                <p className="mt-2 text-sm leading-6 text-[#62677a]">عالم ارتبط اسمه بتاريخ الرياضيات والخوارزميات</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.06}>
            <div>
              <p className="font-heading text-sm font-semibold leading-6 text-brand-ink">حكاية الاسم والبداية</p>
              <h2 className="mt-4 max-w-2xl font-display text-[36px] font-extrabold leading-[1.4] text-foreground md:text-[56px] md:leading-[1.3]">
                اسم له حكاية… <span className="text-brand-ink">وفكرة لسه بتكبر.</span>
              </h2>
              <div className="mt-6 h-1 w-16 rounded-pill bg-brand" />
              <div className="mt-8 space-y-4">
                <p className="text-lg leading-8 text-foreground">
                  اخترنا اسم خوارزم استلهامًا من العالم محمد بن موسى الخوارزمي؛ أحد الأسماء البارزة في تاريخ الرياضيات، والاسم الذي ارتبط بمفهوم الخوارزميات.
                </p>
                <p className="text-base leading-7 text-muted">
                  بالنسبة لنا، الاسم مش مجرد عنوان. هو تذكير إن كل فكرة كبيرة ممكن تبدأ بسؤال، وإن التفكير المنطقي وتقسيم المشكلة لخطوات واضحة يقدروا يحوّلوا التعقيد لحل.
                </p>
                <p className="text-base leading-9 text-muted">
                  ومن هنا اتكوّنت فكرة خوارزم: مساحة نقرّب فيها التكنولوجيا للناس، ونشارك المعرفة بشكل عملي، ونشتغل على مواقع وحلول رقمية تبدأ من احتياج حقيقي.
                </p>
                <p className="text-base leading-9 text-muted">
                  لسه بنبني ونتعلّم ونجرّب؛ وكل خطوة جديدة جزء من حكاية أكبر عنوانها إن المعرفة قيمتها الحقيقية بتظهر لما نستخدمها ونصنع بيها حاجة مفيدة.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
