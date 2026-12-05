import { Section } from "@/components/blocks";
import { Container } from "@/components/layout";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { AboutCta } from "./sections/about-cta";
import { AboutIdentity } from "./sections/identity";
import { AboutStory } from "./sections/story";
import { AboutTeam } from "./sections/team";

export function AboutPage() {
  return (
    <>
      <SEO
        title="من نحن"
        description="تعرّف على أكاديمية خوارزم وفريقها ورؤيتها في التعليم التقني وصناعة المنتجات الرقمية."
        canonical={ROUTES.about}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "من نحن" },
        ]}
      />
      <Section tone="navy" containerClassName="relative overflow-hidden py-16 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 size-80 rounded-full bg-brand/10 blur-3xl" />
        <Container>
          <div className="relative mx-auto max-w-5xl" dir="rtl">
            <p className="text-sm font-bold tracking-wide text-brand">أكاديمية خوارزم</p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-[1.4] text-white sm:text-5xl md:text-6xl">
              التقنية مش مجرد كود، <span className="text-brand">دي طريقة تفكير.</span>
            </h1>
            <div className="mt-8 flex flex-col gap-7 border-t border-white/15 pt-7 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-2xl text-base leading-8 text-navy-muted sm:text-lg">
                خوارزم أكاديمية تقنية عربية، بنشارك المعرفة ونساعد الشباب يتعلّموا البرمجة عمليًا، وبنطوّر حلولًا رقمية تحوّل الأفكار إلى واقع.
              </p>
              <a href="#about-story" className="inline-flex w-fit shrink-0 items-center gap-3 border-b border-brand pb-2 text-sm font-bold text-white transition hover:text-brand">
                <span>اكتشف قصتنا</span>
                <span aria-hidden="true" className="text-brand">←</span>
              </a>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -left-4 top-0 hidden select-none font-display text-[15rem] font-black leading-none text-white/[0.025] lg:block">خ</div>
          </div>
        </Container>
      </Section>
      <AboutStory />
      <AboutIdentity />
      <AboutTeam />
      <AboutCta />
    </>
  );
}

export default AboutPage;
