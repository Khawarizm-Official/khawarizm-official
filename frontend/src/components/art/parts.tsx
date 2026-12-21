import { INK, WHITE } from "./palette";

/** Short white highlight stroke along an edge: the "light from above" cue shared by every drawing. */
export const Shine = ({ d }: { d: string }) => (
  <path d={d} stroke={WHITE} strokeOpacity=".75" strokeWidth="1.6" fill="none" />
);

/** Soft contact shadow under a drawing so it sits on the page instead of floating. */
export const Ground = ({ cx = 32, cy = 59, rx = 18 }: { cx?: number; cy?: number; rx?: number | string }) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry="2.2" fill={INK} fillOpacity=".14" stroke="none" />
);

