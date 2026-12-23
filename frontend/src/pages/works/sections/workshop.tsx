import { Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { BuildStage } from "@/components/build";
import { COFFEE, ERP, MAHMOUD, MOLOUK } from "@/components/build/scenes";

const WORK_SCENES = [ERP, COFFEE, MOLOUK, MAHMOUD];

/** The four real projects, built one after another by the same four cursors (STORY.md §4). Content of each scene comes from the project's own screenshots. */
function WorksWorkshop() {
  return (
    <Section tone="background" containerClassName="pt-4 pb-12 md:pb-16">
      <FadeIn y={20}>
        <BuildStage scenes={WORK_SCENES} label="رسم متحرّك: بيتبني تباعًا مدار ERP وCoffee Wizard وملوك التحليل وموقع مستر محمود الجندي، كل واحد بشاشاته الحقيقية" />
        <p className="mt-4 text-sm leading-7 text-muted">بيتبني فوق، بالترتيب: مدار ERP، Coffee Wizard، ملوك التحليل، Mr. Mahmoud El-Gendy.</p>
      </FadeIn>
    </Section>
  );
}

export { WorksWorkshop };
