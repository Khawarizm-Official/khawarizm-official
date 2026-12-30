import { ArtCluster } from "@/components/art";
import { Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { BuildStage } from "@/components/build";
import { COFFEE, ERP, MAHMOUD, MOLOUK } from "@/components/build/scenes";

const WORK_SCENES = [ERP, COFFEE, MOLOUK, MAHMOUD];

/** The page opener: title and words beside the four real projects being built (STORY.md §4). */
function WorksWorkshop() {
  return (
    <Section tone="background" containerClassName="grid items-center gap-8 pt-10 pb-14 md:pt-14 md:pb-20 lg:grid-cols-12 lg:gap-10">
      <FadeIn className="min-w-0 lg:col-span-4" y={20}>
        <ArtCluster items={["layers", "web", "app"]} className="mb-6 hidden lg:block" />
        <h1 className="text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.2] font-bold text-balance text-foreground">مشاريع بنيناها فعلًا</h1>
        <p className="mt-5 text-lg leading-9 text-muted">مواقع وأنظمة بتجربة وهوية خاصة بكل مشروع، افتح أي مشروع وشوف التفاصيل.</p>
        <p className="mt-6 border-s-4 border-brand ps-4 text-sm leading-7 text-foreground">بيتبني قدامك بالترتيب: مدار ERP، Coffee Wizard، ملوك التحليل، Mr. Mahmoud El-Gendy.</p>
      </FadeIn>
      <FadeIn className="min-w-0 lg:col-span-8" y={24} delay={0.1}>
        <div className="rounded-[20px] bg-navy p-3 md:p-5">
          <BuildStage legend={false} scenes={WORK_SCENES} label="رسم متحرّك: بيتبني تباعًا مدار ERP وCoffee Wizard وملوك التحليل وموقع مستر محمود الجندي، كل واحد بشاشاته الحقيقية" />
        </div>
      </FadeIn>
    </Section>
  );
}

export { WorksWorkshop };
