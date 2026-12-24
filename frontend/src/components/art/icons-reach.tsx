import type { ReactNode } from "react";
import { BLUE, BLUE_SOFT, GOLD, GOLD_DEEP, GOLD_SOFT, NAVY_300, NAVY_400, NAVY_500, WHITE } from "./palette";

/** Real brand colours, flat (Instagram's gradient is flattened to its magenta). */
const FB = "#1877F2";
const LI = "#0A66C2";
const IG = "#E1306C";
const YT = "#FF0000";
const TT = "#010101";
const TT_CYAN = "#25F4EE";
const TT_RED = "#FE2C55";
const WA = "#25D366";

/** Ways to reach us and the social channels: same flat rules as icons-build.tsx. */
export const REACH_ICONS = {
  chat: (
    <>
      <path d="M32 5C17.600 5 6 15.600 6 28.800c0 5.500 2 10.500 5.400 14.500L8 55l12.600-3.800C24 53 28 54 32 54c14.400 0 26-10.600 26-24.800S46.400 5 32 5Z" fill={WA} />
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
      <rect x="6" y="6" width="52" height="52" rx="14" fill={YT} />
      <rect x="10.500" y="10.500" width="43" height="43" rx="10" fill="none" stroke={WHITE} strokeWidth="1" strokeDasharray="1.500 3" />
      <rect x="14" y="19" width="36" height="26" rx="8" fill={WHITE} stroke="none" />
      <path d="M28 25.500l10 6.500-10 6.500Z" fill={YT} stroke="none" />
    </>
  ),
  facebook: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="14" fill={FB} />
      <rect x="10.500" y="10.500" width="43" height="43" rx="10" fill="none" stroke={WHITE} strokeWidth="1" strokeDasharray="1.500 3" />
      <path d="M35 55V36h6l1-7.500h-7v-4.500c0-2.200 1-3.500 3.500-3.500H42V13.500h-6C30 13.500 27 17 27 22.500v6h-5V36h5v19Z" fill={WHITE} stroke="none" />
    </>
  ),
  camera: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="14" fill={IG} />
      <rect x="10.500" y="10.500" width="43" height="43" rx="10" fill="none" stroke={WHITE} strokeWidth="1" strokeDasharray="1.500 3" />
      <rect x="16" y="16" width="32" height="32" rx="9.500" fill="none" stroke={WHITE} strokeWidth="3.600" />
      <circle cx="32" cy="32" r="7.500" fill="none" stroke={WHITE} strokeWidth="3.600" />
      <circle cx="42.500" cy="21.500" r="2.400" fill={WHITE} stroke="none" />
    </>
  ),
  note: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="14" fill={TT} stroke={NAVY_500} />
      <rect x="10.500" y="10.500" width="43" height="43" rx="10" fill="none" stroke={WHITE} strokeWidth="1" strokeDasharray="1.500 3" />
      <g fill="none" strokeLinecap="round" stroke="none">
        <g transform="translate(-1.800 -1.200)">
          <circle cx="25" cy="42" r="7" fill={TT_CYAN} />
          <path d="M32 42V16c1 7 6.500 10 13 10" stroke={TT_CYAN} strokeWidth="4.600" />
        </g>
        <g transform="translate(1.800 1.200)">
          <circle cx="25" cy="42" r="7" fill={TT_RED} />
          <path d="M32 42V16c1 7 6.500 10 13 10" stroke={TT_RED} strokeWidth="4.600" />
        </g>
        <circle cx="25" cy="42" r="7" fill={WHITE} />
        <path d="M32 42V16c1 7 6.500 10 13 10" stroke={WHITE} strokeWidth="4.600" />
      </g>
    </>
  ),
  linkedin: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="14" fill={LI} />
      <rect x="10.500" y="10.500" width="43" height="43" rx="10" fill="none" stroke={WHITE} strokeWidth="1" strokeDasharray="1.500 3" />
      <circle cx="19.500" cy="20.500" r="3.800" fill={WHITE} stroke="none" />
      <rect x="16" y="28" width="7" height="19" rx="1.500" fill={WHITE} stroke="none" />
      <path d="M28 28h6.500v3c1.500-2.300 4-3.500 7-3.500 6 0 8.500 3.800 8.500 10V47h-7v-9c0-3-1-4.800-3.800-4.800S35 35 35 38v9h-7Z" fill={WHITE} stroke="none" />
    </>
  ),
  link: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="14" fill={GOLD_DEEP} />
      <rect x="10.500" y="10.500" width="43" height="43" rx="10" fill="none" stroke={WHITE} strokeWidth="1" strokeDasharray="1.500 3" />
      <g transform="rotate(-45 32 32)" fill="none" stroke={WHITE} strokeWidth="4.200">
        <rect x="9" y="26" width="25" height="12" rx="6" />
        <rect x="30" y="26" width="25" height="12" rx="6" />
        <path d="M25 32h14" />
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;
