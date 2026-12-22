import { INK } from "./palette";

/**
 * Flat texture patterns shared by the drawings (rendered once in the root layout).
 * No gradients on purpose: the site is flat, and the drawings get their detail from line work and these two textures.
 */
export function ArtDefs() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <pattern id="kh-dots" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r=".75" fill={INK} fillOpacity=".32" />
        </pattern>
        <pattern id="kh-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v4" stroke={INK} strokeOpacity=".22" strokeWidth="1" />
        </pattern>
      </defs>
    </svg>
  );
}
