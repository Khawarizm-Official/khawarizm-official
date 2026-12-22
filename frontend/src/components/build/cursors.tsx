import type { CSSProperties } from "react";
import type { Role } from "./spec";
import { ROLES } from "./roles";

/** Where the pointer's hot spot sits inside the 24×24 glyph, so the tip (not the corner) lands on the target. */
const HOT: Record<Role, [number, number]> = { design: [3, 2], code: [12, 12], ai: [12, 12], ship: [12, 12] };

/** Each role has its own pointer shape and colour: arrow (design), text caret (code), spark (AI), approval ring (ship). */
export function CursorGlyph({ role, className, style }: { role: Role; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden fill="none" strokeLinejoin="round" strokeLinecap="round">
      {role === "design" && <path d="M3 2v17l5-4.500 3.500 7.500 3.200-1.500L11.500 13H18Z" fill="#E5B65C" stroke="#0F1F45" strokeWidth="1.500" />}
      {role === "code" && (
        <>
          <path d="M7.500 3.500h9M12 3.500v17M7.500 20.500h9" stroke="#0F1F45" strokeWidth="4.200" />
          <path d="M7.500 3.500h9M12 3.500v17M7.500 20.500h9" stroke="#1568D1" strokeWidth="2" />
        </>
      )}
      {role === "ai" && (
        <path d="M12 1C12.700 7.500 16.500 11.300 23 12c-6.500.7-10.300 4.500-11 11-.7-6.500-4.500-10.300-11-11C7.500 11.300 11.300 7.500 12 1Z" fill="#0F1F45" stroke="#E5B65C" strokeWidth="1.400" />
      )}
      {role === "ship" && (
        <>
          <circle cx="12" cy="12" r="9.500" fill="#DDF3E7" stroke="#0F1F45" strokeWidth="1.500" />
          <path d="M7.500 12.300l3 3 6-6.500" stroke="#1F8A55" strokeWidth="2.400" />
        </>
      )}
    </svg>
  );
}

/** A floating role cursor: glyph + name tag. Hidden until the timeline moves it (the static scene has no cursors). */
export function Cursor({ role }: { role: Role }) {
  const meta = ROLES[role];
  const [hx, hy] = HOT[role];
  return (
    <div data-cursor={role} aria-hidden className="pointer-events-none absolute left-0 top-0 z-50 opacity-0" style={{ ["--cs" as string]: "max(18px, 3.4cqw)" }}>
      <CursorGlyph
        role={role}
        className="absolute block"
        style={{ width: "var(--cs)", height: "var(--cs)", left: `calc(var(--cs) * ${-hx / 24})`, top: `calc(var(--cs) * ${-hy / 24})` }}
      />
      <span
        className={`absolute whitespace-nowrap rounded-full px-[max(6px,1.1cqw)] py-[0.25cqw] font-heading text-[length:max(9px,1.6cqw)] font-bold leading-[1.5] ${meta.tag}`}
        style={{ left: "calc(var(--cs) * .75)", top: "calc(var(--cs) * .85)" }}
      >
        {meta.label}
      </span>
    </div>
  );
}
