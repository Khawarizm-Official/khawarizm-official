import type { ReactNode } from "react";
import { sparkPath } from "./geometry";
import { BLUE, BLUE_SOFT, GOLD, GOLD_SOFT, INK, NAVY_300, NAVY_400, NAVY_500, SUCCESS, WHITE } from "./palette";

/** Ways to reach us and the social channels: same flat rules as icons-build.tsx. */
export const REACH_ICONS = {
  chat: (
    <>
      <path d="M32 5C17.600 5 6 15.600 6 28.800c0 5.500 2 10.500 5.400 14.500L8 55l12.600-3.800C24 53 28 54 32 54c14.400 0 26-10.600 26-24.800S46.400 5 32 5Z" fill={SUCCESS} />
      <circle cx="32" cy="29.500" r="19.500" fill="none" stroke={WHITE} strokeWidth="1" strokeDasharray="1.500 3" />
      <path d="M23.500 19.500c-2 1-3 3.500-2 7 2 7 9 13 15.500 15 3 .8 5-.6 6-2.500l-.5-3-5.500-3-3 2.500c-3-1.500-6.500-5-8-8l2.500-3-1.500-5.500Z" fill={WHITE} strokeWidth="1.200" />
      <path d="M43 15c3 1.500 5 4 6 7" stroke={WHITE} strokeWidth="1.500" />
    </>
  ),
  mail: (
    <>
      <rect x="13" y="8" width="38" height="28" rx="3" fill={WHITE} />
      <path d="M19 15h18M19 20h24M19 25h14" stroke={NAVY_300} strokeWidth="1.400" />
      <circle cx="44" cy="26" r="3.500" fill={GOLD} strokeWidth="1.200" />
      <path d="M6 31a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4Z" fill={GOLD_SOFT} />
      <path d="M6 29l26 17 26-17" />
      <path d="M6 53l19-14M58 53L39 39" strokeWidth="1.200" stroke={NAVY_400} />
      <circle cx="32" cy="46" r="3.500" fill={GOLD} strokeWidth="1.200" />
    </>
  ),
  phone: (
    <>
      <path d="M16 6c-4 1.500-6 5-5 11 3 17 18 33 36 38 5 1 9-1 10-5l-1-5-9-5-5 5c-7-3-15-11-17-18l5-5-5-9Z" fill={BLUE} />
      <path d="M19 12l3.500 6.500M46 40l6.500 3.500" stroke={BLUE_SOFT} strokeWidth="1.300" />
      <circle cx="17.500" cy="12.500" r=".9" fill={BLUE_SOFT} stroke="none" />
      <path d="M42 9c7 .8 12.500 6.500 13.500 13.500M42 16c3.500.6 6.500 3.500 7 7" stroke={GOLD} strokeWidth="2.400" />
    </>
  ),
  play: (
    <>
      <rect x="4" y="8" width="56" height="38" rx="7" fill={INK} />
      <circle cx="32" cy="27" r="11" fill="none" stroke={NAVY_500} strokeWidth="1.300" />
      <path d="M28.500 20.500l11 6.500-11 6.500Z" fill={GOLD} strokeWidth="1.300" />
      <path d="M9 41h8M47 41h8" stroke={NAVY_400} strokeWidth="1.300" />
      <path d="M8 54h48" stroke={NAVY_300} strokeWidth="2.400" />
      <path d="M8 54h27" stroke={GOLD} strokeWidth="2.400" />
      <circle cx="35" cy="54" r="2.800" fill={WHITE} />
    </>
  ),
  facebook: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="14" fill={BLUE} />
      <rect x="10.500" y="10.500" width="43" height="43" rx="10" fill="none" stroke={WHITE} strokeWidth="1" strokeDasharray="1.500 3" />
      <path d="M35 55V36h6l1-7.500h-7v-4.500c0-2.200 1-3.500 3.500-3.500H42V13.500h-6C30 13.500 27 17 27 22.500v6h-5V36h5v19Z" fill={WHITE} stroke="none" />
    </>
  ),
  camera: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="14" fill={GOLD} />
      <rect x="10.500" y="10.500" width="43" height="43" rx="10" fill="none" strokeWidth="1" strokeDasharray="1.500 3" />
      <rect x="16" y="16" width="32" height="32" rx="9.500" fill="none" strokeWidth="2" />
      <circle cx="32" cy="32" r="8.500" fill={WHITE} />
      <circle cx="32" cy="32" r="4" fill={BLUE} strokeWidth="1.200" />
      <circle cx="31" cy="31" r="1" fill={WHITE} stroke="none" />
      <circle cx="42.500" cy="21.500" r="2.200" fill={INK} stroke="none" />
    </>
  ),
  note: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="14" fill={INK} />
      <rect x="10.500" y="10.500" width="43" height="43" rx="10" fill="none" stroke={NAVY_400} strokeWidth="1" strokeDasharray="1.500 3" />
      <circle cx="25" cy="43" r="7" fill={GOLD} />
      <path d="M32 43V16c1 7 6.500 10 13 10" stroke={GOLD} strokeWidth="3.600" />
      <path d={sparkPath(46, 42, 5, 0.2)} fill={BLUE_SOFT} stroke="none" />
      <circle cx="49" cy="50" r="1.100" fill={NAVY_300} stroke="none" />
    </>
  ),
  linkedin: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="14" fill={BLUE} />
      <rect x="10.500" y="10.500" width="43" height="43" rx="10" fill="none" stroke={WHITE} strokeWidth="1" strokeDasharray="1.500 3" />
      <circle cx="19.500" cy="20.500" r="3.800" fill={WHITE} stroke="none" />
      <rect x="16" y="28" width="7" height="19" rx="1.500" fill={WHITE} stroke="none" />
      <path d="M28 28h6.500v3c1.500-2.300 4-3.500 7-3.500 6 0 8.500 3.800 8.500 10V47h-7v-9c0-3-1-4.800-3.800-4.800S35 35 35 38v9h-7Z" fill={WHITE} stroke="none" />
    </>
  ),
  link: (
    <>
      <rect x="3" y="24" width="32" height="17" rx="8.500" fill={BLUE_SOFT} transform="rotate(-35 19 32.500)" />
      <rect x="9" y="28.500" width="20" height="8" rx="4" fill="none" strokeWidth="1.200" transform="rotate(-35 19 32.500)" />
      <rect x="29" y="24" width="32" height="17" rx="8.500" fill={GOLD} transform="rotate(-35 45 32.500)" />
      <rect x="35" y="28.500" width="20" height="8" rx="4" fill="none" strokeWidth="1.200" transform="rotate(-35 45 32.500)" />
      <path d="M26.500 36l11-8" stroke={INK} strokeWidth="2.600" />
      <path d="M8 12v4M6 14h4M55 50v4M53 52h4" stroke={GOLD} strokeWidth="1.500" />
    </>
  ),
} satisfies Record<string, ReactNode>;
