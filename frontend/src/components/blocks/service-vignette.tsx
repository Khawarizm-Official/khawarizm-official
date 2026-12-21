import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useInView } from "@/hooks/use-in-view";
import { GSAP_EASE as E } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

type Selector = (name: string) => Element[];

/**
 * One small looping scene per service, in the language of the hero stage (STORY.md §4):
 * the markup is the finished state (used as-is under reduced motion) and the timeline builds it.
 * Plays only while on screen.
 */
function Scene({ label, build, children }: { label: string; build: (s: Selector) => gsap.core.Timeline; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const inView = useInView(ref, "60px");
  const inViewRef = useRef(false);

  useEffect(() => {
    inViewRef.current = inView;
    tlRef.current?.paused(!inView);
  }, [inView]);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const tl = build((name) => q(`[data-v="${name}"]`));
        tl.paused(!inViewRef.current);
        tlRef.current = tl;
        return () => {
          tlRef.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-thumbnail border border-navy-border bg-navy grain shadow-elevation-2"
      style={{ containerType: "inline-size" }}
    >
      {children}
    </div>
  );
}

const loop = () => gsap.timeline({ repeat: -1, repeatDelay: 0.6, defaults: { ease: E.out } });
const fade = (s: Selector, at: number, tl: gsap.core.Timeline) => tl.to(s("all"), { opacity: 0, duration: 0.4 }, at).set(s("all"), { opacity: 1 }, 0);

/** مواقع: a page wireframe builds itself. */
function WebScene() {
  return (
    <Scene
      label="رسم متحرّك: صفحة موقع بتتبني من الهيدر للعنوان للصورة للزر"
      build={(s) => {
        const tl = loop();
        tl.fromTo(s("hd"), { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0.2)
          .fromTo(s("t"), { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0.8)
          .fromTo(s("l"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, stagger: 0.12 }, 1.2)
          .fromTo(s("img"), { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5 }, 1.6)
          .fromTo(s("btn"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: E.pop }, 2.3);
        return fade(s, 5, tl);
      }}
    >
      <div data-v="all" className="absolute inset-[7%] overflow-hidden rounded-[2cqw] bg-surface">
        <span data-v="hd" className="absolute inset-x-0 top-0 h-[13%] border-b border-border bg-surface" style={{ transformOrigin: "100% 50%" }}>
          <i className="absolute right-[5%] top-1/2 size-[4cqw] -translate-y-1/2 rounded-[1cqw] bg-brand" />
        </span>
        <span data-v="t" className="absolute right-[7%] top-[24%] h-[7%] w-[44%] rounded-full bg-navy" style={{ transformOrigin: "100% 50%" }} />
        <span data-v="l" className="absolute right-[7%] top-[38%] h-[4%] w-[40%] rounded-full bg-border-strong" style={{ transformOrigin: "100% 50%" }} />
        <span data-v="l" className="absolute right-[7%] top-[46%] h-[4%] w-[28%] rounded-full bg-border-strong" style={{ transformOrigin: "100% 50%" }} />
        <span data-v="btn" className="absolute right-[7%] top-[60%] h-[11%] w-[24%] rounded-[1.2cqw] bg-brand" />
        <span data-v="img" className="absolute bottom-[10%] left-[6%] top-[24%] w-[34%] overflow-hidden rounded-[1.6cqw] bg-gold-100">
          <i className="absolute right-[16%] top-[14%] size-[7cqw] rounded-full bg-brand" />
          <i className="absolute -bottom-[20%] -left-[10%] h-[50%] w-[80%] rounded-[50%] bg-navy-400" />
        </span>
      </div>
    </Scene>
  );
}

/** تطبيقات: a dashboard fills with numbers, a chart and a checked list. */
function AppScene() {
  return (
    <Scene
      label="رسم متحرّك: شاشة تطبيق فيها أرقام ورسم بياني وقائمة مهام بتتعلّم"
      build={(s) => {
        const tl = loop();
        tl.fromTo(s("tile"), { opacity: 0, y: 8, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, stagger: 0.1 }, 0.2)
          .fromTo(s("bar"), { scaleY: 0 }, { scaleY: 1, duration: 0.5, stagger: 0.07 }, 0.9)
          .fromTo(s("row"), { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.12 }, 1.6)
          .fromTo(s("tick"), { scale: 0 }, { scale: 1, duration: 0.3, ease: E.pop, stagger: 0.25 }, 2.2);
        return fade(s, 5, tl);
      }}
    >
      <div data-v="all" className="absolute inset-[7%] overflow-hidden rounded-[2cqw] bg-surface">
        <span className="absolute inset-x-0 top-0 h-[11%] border-b border-border" />
        <div className="absolute inset-x-[6%] top-[17%] grid grid-cols-3 gap-[2cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} data-v="tile" className="block h-[13cqw] rounded-[1.4cqw] bg-sand">
              <i className="m-[2cqw] block h-[1.2cqw] w-[40%] rounded-full bg-border-strong" />
              <i className="mx-[2cqw] block h-[3cqw] w-[60%] rounded-full bg-navy" />
            </span>
          ))}
        </div>
        <div className="absolute bottom-[10%] right-[6%] flex h-[30%] w-[44%] items-end gap-[1.6cqw]">
          {[40, 68, 52, 86, 62, 100].map((h, i) => (
            <i key={i} data-v="bar" className="block flex-1 rounded-t-[0.8cqw] bg-brand" style={{ height: `${h}%`, transformOrigin: "50% 100%" }} />
          ))}
        </div>
        <div className="absolute bottom-[10%] left-[6%] grid w-[38%] gap-[2cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} data-v="row" className="flex items-center gap-[1.6cqw]">
              <i data-v="tick" className="block size-[3.2cqw] rounded-full bg-success" />
              <i className="block h-[1.6cqw] flex-1 rounded-full bg-border-strong" />
            </span>
          ))}
        </div>
      </div>
    </Scene>
  );
}

/** AI Integrations: an assistant answers inside an existing product. */
function ChatScene() {
  return (
    <Scene
      label="رسم متحرّك: مساعد محادثة جوه منتج بيرد على سؤال عميل"
      build={(s) => {
        const tl = loop();
        tl.fromTo(s("u"), { opacity: 0, y: 8, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.3 }, 0.4)
          .fromTo(s("dots"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 1.1)
          .fromTo(s("dot"), { y: 0 }, { y: -3, duration: 0.2, stagger: 0.1, repeat: 3, yoyo: true }, 1.1)
          .to(s("dots"), { opacity: 0, duration: 0.12 }, 2.1)
          .fromTo(s("b"), { opacity: 0, y: 8, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.3 }, 2.1)
          .fromTo(s("src"), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.12 }, 2.7);
        return fade(s, 5, tl);
      }}
    >
      <div data-v="all" className="absolute inset-[7%] overflow-hidden rounded-[2cqw] bg-navy-surface">
        {[18, 30, 42].map((top) => (
          <i key={top} className="absolute right-[6%] block h-[3%] w-[34%] rounded-full bg-navy-border" style={{ top: `${top}%` }} />
        ))}
        <div className="absolute bottom-[16%] left-[5%] top-[8%] w-[56%] overflow-hidden rounded-[2cqw] bg-surface">
          <span className="block h-[13%] bg-navy" />
          <span data-v="u" className="absolute right-[6%] top-[22%] rounded-[1.6cqw] bg-gold-100 px-[3cqw] py-[1.6cqw] font-heading text-[length:2.8cqw] text-foreground" style={{ transformOrigin: "100% 0" }}>
            ملخّص المستند ده
          </span>
          <span data-v="dots" className="absolute left-[6%] top-[42%] flex gap-[1cqw] rounded-[1.6cqw] bg-sand px-[2.4cqw] py-[2cqw]">
            {[0, 1, 2].map((i) => (
              <i key={i} data-v="dot" className="block size-[1.4cqw] rounded-full bg-navy-400" />
            ))}
          </span>
          <span data-v="b" className="absolute left-[6%] top-[42%] rounded-[1.6cqw] bg-sand px-[3cqw] py-[1.6cqw] font-heading text-[length:2.8cqw] text-foreground" style={{ transformOrigin: "0 0" }}>
            ٣ نقاط أساسية
          </span>
          <span data-v="src" className="absolute bottom-[16%] left-[6%] h-[2.4cqw] w-[40%] rounded-full bg-border-strong" />
          <span data-v="src" className="absolute bottom-[9%] left-[6%] h-[2.4cqw] w-[28%] rounded-full bg-border-strong" />
        </div>
      </div>
    </Scene>
  );
}

/** AI Automations: a task moves through connected steps by itself. */
function FlowScene() {
  const nodes = ["رسالة", "ذكاء اصطناعي", "تقرير"];
  return (
    <Scene
      label="رسم متحرّك: مهمة بتنتقل لوحدها من رسالة لمعالجة بالذكاء الاصطناعي لتقرير جاهز"
      build={(s) => {
        const tl = loop();
        tl.set(s("node"), { backgroundColor: "#172B5A", color: "#FFFFFF" }, 0)
          .fromTo(s("node"), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.35, stagger: 0.15 }, 0.2)
          .to(s("node")[0], { backgroundColor: "#E5B65C", color: "#0F1F45", duration: 0.2 }, 0.9)
          .fromTo(s("link")[0], { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: E.inOut }, 1.1)
          .to(s("node")[1], { backgroundColor: "#E5B65C", color: "#0F1F45", duration: 0.2 }, 1.8)
          .fromTo(s("link")[1], { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: E.inOut }, 2.1)
          .to(s("node")[2], { backgroundColor: "#E5B65C", color: "#0F1F45", duration: 0.2 }, 2.8)
          .fromTo(s("done"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: E.pop }, 3.1);
        return fade(s, 5.2, tl);
      }}
    >
      <div data-v="all" className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex w-[84%] items-center justify-between">
          {[0, 1].map((i) => (
            <span key={i} aria-hidden className="absolute top-1/2 h-[0.7cqw] bg-navy-border" style={{ right: `${20 + i * 32}cqw`, width: "12cqw", transform: "translateY(-50%)" }}>
              <i data-v="link" className="absolute inset-0 block bg-brand" style={{ transformOrigin: "100% 50%" }} />
            </span>
          ))}
          {nodes.map((label) => (
            <span
              key={label}
              data-v="node"
              className="relative z-10 flex h-[16cqw] w-[20cqw] items-center justify-center rounded-[2cqw] border border-navy-border bg-brand px-[1cqw] text-center font-heading text-[length:2.8cqw] leading-tight font-bold text-brand-foreground"
            >
              {label}
            </span>
          ))}
        </div>
        <span data-v="done" className="absolute bottom-[12%] right-1/2 translate-x-1/2 rounded-full bg-success-bg px-[3cqw] py-[1.2cqw] font-heading text-[length:2.6cqw] font-bold text-foreground">
          اتعمل لوحده
        </span>
      </div>
    </Scene>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  web: WebScene,
  apps: AppScene,
  "ai-integrations": ChatScene,
  "ai-automations": FlowScene,
};

/** The scene for a service id, or nothing if that service has none. */
function ServiceVignette({ id, className }: { id: string; className?: string }) {
  const Vignette = SCENES[id];
  if (!Vignette) return null;
  return (
    <div className={className}>
      <Vignette />
    </div>
  );
}

export { ServiceVignette };
