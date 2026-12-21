import { artShapes, type ArtName } from "./icons";
import { INK } from "./palette";

type ArtProps = {
  name: ArtName;
  size?: number;
  /** Spoken name. Omit for purely decorative drawings (they get `aria-hidden`). */
  label?: string;
  className?: string;
};

/** One hand-drawn illustration from the shared set. Paint comes from `ArtDefs`, mounted once in the root layout. */
export function Art({ name, size = 56, label, className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      fill="none"
      stroke={INK}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {artShapes(name)}
    </svg>
  );
}
