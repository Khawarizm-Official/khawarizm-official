import { Section } from "@/components/blocks";
import { Container } from "@/components/layout";
import { ArrowDownLeft, Sparkles } from "lucide-react";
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
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-brand/10 blur-3xl" />
        <Container>
          <div className="relative grid items-center gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-16">
            <div className="relative mx-auto w-full max-w-xl">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/20">
                <img
                  src="/assets/about/story-gallery-1.webp"
                  alt="لقطة من أنشطة وتجارب فريق خوارزم"
                  className="h-64 w-full rounded-xl object-cover sm:h-80 md:h-[390px]"
                />
                <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-navy/90 px-4 py-3 backdrop-blur">
                  <p className="text-xs font-semibold text-brand">KHAWARIZM ACADEMY</p>
                  <p className="mt-1 text-sm font-bold text-white">نتعلّم بالتطبيق ونبني بالممارسة</p>
                </div>
              </div>
              <div aria-hidden="true" className="absolute -bottom-4 -right-4 -z-0 size-24 rounded-2xl border border-brand/40" />
            </div>
            <div dir="rtl" className="order-first md:order-last">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-xs font-bold text-brand">
                <Sparkles className="size-4" />
                من نحن | Khawarizm Academy
              </span>
              <h1 className="mt-6 max-w-2xl font-display text-4xl font-extrabold leading-[1.35] text-white sm:text-5xl md:text-6xl">
                بنحوّل شغف التقنية إلى <span className="text-brand">معرفة ومشاريع</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-navy-muted sm:text-lg">
                خوارزم أكاديمية تقنية عربية، بنشارك المعرفة ونساعد الشباب يتعلّموا البرمجة عمليًا، وبنطوّر حلولًا رقمية تحوّل الأفكار إلى واقع.
              </p>
              <a href="#about-story" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 font-heading text-sm font-bold text-navy transition hover:bg-brand-hover">
                اكتشف قصتنا
                <ArrowDownLeft className="size-4" />
              </a>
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
