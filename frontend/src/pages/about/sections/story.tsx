import { Container } from "@/components/layout";
import { FadeIn } from "@/components/motion";

export function AboutStory() {
  return (
    <section id="about-story" className="scroll-mt-24 overflow-hidden bg-background py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16" dir="rtl">
          <FadeIn className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 rounded-[2rem] border border-brand/40" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.6rem] bg-[#f1eee6] p-3 shadow-xl">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/d/d3/Al-Khwarizmi.jpg"
                alt="تصوير فني تخيلي للعالم محمد بن موسى الخوارزمي"
                className="max-h-[520px] w-full rounded-xl object-cover object-top"
                loading="lazy"
              />
              <div className="px-3 pb-2 pt-4 text-center">
                <p className="font-display text-lg font-extrabold text-[#252b43]">محمد بن موسى الخوارزمي</p>
                <p className="mt-1 text-xs text-[#62677a]">عالم ارتبط اسمه بتاريخ الرياضيات والخوارزميات</p>
              </div>
            </div>
            <p className="mt-5 text-center text-[11px] leading-6 text-muted">
              رسم فني تخيّلي للفنان Muntadher Saleh، عبر <a href="https://commons.wikimedia.org/wiki/File:Al-Khwarizmi.jpg" target="_blank" rel="noreferrer" className="font-bold text-brand-ink underline underline-offset-4">Wikimedia Commons</a>، بترخيص CC BY-SA 4.0.
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div>
              <p className="text-sm font-bold text-brand-ink">حكاية الاسم والبداية</p>
              <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-[1.5] text-foreground sm:text-4xl md:text-5xl">
                اسم له حكاية… <span className="text-brand-ink">وفكرة لسه بتكبر.</span>
              </h2>
              <div className="mt-6 h-1 w-16 rounded-full bg-brand" />
              <div className="mt-7 space-y-5">
                <p className="text-lg leading-9 text-foreground">
                  اخترنا اسم خوارزم استلهامًا من العالم محمد بن موسى الخوارزمي؛ أحد الأسماء البارزة في تاريخ الرياضيات، والاسم الذي ارتبط بمفهوم الخوارزميات.
                </p>
                <p className="text-base leading-9 text-muted">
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
