import type { ReactNode } from "react";
import { sparkPath } from "./geometry";
import { BLUE, BLUE_SOFT, GOLD, GOLD_SOFT, INK, NAVY_300, NAVY_400, NAVY_500, SAND, SUCCESS, SUCCESS_BG, WHITE } from "./palette";

/*
 * Flat drawing set, 64×64 box (CRAFT.md §1): 1.5px ink line, round joins, flat palette fills only — no gradients,
 * no shadows, no highlights. Detail comes from line work: thin 1.1–1.3px inner lines, ticks, dots, dashed guides,
 * handles and the two flat textures (`kh-dots`, `kh-hatch`) from ArtDefs.
 * The wrapper <svg> sets fill=none and stroke=INK; a shape that must not be outlined sets stroke="none".
 */

/** Things we build, and how we work. */
export const BUILD_ICONS = {
  web: (
    <>
      <rect x="5" y="9" width="54" height="47" rx="6" fill={WHITE} />
      <path d="M5 15a6 6 0 0 1 6-6h42a6 6 0 0 1 6 6v6H5Z" fill={INK} />
      <circle cx="12" cy="15" r="1.6" fill={GOLD} stroke="none" />
      <circle cx="17.500" cy="15" r="1.6" fill={NAVY_400} stroke="none" />
      <circle cx="23" cy="15" r="1.6" fill={SAND} stroke="none" />
      <rect x="31" y="12.500" width="22" height="5" rx="2.500" fill={NAVY_500} stroke="none" />
      <rect x="11" y="27" width="24" height="4.500" rx="2.250" fill={INK} stroke="none" />
      <rect x="11" y="34" width="18" height="2.200" rx="1.100" fill={NAVY_300} stroke="none" />
      <rect x="11" y="38.500" width="21" height="2.200" rx="1.100" fill={NAVY_300} stroke="none" />
      <rect x="11" y="45" width="13" height="6" rx="3" fill={GOLD} strokeWidth="1.300" />
      <rect x="38" y="26" width="16" height="25" rx="3" fill={BLUE_SOFT} />
      <rect x="38" y="26" width="16" height="25" rx="3" fill="url(#kh-dots)" stroke="none" />
      <circle cx="46" cy="33" r="3" fill={GOLD} strokeWidth="1.200" />
      <path d="M39 50.200V45l5-5.500 4.500 4.500 2-2 3.500 3.500v4.700Z" fill={BLUE} stroke="none" />
      <rect x="38" y="26" width="16" height="25" rx="3" />
      <path d="M48 41l9 3.800-4 1.500-1.600 4Z" fill={GOLD} strokeWidth="1.300" />
    </>
  ),
  app: (
    <>
      <rect x="16" y="4" width="32" height="56" rx="7.500" fill={INK} />
      <rect x="19.500" y="9.500" width="25" height="45" rx="3.500" fill={WHITE} stroke="none" />
      <rect x="27" y="5.800" width="10" height="1.800" rx=".9" fill={NAVY_400} stroke="none" />
      <circle cx="25" cy="15.500" r="2.600" fill={GOLD} strokeWidth="1.200" />
      <rect x="30" y="13.700" width="10" height="1.800" rx=".9" fill={INK} stroke="none" />
      <rect x="30" y="17" width="6.500" height="1.400" rx=".7" fill={NAVY_300} stroke="none" />
      <rect x="22.500" y="22.500" width="19" height="14" rx="2.500" fill={GOLD_SOFT} strokeWidth="1.200" />
      <path d="M26.500 34v-3.500M30.500 34v-6M34.500 34v-4.500M38.500 34v-8" stroke={INK} strokeWidth="2.200" />
      <path d="M25.500 27.500l5-3.500 4 2.500 5-4" stroke={BLUE} strokeWidth="1.200" />
      <circle cx="25.500" cy="42.500" r="1.900" fill={BLUE} strokeWidth="1.100" />
      <rect x="30" y="41.600" width="10" height="1.700" rx=".85" fill={INK} stroke="none" />
      <rect x="30" y="44.600" width="6.500" height="1.300" rx=".65" fill={NAVY_300} stroke="none" />
      <circle cx="25.500" cy="49.500" r="1.900" fill={GOLD} strokeWidth="1.100" />
      <rect x="30" y="48.600" width="9" height="1.700" rx=".85" fill={INK} stroke="none" />
      <rect x="28" y="52" width="8" height="1.300" rx=".65" fill={INK} stroke="none" />
    </>
  ),
  "ai-chat": (
    <>
      <path d="M7 14a6 6 0 0 1 6-6h31a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H27l-9 9v-9h-5a6 6 0 0 1-6-6Z" fill={WHITE} />
      <circle cx="16" cy="19" r="4.500" fill={INK} />
      <circle cx="14.300" cy="18.500" r=".9" fill={GOLD} stroke="none" />
      <circle cx="17.700" cy="18.500" r=".9" fill={GOLD} stroke="none" />
      <path d="M16 12.500v-2" strokeWidth="1.200" />
      <rect x="24" y="15.500" width="17" height="2.600" rx="1.300" fill={INK} stroke="none" />
      <rect x="24" y="21" width="21" height="2.200" rx="1.100" fill={NAVY_300} stroke="none" />
      <rect x="11" y="28.500" width="17" height="6" rx="3" fill={SAND} strokeWidth="1.100" />
      <circle cx="15.500" cy="31.500" r="1" fill={NAVY_500} stroke="none" />
      <circle cx="19.500" cy="31.500" r="1" fill={NAVY_500} stroke="none" />
      <circle cx="23.500" cy="31.500" r="1" fill={NAVY_500} stroke="none" />
      <path d={sparkPath(46, 42, 14, 0.2)} fill={GOLD} />
      <path d={sparkPath(56, 20, 5.500, 0.2)} fill={GOLD_SOFT} strokeWidth="1.200" />
      <circle cx="30" cy="55" r="1.300" fill={GOLD} stroke="none" />
    </>
  ),
  automation: (
    <>
      <rect x="2.500" y="19" width="16" height="22" rx="4" fill={WHITE} />
      <path d="M6.500 26h8M6.500 31h8M6.500 36h5" stroke={NAVY_400} strokeWidth="1.300" />
      <path d="M32 16.500l11 6.300v12.700L32 41.800l-11-6.300V22.800Z" fill={GOLD} />
      <path d="M33.500 23.500l-5 8h4l-2 6.500 6.500-9h-4.500l3-5.500Z" fill={INK} stroke="none" />
      <rect x="45.500" y="19" width="16" height="22" rx="4" fill={WHITE} />
      <path d="M49.500 30.500l3.500 3.500 6-7" stroke={SUCCESS} strokeWidth="2.200" />
      <path d="M18.500 30h2.500M43 30h2.500" strokeWidth="1.500" />
      <circle cx="19.700" cy="30" r="1" fill={INK} stroke="none" />
      <circle cx="44.300" cy="30" r="1" fill={INK} stroke="none" />
      <path d="M14 50c9 7 27 7 36 0" stroke={BLUE} strokeWidth="1.800" />
      <path d="M44 47.500l6 2.500-1.500 6" stroke={BLUE} strokeWidth="1.800" />
      <circle cx="14" cy="50" r="2" fill={GOLD} strokeWidth="1.200" />
      <path d="M32 8v4M26 10l1.500 3M38 10l-1.500 3" stroke={GOLD} strokeWidth="1.500" />
    </>
  ),
  design: (
    <>
      <path d="M32 3.500l12.500 22.500-6.500 15H26l-6.500-15Z" fill={INK} />
      <path d="M32 11v21" stroke={GOLD} strokeWidth="1.400" />
      <circle cx="32" cy="32" r="3" fill={GOLD} strokeWidth="1.200" />
      <path d="M26 17.500l-3 8M38 17.500l3 8M27.500 36.500l-2.500 4M36.500 36.500l2.500 4" stroke={NAVY_400} strokeWidth="1.100" />
      <rect x="24.500" y="41" width="15" height="5" rx="2" fill={GOLD} />
      <path d="M27 46h10l1.500 5.500h-13Z" fill={WHITE} />
      <path d="M6 58c8-8 18-8 26-4s20 3 26-3" stroke={BLUE} strokeWidth="1.500" />
      <path d="M6 58l8-6.500M58 51l-7 5.500" stroke={NAVY_400} strokeWidth="1" />
      <circle cx="14" cy="51.500" r="1.300" fill={BLUE} stroke="none" />
      <circle cx="51" cy="56.500" r="1.300" fill={BLUE} stroke="none" />
      <rect x="3.500" y="55.500" width="5" height="5" fill={WHITE} strokeWidth="1.200" />
      <rect x="55.500" y="48.500" width="5" height="5" fill={WHITE} strokeWidth="1.200" />
    </>
  ),
  code: (
    <>
      <rect x="5" y="9" width="54" height="46" rx="6" fill={INK} />
      <path d="M5 15a6 6 0 0 1 6-6h42a6 6 0 0 1 6 6v5H5Z" fill={NAVY_500} stroke="none" />
      <circle cx="11.500" cy="14.500" r="1.500" fill={GOLD} stroke="none" />
      <circle cx="16.500" cy="14.500" r="1.500" fill={NAVY_300} stroke="none" />
      <circle cx="21.500" cy="14.500" r="1.500" fill={SAND} stroke="none" />
      <path d="M10.500 27h3M10.500 33h3M10.500 39h3M10.500 45h3" stroke={NAVY_400} strokeWidth="1.400" />
      <path d="M26 28l-8 8 8 8" stroke={GOLD} strokeWidth="2.600" />
      <path d="M44 28l8 8-8 8" stroke={GOLD} strokeWidth="2.600" />
      <path d="M38 26l-5.500 20" stroke={BLUE_SOFT} strokeWidth="2.400" />
      <rect x="38.500" y="47.500" width="7" height="2" fill={GOLD} stroke="none" />
    </>
  ),
  rocket: (
    <>
      <path d="M26.500 41c0 6 2.500 10 5.500 15 3-5 5.500-9 5.500-15Z" fill={GOLD} />
      <path d="M29.500 41c0 3.500 1 6 2.500 8.500 1.500-2.500 2.500-5 2.500-8.500Z" fill={GOLD_SOFT} stroke="none" />
      <path d="M22 30l-9 8.500V47l10-5.500ZM42 30l9 8.500V47l-10-5.500Z" fill={GOLD} />
      <path d="M32 3c9 6.500 13 18 10.500 34.500h-21C19 21 23 9.500 32 3Z" fill={WHITE} />
      <path d="M32 3c3.800 2.800 6.800 6.200 8.800 11H23.200c2-4.800 5-8.200 8.800-11Z" fill={GOLD} />
      <circle cx="32" cy="25" r="5.500" fill={BLUE} />
      <circle cx="32" cy="25" r="2.400" fill={BLUE_SOFT} stroke="none" />
      <path d="M21.500 33h21" strokeWidth="1.200" />
      <circle cx="25" cy="35.500" r=".9" fill={INK} stroke="none" />
      <circle cx="32" cy="35.500" r=".9" fill={INK} stroke="none" />
      <circle cx="39" cy="35.500" r=".9" fill={INK} stroke="none" />
      <path d="M8 28v6M56 28v6M12 46v4M52 46v4" stroke={NAVY_300} strokeWidth="1.500" />
      <path d="M5 16h4M7 14v4M57 10h4M59 8v4" stroke={GOLD} strokeWidth="1.500" />
    </>
  ),
  idea: (
    <>
      <path d="M32 4a17 17 0 0 0-9.500 31.200c2 1.500 3 3.300 3 6.300h13c0-3 1-4.800 3-6.300A17 17 0 0 0 32 4Z" fill={GOLD_SOFT} />
      <circle cx="32" cy="22" r="8" fill={GOLD} stroke="none" />
      <path d="M26 19.500l6 8 6-8M32 27.500V42" stroke={INK} strokeWidth="1.500" />
      <path d="M21.500 17a11 11 0 0 1 5-6.500" stroke={WHITE} strokeWidth="2" />
      <rect x="25" y="42.500" width="14" height="5" rx="2" fill={INK} />
      <rect x="27" y="49" width="10" height="4.500" rx="2" fill={INK} />
      <path d="M26 45h12" stroke={GOLD} strokeWidth="1" />
      <path d="M6 22h6M52 22h6M11 8l4.500 4.500M53 8l-4.500 4.500M4 36h5M55 36h5" stroke={GOLD} strokeWidth="1.800" />
      <circle cx="32" cy="58" r="1.400" fill={INK} stroke="none" />
    </>
  ),
  plan: (
    <>
      <rect x="9" y="9" width="46" height="50" rx="6" fill={WHITE} />
      <rect x="22" y="5" width="20" height="10" rx="3.500" fill={INK} />
      <circle cx="32" cy="10" r="1.900" fill={GOLD} stroke="none" />
      <rect x="15" y="22" width="7" height="7" rx="2" fill={SUCCESS_BG} strokeWidth="1.200" />
      <path d="M16.500 25.500l1.800 2 3-3.800" stroke={SUCCESS} strokeWidth="1.700" />
      <rect x="27" y="23.500" width="19" height="2.800" rx="1.400" fill={INK} stroke="none" />
      <rect x="15" y="33" width="7" height="7" rx="2" fill={SUCCESS_BG} strokeWidth="1.200" />
      <path d="M16.500 36.500l1.800 2 3-3.800" stroke={SUCCESS} strokeWidth="1.700" />
      <rect x="27" y="34.500" width="14" height="2.800" rx="1.400" fill={INK} stroke="none" />
      <rect x="15" y="44" width="7" height="7" rx="2" fill="none" strokeWidth="1.200" strokeDasharray="2 1.800" />
      <rect x="27" y="45.500" width="17" height="2.800" rx="1.400" fill={NAVY_300} stroke="none" />
      <rect x="15" y="53.500" width="34" height="2" rx="1" fill={SAND} strokeWidth="1" />
      <rect x="15" y="53.500" width="21" height="2" rx="1" fill={GOLD} strokeWidth="1" />
    </>
  ),
  deliver: (
    <>
      <rect x="8" y="26" width="46" height="30" rx="3" fill={GOLD} />
      <rect x="8" y="26" width="46" height="30" rx="3" fill="url(#kh-hatch)" stroke="none" />
      <rect x="5" y="17" width="52" height="11" rx="3" fill={GOLD_SOFT} />
      <rect x="26" y="17" width="10" height="39" fill={WHITE} />
      <path d="M26 28h10" strokeWidth="1.100" />
      <rect x="40" y="37" width="11" height="9" rx="1.500" fill={WHITE} strokeWidth="1.200" />
      <path d="M42.500 40.500h6M42.500 43h4" stroke={NAVY_400} strokeWidth="1.100" />
      <path d="M13.500 51v-8.500M10.500 45.500l3-3 3 3" strokeWidth="1.500" />
      <circle cx="50" cy="15" r="9.500" fill={SUCCESS} />
      <path d="M45.500 15l3.200 3.200 5.300-6.200" stroke={WHITE} strokeWidth="2.200" />
    </>
  ),
  layers: (
    <>
      <path d="M32 35l26 12-26 12L6 47Z" fill={INK} />
      <circle cx="32" cy="47" r="1.600" fill={GOLD} stroke="none" />
      <path d="M32 22l26 12-26 12L6 34Z" fill={BLUE_SOFT} />
      <path d="M32 28l14 6-14 6-14-6Z" fill="none" strokeWidth="1.100" strokeDasharray="2 2" />
      <path d="M32 8l26 12-26 12L6 20Z" fill={GOLD} />
      <path d="M32 8l26 12-26 12L6 20Z" fill="url(#kh-dots)" stroke="none" />
      <path d="M32 13.500l15 6.500-15 6.500L17 20Z" fill="none" strokeWidth="1.100" />
    </>
  ),
  workshop: (
    <>
      <rect x="3" y="5" width="58" height="5" rx="2.500" fill={INK} />
      <rect x="6" y="10" width="52" height="33" rx="3" fill={WHITE} />
      <path d="M11 35l9-9 7 5.500 8-12 11 13" stroke={BLUE} strokeWidth="1.800" />
      <circle cx="20" cy="26" r="1.700" fill={GOLD} strokeWidth="1.100" />
      <circle cx="35" cy="19.500" r="1.700" fill={GOLD} strokeWidth="1.100" />
      <circle cx="46" cy="32.500" r="1.700" fill={GOLD} strokeWidth="1.100" />
      <path d="M11 39h44" stroke={NAVY_300} strokeWidth="1" strokeDasharray="1.500 2.500" />
      <rect x="43" y="14" width="11" height="9" rx="1.500" fill={GOLD_SOFT} strokeWidth="1.200" transform="rotate(5 48.500 18.500)" />
      <path d="M45 17.500h6.500M45 20.500h4" stroke={NAVY_500} strokeWidth="1" transform="rotate(5 48.500 18.500)" />
      <path d="M19 43l-5 16M45 43l5 16M32 43v16" strokeWidth="2.200" />
      <path d="M13 53h38" strokeWidth="1.300" />
    </>
  ),
} satisfies Record<string, ReactNode>;
