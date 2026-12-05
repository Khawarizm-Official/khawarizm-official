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
      <Section tone="navy" containerClassName="relative overflow-hidden py-14 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 size-80 rounded-full bg-brand/10 blur-3xl" />
        <Container>
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14" dir="rtl">
            <div className="relative z-10">
              <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide text-brand">
                <span className="size-2 rounded-full bg-brand" />
                أكاديمية خوارزم
              </p>
              <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[1.4] text-white sm:text-5xl md:text-6xl">
                التقنية مش مجرد كود، <span className="text-brand">دي طريقة تفكير.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-navy-muted sm:text-lg">
                خوارزم أكاديمية تقنية عربية، بنشارك المعرفة ونساعد الشباب يتعلّموا البرمجة عمليًا، وبنطوّر حلولًا رقمية تحوّل الأفكار إلى واقع.
              </p>
              <a href="#about-story" className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-brand px-6 py-3 text-sm font-extrabold text-navy transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20">
                <span>اكتشف قصتنا</span>
                <span aria-hidden="true">←</span>
              </a>
            </div>
            <div className="relative mx-auto w-full max-w-xl lg:mx-0">
              <div className="absolute -inset-3 rounded-[2rem] border border-brand/30" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[1.6rem]">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85"
                  alt="فريق يعمل معًا على تطوير الأفكار والمشروعات"
                  className="aspect-[5/4] w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 right-5 left-5 flex items-end justify-between gap-4">
                  <p className="max-w-[15rem] text-sm font-bold leading-7 text-white sm:text-base">نتعلّم، نجرّب، ونحوّل الأفكار لحلول حقيقية.</p>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15 text-xl text-white backdrop-blur-sm" aria-hidden="true">خ</span>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-navy-soft px-4 py-3 shadow-xl sm:flex">
                <span className="grid size-10 place-items-center rounded-xl bg-brand/15 text-brand" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <span className="text-xs font-bold leading-5 text-white">التعلّم بالتطبيق<br /><span className="font-normal text-navy-muted">مش بالحفظ بس</span></span>
              </div>
            </div>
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
