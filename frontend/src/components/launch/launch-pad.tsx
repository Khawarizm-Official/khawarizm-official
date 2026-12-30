import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { RouteLink } from "@/components/ui";
import { cn } from "@/lib/utils";
import { AiSat, AutoSat, Booster, Core, NAVY_300, Nose, SiteSat, Star, System, SystemSat } from "./parts";
import { CORE_AT, LAUNCH_STAGES, ORBIT } from "./stages";

gsap.registerPlugin(useGSAP);

const PARTS = [<Booster key="b" />, <Core key="c" />, <System key="s" />, <Nose key="n" />];
const SATS = [<AutoSat key="a" />, <AiSat key="ai" />, <SystemSat key="sy" />, <SiteSat key="w" />];
const SKY = [[40, 60], [120, 30], [215, 88], [420, 40], [520, 96], [566, 220], [36, 300], [74, 190], [500, 330], [250, 22], [350, 120], [560, 420]];
const ARABIC = ["٣", "٢", "١"];

/**
 * The hero's signature moment: the four services dock as the stages of a vehicle, count down,
 * lift off, and open in orbit as four working products wired to one core.
 */
function LaunchPad({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline>(null);
  const visible = useRef(true);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [docked, setDocked] = useState(0);
  const [count, setCount] = useState("");
  const [launched, setLaunched] = useState(false);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const media = gsap.matchMedia();

      media.add({ motion: "(prefers-reduced-motion: no-preference)", still: "(prefers-reduced-motion: reduce)" }, (context) => {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3, defaults: { ease: "power3.out" } });
        timeline.current = tl;

        // loops inside the loop: star, gears, flames
        gsap.to(q(".gear"), { rotation: 360, duration: 3, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
        gsap.to(q(".gear-b"), { rotation: -360, duration: 2.2, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
        gsap.to(q(".core-star"), { rotation: 360, duration: 9, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
        gsap.to(q(".flame"), { scaleY: 0.65, duration: 0.11, yoyo: true, repeat: -1, stagger: 0.04, transformOrigin: "50% 0%" });
        gsap.to(q(".twinkle"), { opacity: 0.25, duration: 1.1, yoyo: true, repeat: -1, stagger: { each: 0.23, from: "random" } });

        tl.set(q(".vehicle, .pad"), { x: 0, y: 0, opacity: 1 })
          .set(q(".part"), { x: (i) => (i % 2 ? -380 : 380), opacity: 0 })
          .set(q(".flames, .smoke, .orbit, .banner"), { opacity: 0 })
          .set(q(".arm"), { scaleX: 1, transformOrigin: "0% 50%" })
          .set(q(".sat"), { x: (i) => CORE_AT.x - ORBIT[i].x, y: (i) => CORE_AT.y - ORBIT[i].y, scale: 0, transformOrigin: "50% 50%" })
          .set(q(".wire"), { strokeDashoffset: 1 })
          .set(q(".core-hub"), { scale: 0, transformOrigin: "50% 50%" })
          .call(() => { setDocked(0); setCount(""); setLaunched(false); });

        // 1. the four stages dock, bottom first
        LAUNCH_STAGES.forEach((stage, i) => {
          tl.to(q(`.part-${stage.part}`), { x: 0, opacity: 1, duration: 0.65, ease: "back.out(1.3)" }, 0.3 + i * 0.75)
            .call(() => setDocked(i + 1), [], 0.3 + i * 0.75 + 0.3)
            .fromTo(q(".vehicle"), { y: 0 }, { y: 5, duration: 0.09, yoyo: true, repeat: 1, immediateRender: false }, 0.3 + i * 0.75 + 0.55);
        });

        // 2. countdown
        tl.to(q(".arm"), { scaleX: 0.15, duration: 0.6 }, 3.5);
        ARABIC.forEach((n, i) => tl.call(() => setCount(n), [], 3.6 + i * 0.65));
        tl.call(() => setCount(""), [], 5.55);

        // 3. ignition and lift-off
        tl.to(q(".flames, .smoke"), { opacity: 1, duration: 0.15 }, 5.5)
          .fromTo(q(".puff"), { scale: 0.2, opacity: 1 }, { scale: 1.6, opacity: 0, duration: 1.6, stagger: 0.1, transformOrigin: "50% 50%", immediateRender: false }, 5.5)
          .fromTo(q(".vehicle"), { x: 0 }, { x: 3, duration: 0.05, yoyo: true, repeat: 13, ease: "none", immediateRender: false }, 5.5)
          .to(q(".vehicle"), { y: -760, duration: 1.7, ease: "power2.in" }, 6.2)
          .to(q(".pad"), { y: 190, opacity: 0, duration: 1.4, ease: "power2.in" }, 6.4)
          .fromTo(q(".streak"), { y: -120, opacity: 0 }, { y: 420, opacity: 1, duration: 0.75, ease: "none", stagger: 0.09, repeat: 1, immediateRender: false }, 6.4)
          .to(q(".streak"), { opacity: 0, duration: 0.2 }, 8.35);

        // 4. orbit: the stages open into working products
        tl.to(q(".orbit"), { opacity: 1, duration: 0.2 }, 7.9)
          .call(() => setLaunched(true), [], 7.9)
          .to(q(".core-hub"), { scale: 1, duration: 0.55, ease: "back.out(2)" }, 7.9)
          .to(q(".sat"), { x: 0, y: 0, scale: 1, duration: 0.8, stagger: 0.14, ease: "back.out(1.2)" }, 8.25)
          .to(q(".wire"), { strokeDashoffset: 0, duration: 0.6, stagger: 0.14, ease: "power1.inOut" }, 8.6)
          .fromTo(q(".s-line, .s-btn, .s-img"), { scale: 0, transformOrigin: "100% 50%" }, { scale: 1, duration: 0.35, stagger: 0.1, immediateRender: false }, 9.1)
          .fromTo(q(".s-bar"), { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.6, stagger: 0.12, immediateRender: false }, 9.2)
          .fromTo(q(".s-ask"), { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, 9.3)
          .fromTo(q(".s-answer"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, immediateRender: false }, 10.2)
          .fromTo(q(".s-check"), { opacity: 0, scale: 0, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(3)", immediateRender: false }, 10.4);
        ORBIT.forEach((point, i) => {
          tl.fromTo(q(`.pulse-${i}`), { x: 0, y: 0, opacity: 1 }, { x: point.x - CORE_AT.x, y: point.y - CORE_AT.y, opacity: 0.2, duration: 0.8, repeat: 2, ease: "none", immediateRender: false }, 10.6 + i * 0.12);
        });
        tl.to(q(".banner"), { opacity: 1, duration: 0.3 }, 10.4)
          .fromTo(q(".sat-float"), { y: 0 }, { y: -8, duration: 1.3, yoyo: true, repeat: 1, ease: "sine.inOut", stagger: 0.2, immediateRender: false }, 10.2)
          .to(q(".orbit, .banner"), { opacity: 0, duration: 0.6 }, 13.8)
          .set({}, {}, 14.5);

        if (context.conditions?.still) {
          tl.pause(12.6);
          setLaunched(true);
          setDocked(4);
          setPaused(true);
          pausedRef.current = true;
          gsap.globalTimeline.getChildren(false, true, false).forEach((t) => t.repeat() === -1 && t !== tl && t.pause());
        }
      });

      return () => media.revert();
    },
    { scope: root },
  );

  // Stop working while the scene is off screen.
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (!entry.isIntersecting) timeline.current?.pause();
      else if (!pausedRef.current) timeline.current?.resume();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    if (pausedRef.current) timeline.current?.pause();
    else timeline.current?.resume();
  };

  const replay = () => {
    pausedRef.current = false;
    setPaused(false);
    timeline.current?.restart();
  };

  return (
    <div ref={root} className={cn("min-w-0", className)}>
      <div className="relative mx-auto aspect-[600/640] w-full max-w-[640px]">
        <svg viewBox="0 0 600 640" className="absolute inset-0 size-full overflow-hidden lg:overflow-visible" aria-hidden focusable="false" direction="ltr">
          {SKY.map(([x, y], i) => (
            <Star key={i} cx={x} cy={y} r={i % 3 === 0 ? 6 : 3.5} fill={i % 3 === 0 ? "#e5b65c" : NAVY_300} className="twinkle" />
          ))}
          {[90, 210, 330, 440, 520].map((x, i) => (
            <rect key={x} className="streak" x={x} y={40 + (i % 2) * 90} width="4" height="70" rx="2" fill={NAVY_300} opacity="0" />
          ))}

          <g transform="translate(310 592) scale(1.18) translate(-310 -592)">
          <g className="pad">
            {/* launch tower */}
            <path d="M150 592V200M188 592V200M150 560l38-40-38-40 38-40-38-40 38-40-38-40 38-40-38-40 38-40M140 200h58" fill="none" stroke="#35508f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <rect className="arm" x="188" y="330" width="68" height="12" rx="4" fill="#e5b65c" />
            <Star cx={169} cy={182} r={13} />
            <rect x="200" y="568" width="220" height="24" rx="8" fill="#35508f" />
            <path d="M40 592h520" stroke="#223a74" strokeWidth="5" strokeLinecap="round" />
            <path d="M70 620h90M230 620h160M470 620h60" stroke="#223a74" strokeWidth="5" strokeLinecap="round" />
          </g>

          <g className="smoke" opacity="0">
            {[[236, 574, 26], [384, 574, 30], [196, 588, 20], [428, 586, 22], [310, 592, 34]].map(([cx, cy, r]) => (
              <circle key={cx} className="puff" cx={cx} cy={cy} r={r} fill="#ffffff" />
            ))}
          </g>

          <g className="vehicle">
            <g className="flames" opacity="0">
              <path className="flame" d="M268 566h36l-18 72z" fill="#e5b65c" />
              <path className="flame" d="M316 566h36l-18 72z" fill="#e5b65c" />
              <path className="flame" d="M277 566h18l-9 40z" fill="#fbedc4" />
              <path className="flame" d="M325 566h18l-9 40z" fill="#fbedc4" />
            </g>
            {LAUNCH_STAGES.map((stage, i) => (
              <g key={stage.part} className={`part part-${stage.part}`}>{PARTS[i]}</g>
            ))}
          </g>

          </g>

          <g className="orbit" opacity="0">
            <circle cx={CORE_AT.x} cy={CORE_AT.y} r="232" fill="none" stroke="#223a74" strokeWidth="3" strokeDasharray="3 12" strokeLinecap="round" />
            {ORBIT.map((point) => (
              <line key={`${point.x}-${point.y}`} className="wire" x1={CORE_AT.x} y1={CORE_AT.y} x2={point.x} y2={point.y} stroke="#e5b65c" strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray="1" />
            ))}
            {ORBIT.map((_, i) => (
              <circle key={i} className={`pulse-${i}`} cx={CORE_AT.x} cy={CORE_AT.y} r="7" fill="#ffffff" />
            ))}
            <g className="core-hub">
              <circle cx={CORE_AT.x} cy={CORE_AT.y} r="62" fill="#172b5a" stroke="#e5b65c" strokeWidth="4" />
              <Star cx={CORE_AT.x} cy={CORE_AT.y} r={36} className="core-star" />
              <circle cx={CORE_AT.x} cy={CORE_AT.y} r="10" fill="#0f1f45" />
            </g>
            {ORBIT.map((point, i) => (
              <g key={i} transform={`translate(${point.x} ${point.y})`}>
                <g className="sat">
                  <g className="sat-float">{SATS[i]}</g>
                </g>
              </g>
            ))}
          </g>
        </svg>

        {count && (
          <span key={count} aria-hidden className="launch-count pointer-events-none absolute top-[30%] right-[6%] font-display text-[clamp(4rem,11vw,8rem)] leading-none font-black text-brand">
            {count}
          </span>
        )}
        <p aria-hidden className="banner absolute inset-x-0 bottom-0 mx-auto w-fit rounded-pill bg-brand px-5 py-1.5 font-heading text-sm font-extrabold text-navy opacity-0 sm:text-lg">
          مشروعك اتطلق
        </p>
        <p className="sr-only">
          رسم متحرّك: المواقع والأنظمة والذكاء الاصطناعي والأتمتة بتتركّب كمراحل صاروخ، وبعد العد التنازلي بينطلق، وكل مرحلة بتتحوّل لمنتج شغّال متوصّل بمركز واحد.
        </p>
      </div>

      <div className="mt-5 flex items-center gap-2">
        <ul className="grid min-w-0 flex-1 grid-cols-2 gap-2 sm:grid-cols-4">
          {[...LAUNCH_STAGES].reverse().map((stage) => {
            const order = LAUNCH_STAGES.findIndex((s) => s.id === stage.id);
            const on = docked > order;
            return (
              <li key={stage.id}>
                <RouteLink
                  href={`/#${stage.id}`}
                  className={cn(
                    "flex min-h-12 flex-col justify-center rounded-[14px] border-2 px-3 py-1.5 text-center transition-colors duration-300",
                    on ? "border-brand bg-navy-surface text-navy-foreground" : "border-navy-border text-navy-muted",
                    "hover:border-surface hover:bg-surface hover:text-navy",
                  )}
                >
                  <span className="font-heading text-sm font-extrabold">{stage.label}</span>
                  <span className={cn("text-[11px] leading-4", launched ? "opacity-90" : "opacity-60")}>{launched ? stage.orbit : "مرحلة " + (order + 1).toLocaleString("ar-EG")}</span>
                </RouteLink>
              </li>
            );
          })}
        </ul>
        <div className="flex flex-col gap-1.5 sm:flex-row">
          <button type="button" onClick={toggle} aria-label={paused ? "شغّل الحركة" : "وقّف الحركة"} className="grid size-11 place-items-center rounded-[14px] border-2 border-navy-border text-navy-foreground hover:border-brand hover:text-brand">
            {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
          </button>
          <button type="button" onClick={replay} aria-label="أطلق من الأول" className="grid size-11 place-items-center rounded-[14px] border-2 border-navy-border text-navy-foreground hover:border-brand hover:text-brand">
            <RotateCcw aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export { LaunchPad };
