import type { ReactNode } from "react";
import { rulerTicks, sparkPath, starPath, ticks } from "./geometry";
import { BLUE, BLUE_SOFT, GOLD, GOLD_SOFT, INK, NAVY_300, NAVY_400, NAVY_500, SAND, SUCCESS, SUCCESS_BG, WHITE } from "./palette";

/** What a thing is or means: free, Arabic, open source, team, safe… Same flat rules as icons-build.tsx. */

const compassNeedle = "rotate(38 32 32)";

export const TRAIT_ICONS = {
  gift: (
    <>
      <rect x="9" y="28" width="46" height="28" rx="3" fill={GOLD} />
      <rect x="9" y="28" width="46" height="28" rx="3" fill="url(#kh-dots)" stroke="none" />
      <rect x="6" y="19" width="52" height="11" rx="3" fill={GOLD_SOFT} />
      <rect x="28" y="19" width="8" height="37" fill={BLUE} />
      <path d="M32 19c-5-1-12-3-12-8 0-3 3-4.500 6-3.500 4 1.500 6 6 6 11.500ZM32 19c5-1 12-3 12-8 0-3-3-4.500-6-3.500-4 1.500-6 6-6 11.500Z" fill={BLUE_SOFT} />
      <circle cx="32" cy="19" r="3" fill={BLUE} />
      <path d="M13 40h9M13 45h6" stroke={INK} strokeWidth="1.200" />
      <path d="M42 41h8M42 46h5" stroke={INK} strokeWidth="1.200" />
    </>
  ),
  arabic: (
    <>
      <path d="M32 5c14 0 25 8.500 25 20S46 45 32 45c-2.500 0-4.800-.3-7-.9L12 52l3-10.500C10.500 38 7 32 7 25 7 13.500 18 5 32 5Z" fill={WHITE} />
      <text x="31" y="35" textAnchor="middle" fontSize="27" fontWeight="700" fill={INK} stroke="none" fontFamily="'Readex Pro Variable', sans-serif">
        ع
      </text>
      <path d="M17 39h28" stroke={NAVY_300} strokeWidth="1.200" strokeDasharray="2 2.500" />
      <path d={sparkPath(47, 15, 6, 0.22)} fill={GOLD} strokeWidth="1.200" />
      <path d="M8 58h10M24 58h4M34 58h22" stroke={NAVY_400} strokeWidth="1.400" />
      <circle cx="21" cy="58" r="1" fill={GOLD} stroke="none" />
      <circle cx="31" cy="58" r="1" fill={GOLD} stroke="none" />
    </>
  ),
  globe: (
    <>
      <circle cx="32" cy="32" r="21" fill={BLUE_SOFT} />
      <path d="M17 24c4-4 10-4 12 0s-1 7-5 8-9-3-7-8Z" fill={SUCCESS} strokeWidth="1.200" />
      <path d="M35 37c4-2 9 0 10 4s-3 7-6 6-7-6-4-10Z" fill={SUCCESS} strokeWidth="1.200" />
      <ellipse cx="32" cy="32" rx="9.500" ry="21" fill="none" strokeWidth="1.200" />
      <path d="M11 32h42M14 21h36M14 43h36" strokeWidth="1.200" />
      <circle cx="32" cy="32" r="21" fill="none" />
      <ellipse cx="32" cy="32" rx="29" ry="9" transform="rotate(-24 32 32)" fill="none" strokeWidth="1.300" strokeDasharray="2 3" />
      <circle cx="56.200" cy="18.300" r="3" fill={GOLD} strokeWidth="1.200" />
    </>
  ),
  branch: (
    <>
      <path d="M16 13v38M16 38c0-8 7-10 18-10 7 0 12-2 12-10" strokeWidth="2.200" />
      <rect x="25" y="10" width="15" height="6" rx="3" fill={GOLD_SOFT} strokeWidth="1.200" />
      <rect x="25" y="48" width="19" height="6" rx="3" fill={SAND} strokeWidth="1.200" />
      <circle cx="16" cy="13" r="5.500" fill={GOLD} />
      <circle cx="16" cy="51" r="5.500" fill={WHITE} />
      <circle cx="16" cy="51" r="1.700" fill={INK} stroke="none" />
      <circle cx="46" cy="18" r="5.500" fill={BLUE} />
      <circle cx="46" cy="18" r="1.700" fill={WHITE} stroke="none" />
      <circle cx="16" cy="29" r="1.500" fill={INK} stroke="none" />
    </>
  ),
  calendar: (
    <>
      <rect x="6" y="12" width="52" height="46" rx="7" fill={WHITE} />
      <path d="M6 19a7 7 0 0 1 7-7h38a7 7 0 0 1 7 7v7H6Z" fill={INK} />
      <path d="M19 7v9M45 7v9" strokeWidth="3.400" />
      <path d="M19 7v9M45 7v9" stroke={GOLD} strokeWidth="1.400" />
      <circle cx="32" cy="19" r="1.300" fill={NAVY_400} stroke="none" />
      <g fill={NAVY_300} stroke="none">
        <rect x="12.500" y="31" width="7" height="5.500" rx="1.500" />
        <rect x="23" y="31" width="7" height="5.500" rx="1.500" />
        <rect x="33.500" y="31" width="7" height="5.500" rx="1.500" />
        <rect x="44" y="31" width="7" height="5.500" rx="1.500" />
        <rect x="12.500" y="41" width="7" height="5.500" rx="1.500" />
        <rect x="23" y="41" width="7" height="5.500" rx="1.500" />
        <rect x="44" y="41" width="7" height="5.500" rx="1.500" />
      </g>
      <rect x="32.500" y="40" width="9" height="7.500" rx="2" fill={GOLD} />
      <path d="M34.500 43.800l1.700 1.700 3-3.400" stroke={INK} strokeWidth="1.400" />
      <path d="M12 52h40" stroke={NAVY_300} strokeWidth="1" strokeDasharray="1.500 2.500" />
    </>
  ),
  learn: (
    <>
      <path d="M32 7l29 13.500L32 34 3 20.500Z" fill={INK} />
      <path d="M14 28.500V39c0 4.500 8 8.500 18 8.500S50 43.500 50 39V28.500L32 36.500Z" fill={BLUE_SOFT} />
      <path d="M14 35c4 3.500 10 5.500 18 5.500S46 38.500 50 35" stroke={NAVY_400} strokeWidth="1.100" />
      <path d="M32 20.500l22 3.500v13" stroke={GOLD} strokeWidth="1.800" />
      <circle cx="32" cy="20.500" r="2.200" fill={GOLD} strokeWidth="1.200" />
      <circle cx="54" cy="40" r="3" fill={GOLD} strokeWidth="1.200" />
      <path d="M52 43l-1 7M54 43v8M56 43l1 7" stroke={GOLD} strokeWidth="1.300" />
      <path d="M8 52h26M8 57h18" stroke={NAVY_300} strokeWidth="1.500" />
    </>
  ),
  star: (
    <>
      <path d={starPath(32, 33, 26, 11, 5)} fill={GOLD} />
      <path d={starPath(32, 33, 26, 11, 5)} fill="url(#kh-dots)" stroke="none" />
      <path d={starPath(32, 33, 18, 7.500, 5)} fill="none" strokeWidth="1.100" strokeDasharray="2 2" />
      <path d={ticks(32, 33, 0, 26, 5)} strokeWidth="1" />
      <circle cx="32" cy="33" r="2" fill={WHITE} strokeWidth="1.200" />
      <path d={sparkPath(56, 9, 5, 0.22)} fill={GOLD_SOFT} strokeWidth="1.200" />
      <path d="M7 11v5M4.500 13.500h5" stroke={GOLD} strokeWidth="1.500" />
    </>
  ),
  puzzle: (
    <>
      <path d="M10 18h13a6 6 0 1 1 12 0h13v13a6 6 0 1 0 0 12v13H35a6 6 0 1 0-12 0H10V43a6 6 0 1 1 0-12Z" fill={GOLD} />
      <path
        d="M10 18h13a6 6 0 1 1 12 0h13v13a6 6 0 1 0 0 12v13H35a6 6 0 1 0-12 0H10V43a6 6 0 1 1 0-12Z"
        transform="translate(6.400 6.400) scale(.8)"
        fill="none"
        strokeWidth="1.100"
        strokeDasharray="2 2"
      />
      <circle cx="29" cy="36" r="2.200" fill={GOLD_SOFT} strokeWidth="1.200" />
      <path d={sparkPath(55, 8, 4.500, 0.22)} fill={GOLD_SOFT} strokeWidth="1.100" />
    </>
  ),
  community: (
    <>
      <path d="M2 52c0-8 4.500-13 10.500-13 1.800 0 3.500.4 5 1.200-2.800 3-4 7-4 11.800Z" fill={BLUE_SOFT} />
      <circle cx="11.500" cy="27" r="6" fill={BLUE} />
      <path d="M62 52c0-8-4.500-13-10.500-13-1.800 0-3.500.4-5 1.200 2.800 3 4 7 4 11.800Z" fill={BLUE_SOFT} />
      <circle cx="52.500" cy="27" r="6" fill={WHITE} />
      <path d="M14 55c0-10 8-17 18-17s18 7 18 17Z" fill={GOLD} />
      <path d="M24 46h16" stroke={INK} strokeWidth="1.200" strokeDasharray="2 2" />
      <circle cx="32" cy="20" r="8.500" fill={SAND} />
      <path d={sparkPath(32, 5, 3, 0.25)} fill={GOLD} stroke="none" />
      <path d="M20 24c2.500-5 7-7 12-7" stroke={NAVY_300} strokeWidth="1" strokeDasharray="1.500 2" />
    </>
  ),
  compass: (
    <>
      <circle cx="32" cy="32" r="26" fill={WHITE} />
      <path d={ticks(32, 32, 22.500, 25, 48)} strokeWidth="1" />
      <path d={ticks(32, 32, 20.500, 25, 4)} strokeWidth="1.800" />
      <circle cx="32" cy="32" r="18" fill={SAND} />
      <circle cx="32" cy="32" r="12" fill="none" strokeWidth="1" strokeDasharray="1.500 2.500" />
      <g transform={compassNeedle}>
        <path d="M32 10.500l6 21.500H26Z" fill={GOLD} />
        <path d="M32 53.500L38 32H26Z" fill={INK} />
      </g>
      <circle cx="32" cy="32" r="2.600" fill={WHITE} strokeWidth="1.200" />
    </>
  ),
  spark: (
    <>
      <path d={sparkPath(26, 32, 23, 0.16)} fill={GOLD} />
      <path d={sparkPath(26, 32, 23, 0.16)} fill="url(#kh-dots)" stroke="none" />
      <path d={sparkPath(26, 32, 9, 0.3)} fill={GOLD_SOFT} strokeWidth="1.200" />
      <path d={sparkPath(51, 14, 9.500, 0.2)} fill={BLUE_SOFT} />
      <path d={sparkPath(49, 49, 7, 0.2)} fill={GOLD_SOFT} />
      <circle cx="8" cy="9" r="1.500" fill={GOLD} stroke="none" />
      <circle cx="58" cy="34" r="1.300" fill={INK} stroke="none" />
      <path d="M10 56v5M7.500 58.500h5" stroke={GOLD} strokeWidth="1.500" />
    </>
  ),
  eye: (
    <>
      <path d="M3 32c7-13 17-19 29-19s22 6 29 19c-7 13-17 19-29 19S10 45 3 32Z" fill={WHITE} />
      <circle cx="32" cy="32" r="12.500" fill={BLUE} />
      <path d={ticks(32, 32, 7.500, 12, 20)} stroke={BLUE_SOFT} strokeWidth="1" />
      <circle cx="32" cy="32" r="5" fill={INK} />
      <circle cx="28" cy="28" r="2" fill={WHITE} stroke="none" />
      <path d="M12 24c5-4.500 11-6.500 20-6.500" stroke={NAVY_300} strokeWidth="1" />
      <path d="M5 12V8a3 3 0 0 1 3-3h4M59 12V8a3 3 0 0 0-3-3h-4M5 52v4a3 3 0 0 0 3 3h4M59 52v4a3 3 0 0 1-3 3h-4" stroke={GOLD} strokeWidth="2.200" />
    </>
  ),
  shield: (
    <>
      <path d="M32 4L10 12v17c0 14 9 23 22 28Z" fill={INK} />
      <path d="M32 4l22 8v17c0 14-9 23-22 28Z" fill={NAVY_500} />
      <path d="M32 9.500L15 15.800V29c0 10.500 6.500 17.500 17 22 10.500-4.500 17-11.500 17-22V15.800Z" fill="none" stroke={NAVY_300} strokeWidth="1" />
      <path d="M21.500 31l7.500 7.500L44 23" stroke={GOLD} strokeWidth="3.600" />
      <circle cx="17" cy="17" r="1.200" fill={GOLD} stroke="none" />
      <circle cx="47" cy="17" r="1.200" fill={GOLD} stroke="none" />
    </>
  ),
  quote: (
    <>
      <rect x="5" y="7" width="54" height="44" rx="11" fill={INK} />
      <path d="M22 51l-2 9 11-9Z" fill={INK} />
      <path d="M13 38c0-9 4-14 11-16.500l2 3.200C22 26 20.500 28.500 20.300 31.500H27V41H13ZM33 38c0-9 4-14 11-16.500l2 3.200C42 26 40.500 28.500 40.300 31.500H47V41H33Z" fill={GOLD} stroke="none" />
      <path d="M11 13h6M47 13h6" stroke={NAVY_400} strokeWidth="1.300" />
      <circle cx="53" cy="45" r="1.200" fill={NAVY_400} stroke="none" />
    </>
  ),
  form: (
    <>
      <path d="M14 4h26l13 13v38a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z" fill={WHITE} />
      <path d="M40 4v13h13" fill={BLUE_SOFT} />
      <rect x="15" y="23" width="14" height="2.600" rx="1.300" fill={INK} stroke="none" />
      <rect x="15" y="29" width="25" height="5" rx="2" fill="none" strokeWidth="1.200" />
      <rect x="15" y="38" width="25" height="5" rx="2" fill="none" strokeWidth="1.200" />
      <path d="M18 31.500h8M18 40.500h12" stroke={NAVY_300} strokeWidth="1.100" />
      <path d="M15 52c3-4 4 3 7-1s3-1 5-1" stroke={NAVY_500} strokeWidth="1.200" />
      <circle cx="46" cy="48" r="9" fill={SUCCESS} />
      <path d="M41.500 48l3.200 3.200 6-7" stroke={WHITE} strokeWidth="2.200" />
    </>
  ),
  check: (
    <>
      <path d={starPath(32, 32, 27, 22.500, 12)} fill={SUCCESS} />
      <circle cx="32" cy="32" r="17" fill="none" stroke={WHITE} strokeWidth="1" strokeDasharray="1.500 3" />
      <path d="M21 32l8 8 14-16" stroke={WHITE} strokeWidth="4.200" />
    </>
  ),
  trophy: (
    <>
      <path d="M18 7h28v14a14 14 0 0 1-28 0Z" fill={GOLD} />
      <path d="M18 7h28v14a14 14 0 0 1-28 0Z" fill="url(#kh-dots)" stroke="none" />
      <path d="M18 11H8c0 9 4 14 11 15M46 11h10c0 9-4 14-11 15" strokeWidth="2.400" />
      <path d="M32 35v10" strokeWidth="3" />
      <rect x="21" y="45" width="22" height="5" rx="2" fill={GOLD_SOFT} />
      <rect x="17" y="50" width="30" height="8" rx="2.500" fill={INK} />
      <path d="M24 54h16" stroke={GOLD} strokeWidth="1.200" />
      <path d={starPath(32, 20, 6.500, 2.800, 5)} fill={WHITE} strokeWidth="1.200" />
      <path d="M23 11v9" stroke={WHITE} strokeWidth="1.600" />
    </>
  ),
  grant: (
    <>
      <path d="M13 46.500v8.500a4.500 4.500 0 0 0 4.500 4.500h29a4.500 4.500 0 0 0 4.500-4.500v-8.500Z" fill={GOLD} />
      <rect x="13" y="38" width="38" height="9" rx="4.500" fill={GOLD_SOFT} />
      <rect x="13" y="29" width="38" height="9" rx="4.500" fill={GOLD} />
      <rect x="13" y="20" width="38" height="9" rx="4.500" fill={GOLD_SOFT} />
      <path d={rulerTicks(19, 41.500, 8, 3.800, 2.500)} strokeWidth="1" />
      <path d={rulerTicks(19, 23.500, 8, 3.800, 2.500)} strokeWidth="1" />
      <path d={rulerTicks(19, 32.500, 8, 3.800, 2.500)} strokeWidth="1" />
      <path d={rulerTicks(19, 51.500, 8, 3.800, 2.500)} strokeWidth="1" />
      <ellipse cx="32" cy="17" rx="19" ry="6.500" fill={GOLD} />
      <ellipse cx="32" cy="17" rx="13" ry="4" fill="none" strokeWidth="1" strokeDasharray="1.500 2" />
      <path d="M32 12.500v9M35 14.500c-1-1.500-6-1.500-6 .5s6 1.500 6 3.500-5 2-6 .5" strokeWidth="1.200" />
    </>
  ),
  sprout: (
    <>
      <path d="M32 48V28" strokeWidth="2.400" />
      <path d="M32 34c-1-9-8-14-18-13 0 9 6 15 18 13Z" fill={SUCCESS} />
      <path d="M32 33c-3-3-8-7-13-8" strokeWidth="1.100" stroke={SUCCESS_BG} />
      <path d="M32 28c1-9 8-14 18-13 0 9-6 15-18 13Z" fill={GOLD} />
      <path d="M33 27c3-3 8-7 12-8" strokeWidth="1.100" />
      <rect x="15" y="43" width="34" height="7" rx="3.500" fill={GOLD_SOFT} />
      <path d="M19 50h26l-3 9H22Z" fill={GOLD} />
      <path d="M19 50h26l-3 9H22Z" fill="url(#kh-hatch)" stroke="none" />
      <path d="M26 46.500h12" strokeWidth="1" />
      <path d="M9 59h46" stroke={NAVY_300} strokeWidth="1.300" />
      <circle cx="53" cy="30" r="1.300" fill={GOLD} stroke="none" />
      <circle cx="10" cy="40" r="1.300" fill={SUCCESS} stroke="none" />
    </>
  ),
  briefcase: (
    <>
      <path d="M23 17v-4a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4" strokeWidth="2.400" />
      <rect x="5" y="17" width="54" height="38" rx="7" fill={INK} />
      <path d="M5 33c9 5 18 7 27 7s18-2 27-7" stroke={NAVY_400} strokeWidth="1.300" />
      <rect x="26" y="29" width="12" height="11" rx="3" fill={GOLD} />
      <circle cx="32" cy="34.500" r="1.400" fill={INK} stroke="none" />
      <circle cx="11" cy="22" r="1.100" fill={GOLD} stroke="none" />
      <circle cx="53" cy="22" r="1.100" fill={GOLD} stroke="none" />
      <circle cx="11" cy="50" r="1.100" fill={GOLD} stroke="none" />
      <circle cx="53" cy="50" r="1.100" fill={GOLD} stroke="none" />
      <path d="M13 45h10M41 45h10" stroke={NAVY_500} strokeWidth="1.300" />
    </>
  ),
  heart: (
    <>
      <path d="M32 55C14 42 7 32 7 22c0-7 5-12 12-12 5 0 10 3 13 8 3-5 8-8 13-8 7 0 12 5 12 12 0 10-7 20-25 33Z" fill={GOLD} />
      <path d="M32 55C14 42 7 32 7 22c0-7 5-12 12-12 5 0 10 3 13 8 3-5 8-8 13-8 7 0 12 5 12 12 0 10-7 20-25 33Z" fill="url(#kh-dots)" stroke="none" />
      <path
        d="M32 55C14 42 7 32 7 22c0-7 5-12 12-12 5 0 10 3 13 8 3-5 8-8 13-8 7 0 12 5 12 12 0 10-7 20-25 33Z"
        transform="translate(6.400 6.800) scale(.8)"
        fill="none"
        strokeWidth="1.100"
        strokeDasharray="2 2"
      />
      <path d={sparkPath(54, 8, 4.500, 0.22)} fill={GOLD_SOFT} strokeWidth="1.100" />
    </>
  ),
} satisfies Record<string, ReactNode>;
