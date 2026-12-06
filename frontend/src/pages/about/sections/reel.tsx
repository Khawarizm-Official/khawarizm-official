import { Container } from "@/components/layout";
import { FadeIn } from "@/components/motion";

export function AboutReel() {
  return (
    <section className="bg-background py-16 md:py-24">
      <Container>
        <div dir="rtl">
          <FadeIn>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="font-heading text-sm font-semibold leading-6 text-brand-ink">من قلب خوارزم</p>
                <h2 className="mt-4 max-w-2xl font-display text-[36px] font-extrabold leading-[1.4] text-foreground md:text-[56px] md:leading-[1.3]">قريبًا… هنحكيلكم بالصورة والصوت.</h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-muted">بنجهّز أول فيديو قصير يعرّفكم أكتر بخوارزم، وطريقتنا في التعلّم والتطوير.</p>
              </div>
              <a href="https://www.instagram.com/khawarizm_official/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-control border border-border px-5 py-3 font-heading text-sm font-semibold text-foreground transition duration-[250ms] hover:-translate-y-0.5 hover:border-brand hover:text-brand-ink active:scale-[0.98]">
                تابعنا على إنستجرام <span aria-hidden="true">↗</span>
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.06}>
            <div className="relative mt-10 overflow-hidden rounded-large border border-border/70 bg-navy p-6 shadow-elevation-2 sm:p-10 md:p-12">
              <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-brand/15 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 right-1/3 size-72 rounded-full bg-brand/10 blur-3xl" />
              <div className="relative mx-auto flex min-h-64 max-w-3xl flex-col items-center justify-center text-center">
                <div className="grid size-20 place-items-center rounded-full border border-brand/40 bg-brand/10 text-brand transition duration-[250ms] hover:scale-105 hover:bg-brand/15">
                  <svg viewBox="0 0 24 24" className="mr-[-2px] size-8" fill="currentColor" aria-hidden="true"><path d="M8 5.8c0-.8.9-1.3 1.6-.9l9.2 5.2a1 1 0 0 1 0 1.8l-9.2 5.2c-.7.4-1.6-.1-1.6-.9V5.8Z" /></svg>
                </div>
                <p className="mt-6 font-heading text-xs font-semibold tracking-[0.16em] text-brand">KHAWARIZM • REEL 01</p>
                <h3 className="mt-4 font-heading text-2xl font-semibold leading-9 text-white sm:text-3xl">أول حكاية مصوّرة… قريبًا</h3>
                <p className="mt-3 max-w-lg text-base leading-7 text-navy-muted">المكان جاهز، ومستنيين الفيديو يكتمل عشان نشاركه معاكم هنا.</p>
                <span className="mt-7 rounded-control border border-white/15 px-4 py-2 font-heading text-xs font-semibold text-white/80">الفيديو قيد التجهيز</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
