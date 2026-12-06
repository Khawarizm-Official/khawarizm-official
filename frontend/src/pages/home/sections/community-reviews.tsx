import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ImagePlus } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Section } from "@/components/blocks";
import { SectionHeading } from "@/components/ui";

const REVIEW_SLOTS = Array.from({ length: 5 }, (_, index) => index);

function CommunityReviews() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % REVIEW_SLOTS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const move = (direction: -1 | 1) => {
    setActive((current) => (current + direction + REVIEW_SLOTS.length) % REVIEW_SLOTS.length);
  };

  return (
    <Section
      id="community-reviews"
      tone="background"
      containerClassName="overflow-hidden pt-14 pb-16 md:pt-20 md:pb-24"
    >
      <div className="flex flex-col items-center text-center">
        <SectionHeading
          align="center"
          eyebrow="من مجتمع خوارزم"
          title="تجارب وآراء الناس"
        />
        <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
          لحظات وتجارب حقيقية من الناس اللي شاركونا رحلتهم — هنضيف صور الآراء هنا قريبًا.
        </p>
      </div>

      <div className="relative mx-auto mt-8 h-[310px] w-full max-w-5xl [perspective:1200px] sm:mt-12 sm:h-[390px]">
        {REVIEW_SLOTS.map((slot) => {
          const rawOffset = (slot - active + REVIEW_SLOTS.length) % REVIEW_SLOTS.length;
          const offset = rawOffset > Math.floor(REVIEW_SLOTS.length / 2)
            ? rawOffset - REVIEW_SLOTS.length
            : rawOffset;
          const visible = Math.abs(offset) <= 2;

          return (
            <div
              key={slot}
              aria-hidden={offset !== 0}
              className="absolute left-1/2 top-1/2 h-[220px] w-[min(72vw,430px)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-surface p-3 shadow-[0_24px_48px_rgba(15,31,69,0.12)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[300px] sm:p-4 motion-reduce:transition-none"
              style={{
                zIndex: 10 - Math.abs(offset),
                opacity: visible ? (offset === 0 ? 1 : 0.62) : 0,
                pointerEvents: offset === 0 ? "auto" : "none",
                transform: `translate(-50%, -50%) translateX(${offset * 42}%) translateZ(${offset === 0 ? 0 : -110 * Math.abs(offset)}px) rotateY(${offset * -24}deg) rotateZ(${offset * 2.2}deg) scale(${offset === 0 ? 1 : 1 - Math.abs(offset) * 0.09})`,
              }}
            >
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border-strong bg-sand/45 text-brand-ink">
                <span className="flex size-12 items-center justify-center rounded-full bg-surface text-muted shadow-sm">
                  <ImagePlus className="size-5" />
                </span>
                <span className="text-sm font-semibold">مساحة صورة رأي {slot + 1}</span>
                <span className="text-xs text-muted">أضف سكرين شوت هنا لاحقًا</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-1 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="الرأي السابق"
          className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-brand hover:bg-sand"
        >
          <ChevronRight className="size-5" />
        </button>
        <div className="flex items-center gap-2" aria-label={`الصورة ${active + 1} من ${REVIEW_SLOTS.length}`}>
          {REVIEW_SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setActive(slot)}
              aria-label={`عرض الصورة ${slot + 1}`}
              aria-current={active === slot ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${active === slot ? "w-7 bg-brand" : "w-2 bg-border-strong hover:bg-brand/70"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="الرأي التالي"
          className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-brand hover:bg-sand"
        >
          <ChevronLeft className="size-5" />
        </button>
      </div>
    </Section>
  );
}

export { CommunityReviews };
