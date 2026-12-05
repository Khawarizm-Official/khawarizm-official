import { Lightbulb, Rocket } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout";
import { fadeUpItem, staggerContainer } from "@/components/motion";
import { cn } from "@/lib/utils";

const cards = [
  { title: "الرسالة", text: "تمكين الشباب بمهارات تقنية عملية، وتقديم خدمات رقمية تحوّل الأفكار إلى مشاريع.", icon: Rocket, featured: false },
  { title: "الرؤية", text: "أن نكون وجهة عربية موثوقة لتعلّم البرمجة وصناعة المنتجات الرقمية.", icon: Lightbulb, featured: true },
];

type AboutIdentityProps = {
  staggerCards?: boolean;
};

export function AboutIdentity({ staggerCards = false }: AboutIdentityProps) {
  return (
    <section className="bg-background pb-24">
      <Container>
        <div dir="ltr" className="grid items-start gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(250px,0.9fr)] md:gap-8 lg:gap-12">
          <div dir="rtl" className="order-first flex flex-col gap-5 md:order-last md:pt-4">
            <p className="font-heading text-base font-medium text-brand-ink">رؤيتنا ورسالتنا</p>
            <p className="text-xl leading-9 text-foreground">نؤمن أن التقنية تُتعلَّم بالممارسة، وأن المشروع الجيد يبدأ بفكرة واضحة.</p>
            <p className="text-base leading-8 text-muted">نقدّم تعليمًا تقنيًا بالعربية، ونبني مواقع وتطبيقات بجودة حقيقية تلبّي احتياج أصحابها.</p>
          </div>
          <motion.div dir="ltr" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="order-last grid items-end gap-0 md:order-first md:col-span-2 md:grid-cols-2">
            {cards.map(({ title, text, icon: Icon, featured }, index) => (
              <motion.article key={title} variants={fadeUpItem} dir="rtl" className={cn("relative flex flex-col items-start border border-border p-8 md:p-9 lg:p-11", index === 0 ? "min-h-68 rounded-r-md" : "min-h-84 rounded-l-md", staggerCards && (index === 0 ? "md:-top-7" : "md:top-8"), featured && "bg-surface shadow-[0_32px_64px_rgba(15,31,69,0.04)]")}>
                {featured && <span className="mb-10 flex size-20 items-center justify-center rounded-full bg-brand shadow-[0_3px_9px_rgba(15,31,69,0.08)]"><Icon className="size-8 text-navy" /></span>}
                {!featured && <span className="mb-10 flex size-12 items-center justify-center rounded-full bg-brand"><Icon className="size-6 text-navy" /></span>}
                <h3 className="font-heading text-2xl font-bold text-foreground">{title}</h3>
                <p className="mt-4 text-base leading-8 text-muted">{text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
