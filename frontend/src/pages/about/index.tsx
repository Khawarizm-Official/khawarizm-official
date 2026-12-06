import { Section } from "@/components/blocks";
import { Container } from "@/components/layout";
import { FadeIn } from "@/components/motion";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { AboutCta } from "./sections/about-cta";
import { AboutIdentity } from "./sections/identity";
import { AboutReel } from "./sections/reel";
import { AboutStory } from "./sections/story";
import { AboutTeam } from "./sections/team";

const people = [
  { image: "/assets/about/Ahmed Mubarak.jpeg", name: "أحمد مبارك" },
  { image: "/assets/about/Ahmed bhrawe.jpeg", name: "أحمد البحراوي" },
  { image: "/assets/about/noor.jpg", name: "نور وليد" },
];

export function AboutPage() {
  return (
    <>
      <SEO
        title="من نحن"
        description="تعرّف على خوارزم، قصتنا وما نقدمه في مجالات البرمجة والتطوير والحلول الرقمية."
        canonical={ROUTES.about}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "من نحن" },
        ]}
      />
      <Section tone="navy" containerClassName="relative overflow-hidden py-16 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 left-[8%] size-56 rounded-full bg-brand/[0.07] blur-[72px]" />
        <svg
          aria-hidden="true"
          viewBox="0 0 520 180"
          fill="none"
          className="pointer-events-none absolute bottom-0 left-0 hidden h-36 w-[min(42vw,520px)] opacity-30 md:block"
        >
          <path
            d="M-28 146C76 40 166 28 252 82C326 128 392 132 548 18"
            stroke="#E5B65C"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M-20 166C82 70 168 58 246 106C326 154 408 154 536 48"
            stroke="#E5B65C"
            strokeWidth="0.75"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
        </svg>
        <Container>
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16" dir="rtl">
            <FadeIn className="relative z-10">
              <div className="inline-flex items-center gap-3 rounded-pill border border-white/10 bg-white/5 px-4 py-2">
                <img src="/assets/brand/logo.svg" alt="" className="size-7 object-contain" />
                <span className="font-heading text-sm font-semibold tracking-wide text-brand">خوارزم | تعلّم • تطوير • ابتكار</span>
              </div>
              <h1 className="mt-6 max-w-2xl font-display text-[44px] font-extrabold leading-[1.35] text-white md:text-[64px] md:leading-[1.3]">
                بنحوّل الفضول إلى معرفة، <span className="text-brand">والأفكار إلى واقع.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-navy-muted sm:text-lg sm:leading-8">
                خوارزم مساحة تقنية بنشارك فيها المعرفة، ونتعلّم البرمجة بالتطبيق، ونصمّم ونطوّر مواقع وحلول رقمية. بنؤمن إن التكنولوجيا مش مجرد أدوات؛ دي طريقة نفكّر بيها ونصنع بيها فرق.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#about-story" className="inline-flex items-center gap-3 rounded-control bg-brand px-6 py-3.5 font-heading text-[15px] font-semibold text-navy transition duration-[250ms] hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-elevation-1 active:scale-[0.98]">
                  احكيلي حكاية خوارزم <span aria-hidden="true">←</span>
                </a>
                <a href="#what-we-do" className="inline-flex items-center rounded-control border border-white/20 px-6 py-3.5 font-heading text-[15px] font-semibold text-white transition duration-[250ms] hover:border-brand hover:text-brand active:scale-[0.98]">
                  بنعمل إيه؟
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-navy-muted">
                <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand" /> تعلّم عملي</span>
                <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand" /> تطوير رقمي</span>
                <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand" /> أفكار بتتنفّذ</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.18} className="relative mx-auto w-full max-w-xl lg:mx-0">
              <div className="absolute -inset-4 rounded-[2rem] border border-brand/25" aria-hidden="true" />
              <div className="group relative rounded-control border border-white/10 bg-navy-soft/80 p-6 shadow-elevation-2 transition duration-[250ms] hover:-translate-y-1 hover:border-brand/35 hover:shadow-elevation-3 sm:p-7">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-heading text-xs font-semibold text-brand">الناس وراء الفكرة</p>
                    <p className="mt-1 font-heading text-lg font-semibold text-white">فريق خوارزم</p>
                  </div>
                  <img src="/assets/brand/logo.svg" alt="شعار خوارزم" className="size-12 object-contain" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {people.map((person, index) => (
                    <div key={person.name} className={index === 1 ? "mt-7" : ""}>
                      <div className="overflow-hidden rounded-thumbnail border border-white/10 bg-white/5">
                        <img src={person.image} alt={person.name} className="aspect-[3/4] w-full object-cover transition duration-[250ms] group-hover:scale-[1.03]" loading="eager" />
                      </div>
                      <p className="mt-3 text-center font-heading text-xs font-medium text-white">{person.name}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-3 rounded-control border border-brand/20 bg-brand/10 px-4 py-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-control bg-brand text-navy" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>
                  </span>
                  <p className="text-sm leading-6 text-white">نتعلّم مع بعض، ونبني حاجات ليها استخدام حقيقي.</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>
      <AboutStory />
      <AboutIdentity />
      <AboutReel />
      <AboutTeam />
      <AboutCta />
    </>
  );
}

export default AboutPage;
