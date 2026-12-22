import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useInView } from "@/hooks/use-in-view";
import { GSAP_EASE as E } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

/**
 * The hero "workshop" (STORY.md §4): three named cursors build a small site in a loop —
 * design, code, then a chatbot — and ship it. Sizes use `cqw` so the scene scales down to 320px.
 * Without animation (reduced motion) the markup already is the finished, static state.
 */

const STEPS = [
  { label: "نصمّم", note: "الواجهة والهوية" },
  { label: "نبرمج", note: "الكود والتشغيل" },
  { label: "نضيف ذكاء", note: "مساعد وأتمتة" },
] as const;

/** The code that "writes itself", tokenised by hand so keywords, calls and arguments read in different palette colours. */
const CODE = [
  <>
    <span className="text-brand">const</span> site = <span className="text-navy-muted">design</span>(<span className="text-gold-100">idea</span>)
  </>,
  <>
    site.<span className="text-navy-muted">add</span>(<span className="text-brand">&lt;Button /&gt;</span>)
  </>,
  <>
    <span className="text-brand">ship</span>(site)
  </>,
];

/** A role cursor: arrow + name tag. Starts hidden; the timeline moves it. */
function Cursor({ id, label, fill, tagClass }: { id: string; label: string; fill: string; tagClass: string }) {
  return (
    <div data-b={id} className="pointer-events-none absolute left-0 top-0 z-20 opacity-0">
      <svg viewBox="0 0 20 24" className="block w-[max(14px,3cqw)] drop-shadow-sm" aria-hidden>
        <path d="M2 1.5v17l4.6-4.2 3 7 3.2-1.4-3-6.8h6.2L2 1.5Z" fill={fill} stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
      <span
        className={`absolute left-[max(10px,2.2cqw)] top-[max(13px,3cqw)] whitespace-nowrap rounded-full px-[max(6px,1.2cqw)] py-[0.3cqw] font-heading text-[length:max(10px,1.7cqw)] font-bold leading-[1.5] ${tagClass}`}
      >
        {label}
      </span>
    </div>
  );
}

function BuildStage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const inView = useInView(rootRef, "80px");
  const inViewRef = useRef(false);
  const [box, setBox] = useState({ w: 0, h: 0 });

  // Rebuild the timeline only when the stage size really changes (cursor paths are in px).
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox((prev) => (Math.abs(prev.w - width) > 16 || Math.abs(prev.h - height) > 16 ? { w: width, h: height } : prev));
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    inViewRef.current = inView;
    tlRef.current?.paused(!inView);
  }, [inView]);

  useGSAP(
    () => {
      const root = rootRef.current;
      const canvas = canvasRef.current;
      if (!root || !canvas || box.w === 0) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const s = (name: string) => q(`[data-b="${name}"]`);
        const W = canvas.clientWidth;
        const H = canvas.clientHeight;
        const P = (x: number, y: number) => ({ x: (W * x) / 100, y: (H * y) / 100 });
        const dim = { opacity: 0.4 };

        gsap.set([s("cap0"), s("cap1"), s("cap2")], dim);

        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, defaults: { ease: E.out } });
        tl.set([s("group"), s("bar0"), s("bar1"), s("bar2")], { opacity: 1 }, 0).set(s("ring"), { opacity: 0, scale: 1 }, 0);

        /* — 1. نصمّم: header, headline, card that grows and shrinks — */
        tl.to(s("cap0"), { opacity: 1, duration: 0.24 }, 0)
          .fromTo(s("bar0"), { scaleX: 0 }, { scaleX: 1, duration: 6.4, ease: E.linear }, 0)
          .fromTo(s("cur1"), { ...P(97, 70), opacity: 0 }, { ...P(88, 6), opacity: 1, duration: 0.8, ease: E.inOut }, 0.2)
          .fromTo(s("hd"), { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0.9)
          .fromTo(s("logo"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.38, ease: E.pop }, 1.2)
          .fromTo(s("nav"), { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.24, stagger: 0.07 }, 1.35)
          .to(s("cur1"), { ...P(86, 25), duration: 0.5, ease: E.inOut }, 1.4)
          .fromTo(s("h1"), { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1.1, ease: "steps(14)" }, 1.9)
          .to(s("cur1"), { x: P(62, 0).x, duration: 1.1, ease: E.linear }, 1.9)
          .fromTo(s("sub"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, stagger: 0.12 }, 3.1)
          .to(s("cur1"), { ...P(40, 42), duration: 0.6, ease: E.inOut }, 3.0)
          .fromTo(s("card"), { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5 }, 3.5)
          .fromTo(s("sel"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 3.9)
          .to(s("cur1"), { ...P(6, 68), duration: 0.5, ease: E.inOut }, 3.9)
          .to(s("card"), { scale: 1.14, duration: 0.55, ease: E.inOut }, 4.5)
          .to(s("cur1"), { ...P(0.7, 74.4), duration: 0.55, ease: E.inOut }, 4.5)
          .to(s("card"), { scale: 0.86, duration: 0.55, ease: E.inOut }, 5.15)
          .to(s("cur1"), { ...P(11.3, 61.6), duration: 0.55, ease: E.inOut }, 5.15)
          .to(s("card"), { scale: 1, duration: 0.4, ease: E.inOut }, 5.8)
          .to(s("cur1"), { ...P(6, 68), duration: 0.4, ease: E.inOut }, 5.8)
          .to(s("sel"), { opacity: 0, duration: 0.2 }, 6.25)
          .to(s("cur1"), { opacity: 0, duration: 0.24 }, 6.3);

        /* — 2. نبرمج: code writes itself, the button is born and clicked — */
        tl.to(s("cap0"), dim, 6.4)
          .to(s("cap1"), { opacity: 1, duration: 0.24 }, 6.4)
          .fromTo(s("bar1"), { scaleX: 0 }, { scaleX: 1, duration: 3.8, ease: E.linear }, 6.4)
          .fromTo(s("cur2"), { ...P(98, 98), opacity: 0 }, { ...P(78, 80), opacity: 1, duration: 0.7, ease: E.inOut }, 6.5)
          .fromTo(s("code"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45 }, 6.8)
          .fromTo(s("cl"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.6, ease: "steps(12)", stagger: 0.55 }, 7.3)
          .to(s("cur2"), { ...P(85, 63), duration: 0.5, ease: E.inOut }, 8.9)
          .fromTo(s("btn"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: E.pop }, 9.0)
          .to(s("btn"), { scale: 0.94, duration: 0.08 }, 9.55)
          .to(s("btn"), { scale: 1, duration: 0.28, ease: E.pop }, 9.63)
          .set(s("ring"), { opacity: 0.7, scale: 1 }, 9.55)
          .to(s("ring"), { opacity: 0, scale: 1.45, duration: 0.5 }, 9.55)
          .to(s("code"), { opacity: 0, y: 18, duration: 0.3 }, 9.9)
          .to(s("cur2"), { opacity: 0, duration: 0.24 }, 9.9);

        /* — 3. نضيف ذكاء: launcher grows into a chatbot that answers, then shrinks back — */
        tl.to(s("cap1"), dim, 10.2)
          .to(s("cap2"), { opacity: 1, duration: 0.24 }, 10.2)
          .fromTo(s("bar2"), { scaleX: 0 }, { scaleX: 1, duration: 4.7, ease: E.linear }, 10.2)
          .fromTo(s("cur3"), { ...P(1, 100), opacity: 0 }, { ...P(7, 86), opacity: 1, duration: 0.6, ease: E.inOut }, 10.3)
          .fromTo(s("launch"), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.4, ease: E.pop }, 10.7)
          .to(s("launch"), { scale: 0.88, duration: 0.08 }, 11.2)
          .to(s("launch"), { opacity: 0, duration: 0.12 }, 11.3)
          .fromTo(s("chat"), { opacity: 0, scale: 0.12 }, { opacity: 1, scale: 1, duration: 0.55 }, 11.3)
          .to(s("cur3"), { ...P(34, 28), duration: 0.5, ease: E.inOut }, 11.5)
          .to(s("cur3"), { opacity: 0, duration: 0.24 }, 12.1)
          .fromTo(s("ub"), { opacity: 0, y: 8, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.3 }, 11.9)
          .fromTo(s("dots"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 12.5)
          .fromTo(s("dot"), { y: 0 }, { y: -3, duration: 0.2, stagger: 0.1, repeat: 3, yoyo: true }, 12.5)
          .to(s("dots"), { opacity: 0, duration: 0.12 }, 13.5)
          .fromTo(s("bb"), { opacity: 0, y: 8, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.3 }, 13.5)
          .to(s("chat"), { opacity: 0, scale: 0.12, duration: 0.4, ease: "power2.in" }, 14.6)
          .to(s("launch"), { opacity: 1, scale: 1, duration: 0.3, ease: E.pop }, 14.9);

        /* — 4. نطلق: shipped, hold, reset — */
        tl.fromTo(s("badge"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: E.pop }, 15.2)
          .to([s("group"), s("bar2"), s("badge")], { opacity: 0, duration: 0.5 }, 17.4)
          .to(s("cap2"), dim, 17.4);

        tl.paused(!inViewRef.current);
        tlRef.current = tl;
        return () => {
          tlRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [box.w, box.h], revertOnUpdate: true },
  );

  return (
    <figure
      ref={rootRef}
      role="img"
      aria-label="مشهد متحرّك: فريق خوارزم يصمّم موقعًا ويكتب كوده ثم يضيف إليه مساعد محادثة ذكيًا، حتى يُطلَق"
      className="w-full"
    >
      {/* Window: the navy frame is the studio's stage */}
      <div aria-hidden className="grain overflow-hidden rounded-thumbnail border border-navy-border bg-navy shadow-elevation-2 ring-1 ring-inset ring-white/5">
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="flex gap-1.5">
            <i className="size-2.5 rounded-full bg-navy-border" />
            <i className="size-2.5 rounded-full bg-navy-border" />
            <i className="size-2.5 rounded-full bg-navy-border" />
          </span>
          <span dir="ltr" className="mx-auto w-3/5 truncate rounded-control bg-navy-surface py-1 text-center font-mono text-xs text-navy-muted">
            your-project.app
          </span>
          <span className="w-10" />
        </div>

        <div
          ref={canvasRef}
          className="relative aspect-[16/10.5] w-full overflow-hidden bg-background"
          style={{ containerType: "inline-size" }}
        >
          {/* drafting grid: the surface a designer works on */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage: "radial-gradient(circle, var(--color-border-strong) 0.9px, transparent 1.3px)",
              backgroundSize: "3.4cqw 3.4cqw",
              backgroundPosition: "1.7cqw 1.7cqw",
              maskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%)",
            }}
          />
          <div data-b="group" className="absolute inset-0">
            {/* header */}
            <div data-b="hd" className="absolute inset-x-0 top-0 h-[11%] border-b border-border bg-surface" style={{ transformOrigin: "100% 50%" }}>
              <div className="absolute inset-y-0 right-[4%] flex items-center">
                <div data-b="logo" className="flex items-center gap-[1cqw]">
                  <span className="size-[3cqw] rounded-[0.6cqw] bg-brand" />
                  <span className="font-heading text-[length:2cqw] font-bold text-foreground">مشروعك</span>
                </div>
              </div>
              <div className="absolute inset-y-0 left-[4%] flex items-center gap-[2.4cqw]">
                {["الرئيسية", "خدماتنا", "تواصل"].map((item) => (
                  <span key={item} data-b="nav" className="font-heading text-[length:1.6cqw] font-medium text-muted">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* headline + skeleton sub lines + button */}
            <div className="absolute right-[5%] top-[21%] w-[46%]">
              <div data-b="h1" className="font-heading text-[length:4.6cqw] leading-[1.35] font-bold text-foreground">
                فكرتك، بشكل يخصّها
              </div>
            </div>
            <span data-b="sub" className="absolute right-[5%] top-[44%] h-[2.6%] w-[40%] rounded-full bg-border-strong" style={{ transformOrigin: "100% 50%" }} />
            <span data-b="sub" className="absolute right-[5%] top-[49%] h-[2.6%] w-[30%] rounded-full bg-border-strong" style={{ transformOrigin: "100% 50%" }} />
            <span data-b="ring" className="absolute right-[5%] top-[58%] h-[9%] w-[22%] rounded-control border-2 border-action-blue opacity-0" />
            <div
              data-b="btn"
              className="absolute right-[5%] top-[58%] flex h-[9%] w-[22%] items-center justify-center rounded-control bg-brand font-heading text-[length:1.9cqw] font-bold text-brand-foreground shadow-[inset_0_0.15cqw_0_rgba(255,255,255,0.5),0_0.6cqw_1.2cqw_-0.4cqw_rgba(15,31,69,0.35)]"
            >
              ابدأ دلوقتي
            </div>

            {/* image card with selection handles */}
            <div data-b="card" className="absolute left-[6%] top-[22%] h-[46%] w-[38%]" style={{ transformOrigin: "100% 0" }}>
              <div className="absolute inset-0 overflow-hidden rounded-[1.4cqw] border border-border bg-gold-100">
                <span className="absolute right-[10%] top-[10%] size-[11cqw] rounded-full border border-brand/50" />
                <span className="absolute right-[12%] top-[13%] size-[8.6cqw] rounded-full border border-brand/70" />
                <span className="absolute right-[14%] top-[16%] size-[7cqw] rounded-full bg-brand shadow-[inset_-0.6cqw_-0.6cqw_0_rgba(15,31,69,0.12),inset_0.5cqw_0.5cqw_0_rgba(255,255,255,0.45)]" />
                <span className="absolute left-[12%] top-[14%] size-[0.7cqw] rotate-45 bg-brand" />
                <span className="absolute left-[24%] top-[26%] size-[0.5cqw] rotate-45 bg-navy-400" />
                <span className="absolute left-[8%] top-[34%] size-[0.5cqw] rotate-45 bg-brand" />
                <span className="absolute -bottom-[14%] -left-[6%] h-[50%] w-[64%] rounded-[50%] bg-navy-400" />
                <span className="absolute -bottom-[22%] -right-[8%] h-[56%] w-[70%] rounded-[50%] bg-navy-500" />
                <span className="absolute inset-0 bg-gradient-to-br from-white/35 via-transparent to-transparent" />
              </div>
              <div aria-hidden className="absolute inset-x-0 top-full mt-[1.4cqw] flex items-center gap-[0.8cqw]">
                {["bg-brand", "bg-navy", "bg-action-blue", "bg-gold-100", "bg-navy-400"].map((swatch) => (
                  <i key={swatch} className={`block size-[2cqw] rounded-full border border-surface shadow-elevation-1 ${swatch}`} />
                ))}
                <span dir="ltr" className="ms-auto font-mono text-[length:1.3cqw] text-muted">
                  Aa · 24
                </span>
              </div>
              <div data-b="sel" className="absolute -inset-px border-2 border-action-blue opacity-0">
                {["-left-[0.9cqw] -top-[0.9cqw]", "-right-[0.9cqw] -top-[0.9cqw]", "-bottom-[0.9cqw] -left-[0.9cqw]", "-bottom-[0.9cqw] -right-[0.9cqw]"].map((pos) => (
                  <i key={pos} className={`absolute size-[1.8cqw] border-2 border-action-blue bg-surface ${pos}`} />
                ))}
              </div>
            </div>

            {/* code window */}
            <div
              data-b="code"
              dir="ltr"
              className="absolute bottom-[5%] right-[4%] w-[52%] rounded-[1.2cqw] border border-navy-border bg-navy px-[2cqw] pb-[1.8cqw] pt-[1.4cqw] opacity-0 shadow-elevation-2"
            >
              <span className="mb-[1cqw] flex gap-[0.7cqw]">
                <i className="size-[1cqw] rounded-full bg-brand" />
                <i className="size-[1cqw] rounded-full bg-navy-400" />
                <i className="size-[1cqw] rounded-full bg-navy-400" />
              </span>
              {CODE.map((line, index) => (
                <div key={index} data-b="cl" className="whitespace-nowrap font-mono text-[length:1.7cqw] leading-[1.9] text-navy-foreground">
                  <span className="me-[1.4cqw] inline-block w-[1.4cqw] text-end text-navy-muted">{index + 1}</span>
                  {line}
                </div>
              ))}
            </div>

            {/* chatbot: launcher + panel */}
            <div
              data-b="launch"
              className="absolute bottom-[5%] left-[4%] flex size-[8cqw] items-center justify-center rounded-full bg-navy shadow-elevation-1"
            >
              <span className="relative flex h-[3.8cqw] w-[4.6cqw] items-center justify-center gap-[0.8cqw] rounded-[1.2cqw] border border-navy-400 bg-navy-surface">
                <i className="block size-[0.8cqw] rounded-full bg-brand" />
                <i className="block size-[0.8cqw] rounded-full bg-brand" />
                <i className="absolute -top-[1cqw] left-1/2 block h-[1cqw] w-px bg-navy-400" />
                <i className="absolute -top-[1.5cqw] left-1/2 block size-[0.7cqw] -translate-x-1/2 rounded-full bg-brand" />
              </span>
            </div>
            <div
              data-b="chat"
              className="absolute bottom-[4%] left-[4%] h-[54%] w-[36%] overflow-hidden rounded-[1.6cqw] border border-border bg-surface opacity-0 shadow-elevation-2"
              style={{ transformOrigin: "0 100%" }}
            >
              <div className="flex h-[14%] items-center gap-[1cqw] bg-navy px-[2cqw] font-heading text-[length:1.7cqw] font-bold text-navy-foreground">
                <span className="relative grid size-[3cqw] place-items-center rounded-full bg-brand">
                  <i className="block size-[1cqw] rounded-full bg-navy" />
                  <i className="absolute -bottom-px -left-px block size-[0.9cqw] rounded-full border border-navy bg-success" />
                </span>
                مساعد مشروعك
              </div>
              <div aria-hidden className="absolute inset-x-[4%] bottom-[4%] z-10 flex h-[11%] items-center justify-between rounded-full border border-border bg-background px-[1.4cqw]">
                <i className="block h-[0.6cqw] w-[40%] rounded-full bg-border-strong" />
                <i className="block size-[2.2cqw] rounded-full bg-brand" />
              </div>
              <div className="relative h-[86%]">
                <div data-b="ub" className="absolute right-[5%] top-[8%] rounded-[1.2cqw] bg-gold-100 px-[1.8cqw] py-[1cqw] font-heading text-[length:1.7cqw] text-foreground opacity-0" style={{ transformOrigin: "100% 0" }}>
                  عايز أحجز موعد
                </div>
                <div data-b="dots" className="absolute left-[5%] top-[38%] flex gap-[0.7cqw] rounded-[1.2cqw] bg-sand px-[1.6cqw] py-[1.3cqw] opacity-0">
                  {[0, 1, 2].map((i) => (
                    <i key={i} data-b="dot" className="block size-[0.9cqw] rounded-full bg-navy-400" />
                  ))}
                </div>
                <div data-b="bb" className="absolute left-[5%] top-[38%] rounded-[1.2cqw] bg-sand px-[1.8cqw] py-[1cqw] font-heading text-[length:1.7cqw] text-foreground opacity-0" style={{ transformOrigin: "0 0" }}>
                  أكيد. تحب أنهي يوم؟
                </div>
              </div>
            </div>
          </div>

          {/* shipped badge stays visible when the scene is static */}
          <span
            data-b="badge"
            className="absolute left-[4%] top-[14%] flex items-center gap-[0.8cqw] rounded-full bg-success-bg px-[1.8cqw] py-[0.7cqw] font-heading text-[length:1.6cqw] font-bold text-foreground"
          >
            <svg viewBox="0 0 12 12" className="size-[1.8cqw]" aria-hidden>
              <circle cx="6" cy="6" r="6" className="fill-success" />
              <path d="M3.2 6.2l1.9 1.9 3.7-4" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            تم الإطلاق
          </span>

          <Cursor id="cur1" label="تصميم" fill="#E5B65C" tagClass="bg-brand text-brand-foreground" />
          <Cursor id="cur2" label="كود" fill="#1568D1" tagClass="bg-action-blue text-navy-foreground" />
          <Cursor id="cur3" label="ذكاء اصطناعي" fill="#0F1F45" tagClass="bg-navy text-brand" />
        </div>
      </div>

      {/* The three verbs: the active one lights up with the scene */}
      <ol className="mt-5 grid grid-cols-3 gap-4">
        {STEPS.map((step, index) => (
          <li key={step.label} data-b={`cap${index}`}>
            <span className="relative block h-0.5 overflow-hidden rounded-full bg-border">
              <span data-b={`bar${index}`} className="absolute inset-0 origin-right bg-brand-ink" />
            </span>
            <span className="mt-3 block font-heading text-base font-bold text-foreground md:text-lg">{step.label}</span>
            <span className="block text-sm leading-6 text-muted">{step.note}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export { BuildStage };
