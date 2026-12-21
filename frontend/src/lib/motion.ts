/**
 * Motion tokens (STORY.md §5). Every animation on the site takes its numbers from here,
 * so durations and easings stay consistent between motion/react and GSAP.
 */

/** Seconds. */
export const DURATION = {
  instant: 0.09,
  fast: 0.16,
  base: 0.24,
  slow: 0.38,
  story: 0.7,
} as const;

/** Delay between siblings entering in sequence (cap a cascade at ~0.4s). */
export const STAGGER = 0.045;

/** Scale of anything tappable while pressed. */
export const PRESS_SCALE = 0.97;

/** Cubic-bezier for motion/react (`ease`). */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** GSAP ease names matching the same intents. */
export const GSAP_EASE = {
  out: "power3.out",
  inOut: "power2.inOut",
  /** Success/arrival moments only. */
  pop: "back.out(1.7)",
  linear: "none",
} as const;

/** Distance, in px, content travels when it rises into place. */
export const RISE = 16;
