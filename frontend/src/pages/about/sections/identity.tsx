import { Container } from "@/components/layout";
import { FadeIn } from "@/components/motion";

const cards = [
  {
    number: "01",
    title: "رسالتنا",
    text: "تمكين الشباب بمهارات تقنية عملية، وتقديم خدمات رقمية تحوّل الأفكار إلى مشاريع قابلة للاستخدام.",
    icon: (
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.64 5.64l2.12 2.12m8.48 8.48 2.12 2.12m0-12.72-2.12 2.12m-8.48 8.48-2.12 2.12" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "رؤيتنا",
    text: "أن نكون وجهة عربية موثوقة لتعلّم البرمجة وصناعة المنتجات الرقمية بجودة ووعي.",
    icon: (
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.7" />
      </svg>
    ),
  },
];

export function AboutIdentity() {
  return (
    <section className="bg-surface py-14 md:py-20">
      <Container>
        <div dir="rtl">
          <FadeIn>
            <p className="text-sm font-bold text-brand-ink">ما الذي نعمل من أجله؟</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold leading-relaxed text-foreground sm:text-4xl">
              هدف واضح، وطريقة تعلّم مختلفة.
            </h2>
          </FadeIn>
          <div className="mt-9 grid gap-5 md:grid-cols-2 md:gap-6">
            {cards.map((card, index) => (
              <FadeIn key={card.number} delay={index * 0.08}>
                <article className="group h-full rounded-2xl border border-border/70 bg-background p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg sm:p-8 md:p-9">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-brand/15 text-brand-ink transition group-hover:bg-brand group-hover:text-navy">
                      {card.icon}
                    </span>
                    <span className="font-display text-sm font-bold tracking-widest text-muted/70">{card.number}</span>
                  </div>
                  <h3 className="mt-7 font-heading text-2xl font-bold text-foreground">{card.title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-8 text-muted">{card.text}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
