import { Container } from "@/components/layout";
import { FadeIn } from "@/components/motion";

const services = [
  {
    number: "01",
    title: "التعلّم التقني",
    text: "مشاركة المعرفة وتبسيط مفاهيم البرمجة، مع التركيز على الفهم والتجربة بدل الحفظ.",
    icon: <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" /><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8M8 10h6" /></svg>,
  },
  {
    number: "02",
    title: "تطوير المواقع",
    text: "تصميم وبناء تجارب ويب واضحة وسهلة الاستخدام، من الفكرة وحتى المنتج الرقمي.",
    icon: <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 6.5h.01M11 6.5h.01m-4 6 2 2-2 2m5 0h3" /></svg>,
  },
  {
    number: "03",
    title: "الحلول الرقمية",
    text: "تحويل الاحتياجات والأفكار إلى أدوات وتطبيقات تساعد الناس وتسهّل عليهم شغلهم.",
    icon: <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.64 5.64l2.12 2.12m8.48 8.48 2.12 2.12m0-12.72-2.12 2.12m-8.48 8.48-2.12 2.12" /><circle cx="12" cy="12" r="4" /></svg>,
  },
];

export function AboutIdentity() {
  return (
    <section id="what-we-do" className="scroll-mt-24 bg-surface py-16 md:py-24">
      <Container>
        <div dir="rtl">
          <FadeIn>
            <p className="font-heading text-sm font-semibold leading-6 text-brand-ink">مساحات شغلنا</p>
            <h2 className="mt-4 max-w-2xl font-display text-[36px] font-extrabold leading-[1.4] text-foreground md:text-[56px] md:leading-[1.3]">
              طيب… بنعمل إيه في خوارزم؟
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              بنشتغل على 3 مسارات بتكمّل بعض: نتعلّم، نطوّر، ونحوّل الأفكار لحلول قابلة للاستخدام.
            </p>
          </FadeIn>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service, index) => (
              <FadeIn key={service.number} delay={index * 0.06}>
                <article className="group h-full rounded-control border border-border/70 bg-background p-6 shadow-elevation-1 transition duration-[250ms] hover:-translate-y-1 hover:border-brand/60 hover:shadow-elevation-2 active:scale-[0.98] sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-control bg-brand/15 text-brand-ink transition group-hover:bg-brand group-hover:text-navy">{service.icon}</span>
                    <span className="font-display text-sm font-bold tracking-widest text-brand-ink">{service.number}</span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-semibold leading-8 text-foreground">{service.title}</h3>
                  <p className="mt-3 text-base leading-7 text-muted">{service.text}</p>
                </article>
              </FadeIn>
            ))}
          </div>

          <div className="mt-10 grid gap-6 rounded-control border border-brand/20 bg-background p-6 sm:grid-cols-2 sm:gap-8 sm:p-8">
            <div>
              <p className="font-heading text-sm font-semibold tracking-wide text-brand-ink">رسالتنا</p>
              <p className="mt-2 text-base leading-7 text-foreground">نخلّي المعرفة التقنية أقرب وأسهل، ونستخدمها في بناء تجارب وحلول رقمية مفيدة.</p>
            </div>
            <div className="border-border/70 sm:border-r sm:pr-8">
              <p className="font-heading text-sm font-semibold tracking-wide text-brand-ink">رؤيتنا</p>
              <p className="mt-2 text-base leading-8 text-foreground">نساهم في مجتمع عربي بيحب يتعلّم، يجرّب، ويشارك في صناعة التكنولوجيا بدل الاكتفاء باستخدامها.</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
