import { BLUE, BLUE_300, CREAM, GOLD_DEEP, GOLD_LIGHT, INK, NAVY_500, SAND, SUCCESS, WHITE } from "./palette";

/**
 * Shared paint for every illustration (gradients, sheen, hatch). Rendered once in the root layout so each
 * drawing just references `url(#kh-…)` instead of carrying its own defs.
 */
export function ArtDefs() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="kh-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={GOLD_LIGHT} />
          <stop offset="1" stopColor={GOLD_DEEP} />
        </linearGradient>
        <linearGradient id="kh-gold-h" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7DC92" />
          <stop offset=".55" stopColor={GOLD_LIGHT} />
          <stop offset="1" stopColor={GOLD_DEEP} />
        </linearGradient>
        <linearGradient id="kh-navy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={NAVY_500} />
          <stop offset="1" stopColor={INK} />
        </linearGradient>
        <linearGradient id="kh-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={BLUE_300} />
          <stop offset="1" stopColor={BLUE} />
        </linearGradient>
        <linearGradient id="kh-green" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3DB67C" />
          <stop offset="1" stopColor={SUCCESS} />
        </linearGradient>
        <linearGradient id="kh-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={WHITE} />
          <stop offset="1" stopColor={CREAM} />
        </linearGradient>
        <linearGradient id="kh-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={CREAM} />
          <stop offset="1" stopColor={SAND} />
        </linearGradient>
        {/* Glass-like highlight laid over the top half of a shape. */}
        <linearGradient id="kh-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={WHITE} stopOpacity=".7" />
          <stop offset="1" stopColor={WHITE} stopOpacity="0" />
        </linearGradient>
        {/* Soft inner shade laid over the bottom of a shape. */}
        <linearGradient id="kh-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={INK} stopOpacity="0" />
          <stop offset="1" stopColor={INK} stopOpacity=".22" />
        </linearGradient>
        <pattern id="kh-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v4" stroke={INK} strokeOpacity=".16" strokeWidth="1" />
        </pattern>
      </defs>
    </svg>
  );
}
