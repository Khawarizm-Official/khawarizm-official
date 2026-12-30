/* "Tile glyphs": flat geometric blocks with a heavy navy outline and one eight-point star accent. */
const N = "#0f1f45";
const G = "#e5b65c";
const W = "#ffffff";
const S = "#d2e8ff";
const o = { stroke: N, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;

const spark = (x: number, y: number, s = 9) => (
  <g fill={G} {...o} strokeWidth={2}>
    <path d={`M${x} ${y - s}l${s * 0.3} ${s * 0.7} ${s * 0.7} ${s * 0.3}-${s * 0.7} ${s * 0.3}-${s * 0.3} ${s * 0.7}-${s * 0.3}-${s * 0.7}-${s * 0.7}-${s * 0.3} ${s * 0.7}-${s * 0.3}z`} />
  </g>
);

const SHAPES = {
  web: (
    <>
      <rect x="5" y="10" width="44" height="36" rx="6" fill={W} {...o} />
      <path d="M5 19h44" {...o} />
      <rect x="11" y="25" width="14" height="15" rx="3" fill={S} {...o} strokeWidth={2} />
      <path d="M30 27h13M30 33h9" {...o} />
      <rect x="34" y="37" width="21" height="17" rx="5" fill={G} {...o} />
      <path d="M40 45h9" {...o} />
    </>
  ),
  apps: (
    <>
      <rect x="6" y="8" width="48" height="44" rx="7" fill={S} {...o} />
      <rect x="40" y="14" width="9" height="32" rx="3" fill={N} />
      <rect x="12" y="32" width="6" height="14" rx="2" fill={G} {...o} strokeWidth={2} />
      <rect x="21" y="24" width="6" height="22" rx="2" fill={W} {...o} strokeWidth={2} />
      <rect x="30" y="37" width="6" height="9" rx="2" fill={N} />
      <path d="M12 15h22" {...o} />
    </>
  ),
  ai: (
    <>
      <path d="M8 14a7 7 0 0 1 7-7h30a7 7 0 0 1 7 7v22a7 7 0 0 1-7 7H26L14 54V43a7 7 0 0 1-6-7z" fill={N} {...o} />
      {spark(30, 25, 14)}
      {spark(51, 46, 8)}
    </>
  ),
  automation: (
    <>
      <path d="M17 17h20a9 9 0 0 1 0 18H24a9 9 0 0 0 0 18h16" fill="none" {...o} />
      <rect x="6" y="9" width="17" height="16" rx="5" fill={W} {...o} />
      <circle cx="47" cy="47" r="10" fill={G} {...o} />
      <path d="M43 47l3 3 6-6" fill="none" {...o} />
      {spark(50, 17, 8)}
    </>
  ),
} as const;

export type GlyphName = keyof typeof SHAPES;

export function Glyph({ name, size = 56, className }: { name: GlyphName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} className={className} aria-hidden focusable="false" direction="ltr">
      {SHAPES[name]}
    </svg>
  );
}
