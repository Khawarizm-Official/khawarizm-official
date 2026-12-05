import { Container } from "@/components/layout";
import { FadeIn } from "@/components/motion";

export function AboutStory() {
  return (
    <section id="about-story" className="scroll-mt-24 bg-background py-14 md:py-20">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <FadeIn className="lg:sticky lg:top-28"><div dir="rtl">
            <p className="text-sm font-bold text-brand-ink">حكاية الاسم والبداية</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.45] text-foreground sm:text-4xl md:text-[3.25rem]">
              من فكرة بسيطة بدأت الحكاية.
            </h2>
            <div className="mt-7 h-px w-20 bg-brand" />
            </div>
          </FadeIn>
          <FadeIn delay={0.08} className="space-y-6"><div dir="rtl">
            <p className="text-lg leading-9 text-foreground">
              استلهمنا اسم خوارزم من العالم محمد بن موسى الخوارزمي، الذي ارتبط اسمه بعالم الخوارزميات، وكان لإسهاماته أثر مهم في تطوّر الرياضيات وعلوم الحاسب.
            </p>
            <p className="text-base leading-9 text-muted">
              الاسم بالنسبة لنا مش مجرد عنوان؛ هو تذكير بقيمة التفكير المنطقي، والفضول، والقدرة على تحويل المسائل المعقدة إلى خطوات واضحة. ومن هنا بدأ اهتمامنا بتقريب البرمجة للشباب العربي.
            </p>
            <p className="text-base leading-9 text-muted">
              ومع استمرار الرحلة، اتسع شغل خوارزم ليشمل التعلّم بالممارسة، وتصميم المواقع، وتطوير التطبيقات والحلول الرقمية. بنؤمن إن أفضل طريقة للتعلّم هي إنك تطبّق، تجرّب، وتبني حاجة حقيقية.
            </p>
            <p className="text-base leading-9 text-muted">
              ودي الفكرة اللي مكملين بيها: معرفة مفهومة، تجربة عملية، ومشاريع ليها قيمة.
            </p></div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
