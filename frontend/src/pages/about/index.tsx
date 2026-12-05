import { Section } from "@/components/blocks";
import { Container } from "@/components/layout";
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
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-20 size-96 rounded-full bg-brand/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-1/3 size-80 rounded-full bg-brand/10 blur-3xl" />
        <Container>
          <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16" dir="rtl">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <img src="/assets/brand/logo.svg" alt="" className="size-7 object-contain" />
                <span className="text-sm font-bold tracking-wide text-brand">خوارزم | تعلّم • تطوير • ابتكار</span>
              </div>
              <h1 className="mt-7 max-w-2xl font-display text-4xl font-extrabold leading-[1.45] text-white sm:text-5xl md:text-6xl">
                بنحوّل الفضول إلى معرفة، <span className="text-brand">والأفكار إلى واقع.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-9 text-navy-muted sm:text-lg">
                خوارزم مساحة تقنية بنشارك فيها المعرفة، ونتعلّم البرمجة بالتطبيق، ونصمّم ونطوّر مواقع وحلول رقمية. بنؤمن إن التكنولوجيا مش مجرد أدوات؛ دي طريقة نفكّر بيها ونصنع بيها فرق.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#about-story" className="inline-flex items-center gap-3 rounded-full bg-brand px-6 py-3.5 text-sm font-extrabold text-navy transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20">
                  احكيلي حكاية خوارزم <span aria-hidden="true">←</span>
                </a>
                <a href="#what-we-do" className="inline-flex items-center rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:border-brand hover:text-brand">
                  بنعمل إيه؟
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-navy-muted">
                <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand" /> تعلّم عملي</span>
                <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand" /> تطوير رقمي</span>
                <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand" /> أفكار بتتنفّذ</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:mx-0">
              <div className="absolute -inset-4 rounded-[2rem] border border-brand/25" aria-hidden="true" />
              <div className="relative rounded-[1.7rem] border border-white/10 bg-navy-soft/80 p-4 shadow-2xl shadow-black/20 sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-brand">الناس وراء الفكرة</p>
                    <p className="mt-1 text-lg font-extrabold text-white">فريق خوارزم</p>
                  </div>
                  <img src="/assets/brand/logo.svg" alt="شعار خوارزم" className="size-12 object-contain" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {people.map((person, index) => (
                    <div key={person.name} className={index === 1 ? "mt-7" : ""}>
                      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                        <img src={person.image} alt={person.name} className="aspect-[3/4] w-full object-cover" loading="eager" />
                      </div>
                      <p className="mt-2 text-center text-[11px] font-bold text-white sm:text-xs">{person.name}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3 rounded-xl border border-brand/20 bg-brand/10 px-4 py-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand text-navy" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>
                  </span>
                  <p className="text-xs font-semibold leading-6 text-white sm:text-sm">نتعلّم مع بعض، ونبني حاجات ليها استخدام حقيقي.</p>
                </div>
              </div>
            </div>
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
