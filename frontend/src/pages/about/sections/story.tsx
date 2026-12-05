import { Container } from "@/components/layout";
import { FadeIn } from "@/components/motion";

const gallery = [
  { src: "/assets/about/story-gallery-1.webp", alt: "جانب من أنشطة خوارزم" },
  { src: "/assets/about/story-gallery-2.webp", alt: "تجربة تعليمية ومشاركة عملية" },
  { src: "/assets/about/story-gallery-3.webp", alt: "لقطة من رحلة الفريق" },
  { src: "/assets/about/story-gallery-4.webp", alt: "عمل وتعاون داخل خوارزم" },
];

export function AboutStory() {
  return (
    <section id="about-story" className="scroll-mt-24 bg-background py-16 md:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <FadeIn dir="rtl" className="order-first">
            <p className="font-heading text-sm font-bold text-brand-ink">حكاية الاسم والبداية</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.4] text-foreground sm:text-4xl md:text-5xl">
              اسمٌ يحمل فكرة… ورحلة مستمرة
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              استلهمنا اسم خوارزم من العالم محمد بن موسى الخوارزمي، الذي ارتبط اسمه بعالم الخوارزميات وأثره في تطوّر الرياضيات وعلوم الحاسب.
            </p>
            <p className="mt-4 text-base leading-8 text-muted">
              ومن الفكرة دي بدأت رحلتنا: نقرّب البرمجة والتفكير المنطقي للشباب العربي، ونحوّل التعلّم من مجرد معلومات إلى ممارسة ومشاريع. ومع الوقت اتسع اهتمامنا ليشمل تصميم المواقع وتطوير التطبيقات والحلول الرقمية.
            </p>
            <p className="mt-4 text-base leading-8 text-muted">
              هدفنا إن كل متعلّم يخرج بخبرة يقدر يستخدمها، وإن كل فكرة تستحق فرصة تلاقي طريقها للتنفيذ.
            </p>
          </FadeIn>

          <FadeIn delay={0.08} className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="col-span-2 overflow-hidden rounded-2xl">
              <img
                src="/assets/about/story-main.webp"
                alt="صورة رئيسية من هوية خوارزم"
                loading="lazy"
                className="h-52 w-full object-cover sm:h-64"
              />
            </div>
            {gallery.slice(0, 2).map((item) => (
              <div key={item.src} className="overflow-hidden rounded-xl">
                <img src={item.src} alt={item.alt} loading="lazy" className="h-36 w-full object-cover transition duration-500 hover:scale-105 sm:h-44" />
              </div>
            ))}
          </FadeIn>
        </div>
        <FadeIn delay={0.12} className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
          {gallery.slice(2).map((item) => (
            <div key={item.src} className="overflow-hidden rounded-xl">
              <img src={item.src} alt={item.alt} loading="lazy" className="h-36 w-full object-cover transition duration-500 hover:scale-105 sm:h-48" />
            </div>
          ))}
        </FadeIn>
      </Container>
    </section>
  );
}
