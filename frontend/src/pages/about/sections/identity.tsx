import { Container } from "@/components/layout";
import { FadeIn } from "@/components/motion";

const cards = [
  {
    number: "01",
    title: "رسالتنا",
    text: "تمكين الشباب بمهارات تقنية عملية، وتقديم خدمات رقمية تحوّل الأفكار إلى مشاريع قابلة للاستخدام.",
  },
  {
    number: "02",
    title: "رؤيتنا",
    text: "أن نكون وجهة عربية موثوقة لتعلّم البرمجة وصناعة المنتجات الرقمية بجودة ووعي.",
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
          <div className="mt-9 grid gap-4 md:grid-cols-2 md:gap-6">
            {cards.map((card, index) => (
              <FadeIn key={card.number} delay={index * 0.08}>
                <article className="h-full border-t-2 border-brand bg-background p-6 sm:p-8 md:p-10">
                  <p className="font-display text-sm font-bold tracking-widest text-brand-ink">{card.number}</p>
                  <h3 className="mt-6 font-heading text-2xl font-bold text-foreground">{card.title}</h3>
                  <p className="mt-4 max-w-xl text-base leading-8 text-muted">{card.text}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
