import type { CSSProperties } from "react";
import { Art } from "@/components/art";
import { cn } from "@/lib/utils";
import { DEFAULT_ANIM, type Block, type Tone } from "./spec";

/** Palette classes (static strings so Tailwind keeps them). Only official colours. */
const FILL: Record<Tone, string> = {
  paper: "bg-surface",
  cream: "bg-background",
  sand: "bg-sand",
  navy: "bg-navy",
  navy2: "bg-navy-surface",
  gold: "bg-brand",
  goldSoft: "bg-gold-100",
  blue: "bg-action-blue",
  blueSoft: "bg-blue-soft",
  green: "bg-success",
  greenSoft: "bg-success-bg",
  line: "bg-border-strong",
  lineNavy: "bg-navy-400",
  ink: "bg-navy",
  muted: "bg-muted",
  white: "bg-white",
  navyMuted: "bg-navy-300",
  goldInk: "bg-brand-ink",
};

const INK_TEXT: Record<Tone, string> = {
  paper: "text-foreground",
  cream: "text-foreground",
  sand: "text-foreground",
  navy: "text-navy-foreground",
  navy2: "text-navy-foreground",
  gold: "text-brand",
  goldSoft: "text-foreground",
  blue: "text-action-blue",
  blueSoft: "text-foreground",
  green: "text-success",
  greenSoft: "text-foreground",
  line: "text-muted",
  lineNavy: "text-navy-muted",
  ink: "text-foreground",
  muted: "text-muted",
  white: "text-navy-foreground",
  navyMuted: "text-navy-muted",
  goldInk: "text-brand-ink",
};

const HEX: Record<string, string> = {
  gold: "#E5B65C",
  navy: "#0F1F45",
  blue: "#1568D1",
  green: "#1F8A55",
  blueSoft: "#C9DAF7",
  sand: "#F1E4C5",
  line: "#D8CFB8",
};

const WEIGHT = { 400: "font-normal", 500: "font-medium", 700: "font-bold" } as const;

const px = (n: number) => `${n}cqw`;

/** A flat abstract picture (no photos, no claims): the kind of image a page of that sort would hold. */
function Pic({ kind = "sun" }: { kind?: NonNullable<Block["pic"]> }) {
  const base = "absolute inset-0 overflow-hidden";
  switch (kind) {
    case "hills":
      return (
        <span className={cn(base, "bg-blue-soft")}>
          <i className="absolute right-[18%] top-[14%] block aspect-square w-[16%] rounded-full bg-brand" />
          <i className="absolute -bottom-[34%] -left-[10%] block h-[70%] w-[80%] rounded-[50%] bg-navy-400" />
          <i className="absolute -bottom-[40%] -right-[12%] block h-[70%] w-[76%] rounded-[50%] bg-navy" />
        </span>
      );
    case "map":
      return (
        <span className={cn(base, "bg-sand")}>
          <i className="absolute inset-y-0 right-[34%] block w-[5%] -skew-x-12 bg-surface" />
          <i className="absolute inset-x-0 top-[44%] block h-[7%] bg-surface" />
          <i className="absolute left-[12%] top-[14%] block h-[26%] w-[24%] rounded-[8%] bg-blue-soft" />
          <i className="absolute bottom-[12%] right-[10%] block h-[22%] w-[20%] rounded-[8%] bg-success-bg" />
          <i className="absolute right-[44%] top-[26%] block aspect-square w-[11%] rounded-full rounded-br-none bg-brand [rotate:45deg]" />
        </span>
      );
    case "cup":
      return (
        <span className={cn(base, "bg-gold-100")}>
          <i className="absolute bottom-[22%] left-1/2 block h-[38%] w-[34%] -translate-x-1/2 rounded-b-[40%] bg-navy" />
          <i className="absolute bottom-[34%] left-[calc(50%+14%)] block h-[16%] w-[12%] rounded-full border-[0.5cqw] border-navy" />
          <i className="absolute bottom-[60%] left-[42%] block h-[18%] w-[2.4%] rounded-full bg-brand" />
          <i className="absolute bottom-[60%] left-[52%] block h-[22%] w-[2.4%] rounded-full bg-brand" />
          <i className="absolute inset-x-0 bottom-0 block h-[18%] bg-brand" />
        </span>
      );
    case "video":
      return (
        <span className={cn(base, "bg-navy")}>
          <i className="absolute left-1/2 top-1/2 block aspect-square w-[22%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand" />
          <i className="absolute left-1/2 top-1/2 block h-0 w-0 -translate-x-[40%] -translate-y-1/2 border-y-[1.1cqw] border-l-[1.8cqw] border-y-transparent border-l-navy" />
          <i className="absolute inset-x-[6%] bottom-[8%] block h-[3%] rounded-full bg-navy-400" />
          <i className="absolute bottom-[8%] right-[6%] block h-[3%] w-[44%] rounded-full bg-brand" />
        </span>
      );
    case "grid":
      return (
        <span className={cn(base, "bg-gold-100")}>
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={cn("absolute block rounded-[6%]", i % 2 ? "bg-navy" : "bg-brand")} style={{ right: `${8 + (i % 2) * 44}%`, top: `${10 + Math.floor(i / 2) * 44}%`, width: "40%", height: "36%" }} />
          ))}
        </span>
      );
    case "board":
      return (
        <span className={cn(base, "bg-surface")}>
          <i className="absolute inset-x-0 top-0 block h-[14%] bg-navy" />
          <i className="absolute right-[8%] top-[26%] block h-[4%] w-[40%] rounded-full bg-navy" />
          <i className="absolute right-[8%] top-[38%] block h-[3%] w-[60%] rounded-full bg-border-strong" />
          <i className="absolute right-[8%] top-[48%] block h-[3%] w-[48%] rounded-full bg-border-strong" />
          <i className="absolute bottom-[10%] right-[8%] block h-[18%] w-[34%] rounded-full bg-brand" />
        </span>
      );
    default:
      return (
        <span className={cn(base, "bg-gold-100")}>
          <i className="absolute right-[14%] top-[14%] block aspect-square w-[20%] rounded-full bg-brand" />
          <i className="absolute -bottom-[32%] -left-[8%] block h-[66%] w-[78%] rounded-[50%] bg-navy-400" />
          <i className="absolute -bottom-[40%] -right-[10%] block h-[62%] w-[70%] rounded-[50%] bg-navy" />
        </span>
      );
  }
}

function Donut({ values }: { values: number[] }) {
  const colours = [HEX.gold, HEX.navy, HEX.blue, HEX.green];
  const total = values.reduce((a, b) => a + b, 0) || 1;
  const lens = values.map((v) => (v / total) * 81.7);
  return (
    <svg viewBox="0 0 36 36" className="block size-full -rotate-90" aria-hidden>
      <circle cx="18" cy="18" r="13" fill="none" stroke={HEX.line} strokeWidth="6" />
      {lens.map((len, i) => (
        <circle
          key={i}
          cx="18"
          cy="18"
          r="13"
          fill="none"
          stroke={colours[i % colours.length]}
          strokeWidth="6"
          strokeDasharray={`${Math.max(len - 0.8, 0)} 81.7`}
          strokeDashoffset={-lens.slice(0, i).reduce((a, b) => a + b, 0)}
        />
      ))}
    </svg>
  );
}

const BTN_TONE: Record<string, string> = {
  gold: "bg-brand text-brand-foreground",
  navy: "bg-navy text-navy-foreground",
  blue: "bg-action-blue text-navy-foreground",
  green: "bg-success text-navy-foreground",
  white: "bg-surface text-foreground border border-border-strong",
  sand: "bg-sand text-foreground border border-border-strong",
};
const CHIP_TONE: Record<string, string> = {
  goldSoft: "bg-gold-100 text-foreground",
  greenSoft: "bg-success-bg text-foreground",
  sand: "bg-sand text-foreground border border-border",
  navy: "bg-navy text-navy-foreground",
  blueSoft: "bg-blue-soft text-foreground",
  paper: "bg-surface text-foreground border border-border-strong",
  gold: "bg-brand text-brand-foreground",
};

/** Renders one block. Position is absolute in page space; everything inside is sized in cqw / % of the block. */
export function BlockView({ block: b, index, id }: { block: Block; index: number; id: string }) {
  const anim = b.anim ?? DEFAULT_ANIM[b.k];
  const ghost = b.k === "frame" || b.k === "ring";
  const style: CSSProperties = {
    right: px(b.r),
    top: px(b.y),
    ...(b.w ? { width: px(b.w) } : {}),
    ...(b.h && b.k !== "text" ? { height: px(b.h) } : {}),
    zIndex: b.z ?? index,
  };
  const fs = (n = 2) => ({ fontSize: `max(9px, ${n}cqw)` });
  const tone = b.tone ?? "paper";
  const radius = b.rad !== undefined ? { borderRadius: px(b.rad) } : undefined;

  let inner: React.ReactNode = null;
  switch (b.k) {
    case "box":
      inner = (
        <span
          className={cn("block size-full", FILL[tone], b.bd === "all" && "border border-border-strong", b.bd === "b" && "border-b border-border-strong", b.bd === "t" && "border-t border-navy-border")}
          style={radius}
        />
      );
      break;
    case "text":
      inner = (
        <span
          dir={b.ltr ? "ltr" : "rtl"}
          className={cn("block whitespace-nowrap font-heading leading-[1.35]", WEIGHT[b.weight ?? 500], INK_TEXT[b.color ?? "ink"], b.align === "center" && "text-center", b.align === "end" && "text-end", b.ltr && "font-mono")}
          style={fs(b.size)}
        >
          {b.text}
        </span>
      );
      break;
    case "lines": {
      const n = b.n ?? 2;
      const widths = b.widths ?? Array.from({ length: n }, (_, i) => (i === n - 1 ? 62 : 100));
      inner = (
        <span className="flex size-full flex-col justify-between">
          {widths.map((w, i) => (
            <i key={i} className={cn("block rounded-full", FILL[tone === "paper" ? "line" : tone])} style={{ width: `${w}%`, height: `${Math.min(46, 100 / (n * 1.7))}%`, transformOrigin: "100% 50%" }} />
          ))}
        </span>
      );
      break;
    }
    case "art":
      inner = <Art name={b.art ?? "star"} className="block size-full" />;
      break;
    case "bars":
      inner = (
        <span className="flex size-full items-end gap-[8%]">
          {(b.v ?? [40, 60, 50, 80, 62, 92]).map((v, i) => (
            <i key={i} className={cn("block flex-1 rounded-t-[0.5cqw]", FILL[tone === "paper" ? "gold" : tone])} style={{ height: `${v}%`, transformOrigin: "50% 100%" }} />
          ))}
        </span>
      );
      break;
    case "donut":
      inner = <Donut values={b.v ?? [50, 30, 20]} />;
      break;
    case "btn":
      inner = (
        <span
          className={cn("flex size-full items-center justify-center whitespace-nowrap font-heading font-bold", BTN_TONE[b.tone === "navy" ? "navy" : b.tone === "blue" ? "blue" : b.tone === "green" ? "green" : b.tone === "white" ? "white" : b.tone === "sand" ? "sand" : "gold"])}
          style={{ ...fs(b.size ?? 1.8), borderRadius: px(b.rad ?? 1) }}
        >
          {b.text}
        </span>
      );
      break;
    case "chip":
      inner = (
        <span className={cn("flex size-full items-center justify-center whitespace-nowrap rounded-full px-[0.8cqw] font-heading font-bold", CHIP_TONE[tone] ?? CHIP_TONE.sand)} style={fs(b.size ?? 1.6)}>
          {b.text}
        </span>
      );
      break;
    case "pic":
      inner = (
        <span className="relative block size-full overflow-hidden border border-border-strong" style={{ borderRadius: px(b.rad ?? 1.2) }}>
          <Pic kind={b.pic} />
        </span>
      );
      break;
    case "field":
      inner = (
        <span
          dir={b.ltr ? "ltr" : "rtl"}
          className={cn("flex size-full items-center border border-border-strong bg-surface px-[1cqw] font-heading text-muted", b.ltr && "font-mono")}
          style={{ ...fs(b.size ?? 1.6), borderRadius: px(b.rad ?? 0.8) }}
        >
          <span className="block whitespace-nowrap">{b.text}</span>
        </span>
      );
      break;
    case "dot":
      inner = <span className={cn("block size-full rounded-full", FILL[tone])} />;
      break;
    case "tick":
      inner = (
        <svg viewBox="0 0 24 24" className="block size-full" aria-hidden>
          <circle cx="12" cy="12" r="11" fill={HEX.green} />
          <path d="M6.500 12.500l3.600 3.600 7.400-8" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
      break;
    case "check":
      inner = (
        <svg viewBox="0 0 24 24" className="block size-full" aria-hidden>
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#DDF3E7" stroke={HEX.navy} strokeWidth="1.600" />
          <path d="M7 12.500l3.200 3.200 6.800-7.200" fill="none" stroke={HEX.green} strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
      break;
    case "ring":
      inner = <span className="block size-full rounded-[inherit] border-[0.45cqw] border-success" style={radius} />;
      break;
    case "frame":
      inner = <span className="block size-full border border-dashed border-action-blue" style={{ borderRadius: px(b.rad ?? 1) }} />;
      break;
    case "bot":
      inner = (
        <span className="relative block size-full rounded-full bg-navy">
          <i className="absolute left-[28%] top-[40%] block size-[13%] rounded-full bg-brand" />
          <i className="absolute right-[28%] top-[40%] block size-[13%] rounded-full bg-brand" />
          <i className="absolute left-1/2 top-[64%] block h-[7%] w-[26%] -translate-x-1/2 rounded-full bg-navy-300" />
          <i className="absolute -top-[6%] left-1/2 block size-[14%] -translate-x-1/2 rounded-full bg-brand" />
        </span>
      );
      break;
  }

  return (
    <div
      data-bid={id}
      data-anim={anim}
      aria-hidden
      className={cn("absolute", ghost && "opacity-0")}
      style={style}
    >
      {inner}
    </div>
  );
}
