/* Flat drawings for the launch pad. Official palette only, heavy navy outline, no depth or gradients.
   Coordinates are in the 600×640 scene. */

const NAVY = "#0f1f45";
const GOLD = "#e5b65c";
const WHITE = "#ffffff";
const SOFT = "#d2e8ff";
const SOFT_GOLD = "#fbedc4";
const BLUE = "#1568d1";
const NAVY_300 = "#9aabd0";
const NAVY_500 = "#35508f";
const INK = { stroke: NAVY, strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** Eight-point star (two squares): the algorithm core, a nod to al-Khwarizmi's geometry. */
function Star({ cx, cy, r, fill = GOLD, className }: { cx: number; cy: number; r: number; fill?: string; className?: string }) {
  const side = r * 1.55;
  return (
    <g className={className}>
      {[0, 45].map((deg) => (
        <rect key={deg} x={cx - side / 2} y={cy - side / 2} width={side} height={side} rx={2} fill={fill} transform={`rotate(${deg} ${cx} ${cy})`} />
      ))}
    </g>
  );
}

function Gear({ cx, cy, r, className }: { cx: number; cy: number; r: number; className?: string }) {
  return (
    <g className={className}>
      {[0, 45, 90, 135].map((deg) => (
        <rect key={deg} x={cx - 4} y={cy - r - 4} width={8} height={2 * r + 8} rx={3} fill={NAVY} transform={`rotate(${deg} ${cx} ${cy})`} />
      ))}
      <circle cx={cx} cy={cy} r={r} fill={WHITE} {...INK} />
      <circle cx={cx} cy={cy} r={r / 3} fill={NAVY} />
    </g>
  );
}

/** Stage 1 (bottom): automation — boosters and gears. */
function Booster() {
  return (
    <>
      <path d="M262 470 L226 548 L262 548 Z" fill={BLUE} {...INK} />
      <path d="M358 470 L394 548 L358 548 Z" fill={BLUE} {...INK} />
      <rect x="254" y="448" width="112" height="104" rx="10" fill={GOLD} {...INK} />
      <Gear cx={291} cy={494} r={18} className="gear" />
      <Gear cx={332} cy={514} r={12} className="gear gear-b" />
      <rect x="270" y="552" width="30" height="16" rx="4" fill={NAVY_300} {...INK} />
      <rect x="320" y="552" width="30" height="16" rx="4" fill={NAVY_300} {...INK} />
    </>
  );
}

/** Stage 2: AI core. */
function Core() {
  return (
    <>
      <rect x="258" y="360" width="104" height="88" rx="8" fill={WHITE} {...INK} />
      <Star cx={310} cy={404} r={24} className="core-star" />
      <circle cx="310" cy="404" r="7" fill={NAVY} />
      <path d="M270 374h14M336 374h14M270 436h14M336 436h14" {...INK} fill="none" />
    </>
  );
}

/** Stage 3: the system — a dashboard panel. */
function System() {
  return (
    <>
      <rect x="262" y="266" width="96" height="94" rx="8" fill={SOFT} {...INK} />
      <rect x="274" y="278" width="72" height="14" rx="4" fill={NAVY} />
      <rect x="278" y="322" width="14" height="24" rx="3" fill={BLUE} />
      <rect x="303" y="306" width="14" height="40" rx="3" fill={NAVY_500} />
      <rect x="328" y="314" width="14" height="32" rx="3" fill={GOLD} />
    </>
  );
}

/** Stage 4 (nose): the website — a tiny browser in a nose cone. */
function Nose() {
  return (
    <>
      <path d="M262 266 C262 214 284 176 310 154 C336 176 358 214 358 266 Z" fill={SOFT_GOLD} {...INK} />
      <rect x="288" y="212" width="44" height="34" rx="5" fill={WHITE} {...INK} strokeWidth="3" />
      <path d="M288 222h44" {...INK} strokeWidth="3" />
      <rect x="294" y="229" width="24" height="5" rx="2" fill={NAVY_300} />
      <rect x="294" y="237" width="15" height="5" rx="2" fill={GOLD} />
    </>
  );
}

/** The four satellites the stages open into, each drawn around (0,0). */
function SiteSat() {
  return (
    <>
      <rect x="-78" y="-58" width="156" height="116" rx="12" fill={WHITE} {...INK} />
      <path d="M-78 -34h156" {...INK} />
      <circle cx="-62" cy="-46" r="4" fill="#c93c37" /><circle cx="-48" cy="-46" r="4" fill={GOLD} /><circle cx="-34" cy="-46" r="4" fill="#1f8a55" />
      <rect className="s-line" x="-4" y="-22" width="70" height="10" rx="3" fill={NAVY} />
      <rect className="s-line" x="10" y="-6" width="56" height="8" rx="3" fill={NAVY_300} />
      <rect className="s-btn" x="28" y="14" width="38" height="18" rx="6" fill={GOLD} {...INK} strokeWidth="3" />
      <rect className="s-img" x="-66" y="-22" width="52" height="56" rx="8" fill={SOFT} {...INK} strokeWidth="3" />
    </>
  );
}

function SystemSat() {
  return (
    <>
      <rect x="-78" y="-58" width="156" height="116" rx="12" fill={SOFT} {...INK} />
      <rect x="42" y="-46" width="26" height="92" rx="5" fill={NAVY} />
      <circle cx="55" cy="-34" r="5" fill={GOLD} />
      <rect x="-66" y="-46" width="96" height="30" rx="6" fill={WHITE} {...INK} strokeWidth="3" />
      <path className="s-spark" d="M-58 -26l18-12 16 8 20-12 18 6" fill="none" {...INK} stroke={BLUE} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className="s-bar" x={-62 + i * 24} y={-4} width="16" height="48" rx="4" fill={[BLUE, NAVY_500, GOLD, NAVY][i]} />
      ))}
    </>
  );
}

function AiSat() {
  return (
    <>
      <rect x="-78" y="-58" width="156" height="116" rx="12" fill={NAVY_500} stroke={WHITE} strokeWidth="3" />
      <rect className="s-ask" x="-64" y="-44" width="92" height="30" rx="12" fill={WHITE} />
      <path d="M-52 -29h66" className="s-ask" stroke={NAVY_300} strokeWidth="6" strokeLinecap="round" />
      <g className="s-answer">
        <rect x="-26" y="-4" width="92" height="46" rx="12" fill={GOLD} />
        <path d="M-12 12h58M-12 27h38" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
      </g>
      <Star cx={-52} cy={22} r={15} className="s-mini" />
    </>
  );
}

function AutoSat() {
  return (
    <>
      <rect x="-78" y="-58" width="156" height="116" rx="12" fill={SOFT_GOLD} {...INK} />
      <path className="s-pipe" d="M-44 -16H4V22h44" fill="none" {...INK} />
      <rect x="-68" y="-32" width="32" height="32" rx="8" fill={WHITE} {...INK} strokeWidth="3" />
      <path d="M-62 -20h20M-62 -12h12" {...INK} strokeWidth="3" />
      <Gear cx={4} cy={4} r={15} className="gear" />
      <rect x="34" y="6" width="34" height="34" rx="17" fill="#1f8a55" {...INK} strokeWidth="3" />
      <path className="s-check" d="M42 23l7 7 12-13" fill="none" stroke={WHITE} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

export { AiSat, AutoSat, Booster, Core, NAVY_300, Nose, SiteSat, Star, System, SystemSat };
