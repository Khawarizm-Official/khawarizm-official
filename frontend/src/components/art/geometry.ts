/** Small path helpers for the flat drawing set (no JSX, so components files stay components-only). */

const rad = (deg: number) => (deg * Math.PI) / 180;
const f = (n: number) => Number(n.toFixed(2));

/** Point on a circle, angle in degrees clockwise from 12 o'clock. */
export const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => [
  f(cx + r * Math.sin(rad(deg))),
  f(cy - r * Math.cos(rad(deg))),
];

/** Four-point sparkle with concave sides; smaller `k` = thinner points. */
export function sparkPath(x: number, y: number, r: number, k = 0.22): string {
  const c = r * k;
  return `M${x} ${y - r}C${x + c} ${y - c} ${x + c} ${y - c} ${x + r} ${y}C${x + c} ${y + c} ${x + c} ${y + c} ${x} ${y + r}C${x - c} ${y + c} ${x - c} ${y + c} ${x - r} ${y}C${x - c} ${y - c} ${x - c} ${y - c} ${x} ${y - r}Z`;
}

/** Closed star/burst polygon: `n` points alternating between radius `outer` and `inner`. */
export function starPath(cx: number, cy: number, outer: number, inner: number, n = 5, rotate = 0): string {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i += 1) {
    const [x, y] = polar(cx, cy, i % 2 === 0 ? outer : inner, rotate + (i * 180) / n);
    pts.push(`${x} ${y}`);
  }
  return `M${pts.join("L")}Z`;
}

/** `n` short radial ticks between radii `r1` and `r2` (dial marks, iris rays). */
export function ticks(cx: number, cy: number, r1: number, r2: number, n: number, rotate = 0): string {
  let d = "";
  for (let i = 0; i < n; i += 1) {
    const [x1, y1] = polar(cx, cy, r1, rotate + (i * 360) / n);
    const [x2, y2] = polar(cx, cy, r2, rotate + (i * 360) / n);
    d += `M${x1} ${y1}L${x2} ${y2}`;
  }
  return d;
}

/** Evenly spaced vertical ticks along a horizontal run (coin edges, rulers). */
export function rulerTicks(x: number, y: number, count: number, gap: number, len: number): string {
  let d = "";
  for (let i = 0; i < count; i += 1) d += `M${f(x + i * gap)} ${y}v${len}`;
  return d;
}
