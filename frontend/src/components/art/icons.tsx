import type { ReactNode } from "react";
import { BUILD_ICONS } from "./icons-build";
import { REACH_ICONS } from "./icons-reach";
import { TRAIT_ICONS } from "./icons-traits";

/** The whole illustration set: flat, hand-drawn, 64×64 (see icons-build.tsx for the drawing rules). */
const ICONS = { ...BUILD_ICONS, ...REACH_ICONS, ...TRAIT_ICONS };

export type ArtName = keyof typeof ICONS;
export const ART_NAMES = Object.keys(ICONS) as ArtName[];

export function artShapes(name: ArtName): ReactNode {
  return ICONS[name];
}
