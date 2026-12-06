import { Section, CtaBand } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { ROUTES } from "@/router/routes";

export function AboutCta() {
  return (
    <Section tone="background" containerClassName="py-16 md:py-24">
      <FadeIn>
      <CtaBand
        title="جاهز تبدأ مشروعك؟"
        description="تواصل معنا اليوم، وسنساعدك في تحويل فكرتك إلى مشروع حقيقي."
        cta={{ href: ROUTES.contact, label: "تواصل معنا" }}
        media={<img src="/assets/shared/cta-illustration.svg" alt="" className="mx-auto w-full max-w-110 object-contain" />}
        className="rounded-large px-6 py-10 md:gap-12 md:px-12 md:py-16"
      />
      </FadeIn>
    </Section>
  );
}
