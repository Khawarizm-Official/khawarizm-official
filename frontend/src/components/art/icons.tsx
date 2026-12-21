import type { ReactNode } from "react";
import { Ground, Shine } from "./parts";
import { BLUE, BLUE_SOFT, CREAM, GOLD, GOLD_LIGHT, INK, NAVY_400, SUCCESS, WHITE } from "./palette";

/*
 * Hand-drawn icon set, 64×64 box. House rules (CRAFT.md §1): 1.75px ink line with round joins, two-layer fills
 * (gradient from the shared defs + a short white highlight), one small gold detail, nothing taken from an icon pack.
 * Every drawing is inside <g stroke=INK> — a shape that must not be outlined sets stroke="none".
 */

const gold = "url(#kh-gold)";
const goldH = "url(#kh-gold-h)";
const navy = "url(#kh-navy)";
const blue = "url(#kh-blue)";
const green = "url(#kh-green)";
const paper = "url(#kh-paper)";
const sand = "url(#kh-sand)";

const ICONS = {
  /* ───────── what we build ───────── */
  web: (
    <>
      <Ground />
      <rect x="6" y="10" width="52" height="43" rx="6" fill={paper} />
      <path d="M6 16a6 6 0 0 1 6-6h40a6 6 0 0 1 6 6v6H6Z" fill={navy} />
      <circle cx="13" cy="16" r="1.7" fill={GOLD} stroke="none" />
      <circle cx="18.500" cy="16" r="1.7" fill={NAVY_400} stroke="none" />
      <circle cx="24" cy="16" r="1.7" fill={CREAM} stroke="none" />
      <rect x="12" y="28" width="23" height="4.500" rx="2.250" fill={INK} stroke="none" />
      <rect x="12" y="35.500" width="16" height="2.600" rx="1.300" fill={GOLD_LIGHT} stroke="none" />
      <rect x="12" y="41.500" width="12" height="6.500" rx="3.250" fill={gold} />
      <rect x="39" y="27" width="13" height="21" rx="3" fill={BLUE_SOFT} />
      <path d="M39 44l4.500-6 3.500 4 2.500-3 2.500 5Z" fill={blue} stroke="none" />
      <circle cx="47.500" cy="32.500" r="2" fill={GOLD} stroke="none" />
      <Shine d="M9 12.500h22" />
    </>
  ),
  app: (
    <>
      <Ground rx="14" />
      <rect x="17" y="5" width="30" height="53" rx="7" fill={navy} />
      <rect x="20.500" y="11" width="23" height="41" rx="3.500" fill={paper} />
      <rect x="27" y="7.200" width="10" height="2" rx="1" fill={NAVY_400} stroke="none" />
      <rect x="23" y="14.500" width="8" height="8" rx="2" fill={gold} />
      <rect x="33" y="14.500" width="8" height="8" rx="2" fill={BLUE_SOFT} />
      <path d="M23 43v-8M29 43v-14M35 43v-10M41 43V31" stroke={INK} strokeWidth="3.200" />
      <path d="M23 34l6-6 6 3 6-7" stroke={GOLD} strokeWidth="1.750" />
      <rect x="27" y="47" width="10" height="2" rx="1" fill={INK} fillOpacity=".25" stroke="none" />
      <Shine d="M19 13v30" />
    </>
  ),
  "ai-chat": (
    <>
      <Ground rx="17" />
      <path d="M8 14a6 6 0 0 1 6-6h30a6 6 0 0 1 6 6v19a6 6 0 0 1-6 6H27l-9 9v-9h-4a6 6 0 0 1-6-6Z" fill={paper} />
      <rect x="14" y="16" width="22" height="3.200" rx="1.600" fill={INK} stroke="none" />
      <rect x="14" y="23" width="30" height="2.600" rx="1.300" fill={NAVY_400} stroke="none" />
      <rect x="14" y="29" width="17" height="2.600" rx="1.300" fill={NAVY_400} stroke="none" />
      <path d="M47 28c1.500 8 4 11 12 12.500-8 1.500-10.500 4.500-12 12.500-1.500-8-4-11-12-12.500 8-1.500 10.500-4.500 12-12.500Z" fill={goldH} />
      <path d="M55 15v7M51.500 18.500h7" stroke={GOLD} strokeWidth="1.600" />
      <Shine d="M10 12h26" />
    </>
  ),
  automation: (
    <>
      <Ground rx="22" />
      <rect x="4" y="21" width="17" height="20" rx="4.500" fill={paper} />
      <path d="M8 27h9M8 32h9M8 36h5" stroke={NAVY_400} strokeWidth="1.600" />
      <path d="M32 18l11 6.500v13L32 44l-11-6.500v-13Z" fill={goldH} />
      <path d="M33 25l-4 7h4l-2.500 6.500 7-9h-4.500l3-4.500Z" fill={WHITE} stroke="none" />
      <rect x="43" y="21" width="17" height="20" rx="4.500" fill={paper} />
      <path d="M47.500 31l3 3.500 6-7" stroke={SUCCESS} strokeWidth="2.400" />
      <path d="M21 31h2.500M40.500 31H43" stroke={INK} strokeWidth="2" />
      <path d="M22 50c6 5 14 5 20 0M39 48l3.500 2-1.500 3.800" stroke={NAVY_400} strokeWidth="1.700" />
    </>
  ),
  /* ───────── how we work ───────── */
  design: (
    <>
      <Ground rx="15" />
      <path d="M32 5l13 24-7 15H26l-7-15Z" fill={navy} />
      <path d="M32 5v30" stroke={GOLD_LIGHT} strokeWidth="1.600" />
      <circle cx="32" cy="31" r="3.200" fill={gold} />
      <rect x="23" y="44" width="18" height="6" rx="2.500" fill={goldH} />
      <path d="M26 52h12l-2 6h-8Z" fill={paper} />
      <Shine d="M27 12l-6 16" />
    </>
  ),
  code: (
    <>
      <Ground />
      <rect x="6" y="10" width="52" height="42" rx="7" fill={navy} />
      <circle cx="14" cy="17" r="1.700" fill={GOLD} stroke="none" />
      <circle cx="19.500" cy="17" r="1.700" fill={NAVY_400} stroke="none" />
      <circle cx="25" cy="17" r="1.700" fill={CREAM} stroke="none" />
      <path d="M24 29l-8 7 8 7M40 29l8 7-8 7" stroke={GOLD_LIGHT} strokeWidth="3" />
      <path d="M35 27l-6 18" stroke={BLUE_SOFT} strokeWidth="2.600" />
    </>
  ),
  rocket: (
    <>
      <Ground rx="12" />
      <path d="M32 4c10 7 14 18 11 33H21C18 22 22 11 32 4Z" fill={paper} />
      <path d="M32 4c4.500 3 8 7 10 13H22c2-6 5.500-10 10-13Z" fill={goldH} />
      <circle cx="32" cy="26" r="5.500" fill={blue} />
      <path d="M21 33l-9 8v7l10-5ZM43 33l9 8v7l-10-5Z" fill={gold} />
      <path d="M26 41c0 7 2.500 11 6 16 3.500-5 6-9 6-16Z" fill={GOLD_LIGHT} />
      <path d="M29.500 41c0 4 1 6.500 2.500 9 1.500-2.500 2.500-5 2.500-9Z" fill={WHITE} stroke="none" />
      <Shine d="M25 14c-2 5-2.500 12-1 18" />
    </>
  ),
  idea: (
    <>
      <Ground rx="12" />
      <path d="M32 5a17 17 0 0 0-9.500 31c2 1.500 3 3.500 3 6.500h13c0-3 1-5 3-6.500A17 17 0 0 0 32 5Z" fill={goldH} />
      <path d="M25 22c1-5 5-8 9-8" stroke={WHITE} strokeOpacity=".8" strokeWidth="2" />
      <path d="M27 24l5 6 5-6M32 30v10" stroke={INK} strokeWidth="1.600" />
      <rect x="25.500" y="43" width="13" height="4.500" rx="2" fill={navy} />
      <rect x="27.500" y="48.500" width="9" height="4.500" rx="2" fill={navy} />
      <path d="M8 24h5M51 24h5M12 10l4 4M52 10l-4 4" stroke={GOLD} strokeWidth="2" />
    </>
  ),
  plan: (
    <>
      <Ground rx="17" />
      <rect x="10" y="9" width="44" height="49" rx="6" fill={paper} />
      <rect x="22" y="5" width="20" height="10" rx="3.500" fill={navy} />
      <circle cx="32" cy="10" r="1.800" fill={GOLD} stroke="none" />
      <path d="M17 26l2.800 3 5-6M17 38l2.800 3 5-6" stroke={SUCCESS} strokeWidth="2.200" />
      <rect x="29" y="25" width="17" height="3" rx="1.500" fill={INK} stroke="none" />
      <rect x="29" y="37" width="12" height="3" rx="1.500" fill={INK} stroke="none" />
      <circle cx="21" cy="49" r="3" fill="none" stroke={NAVY_400} strokeDasharray="2 2" />
      <rect x="29" y="48" width="14" height="3" rx="1.500" fill={NAVY_400} stroke="none" />
    </>
  ),
  deliver: (
    <>
      <Ground rx="20" />
      <path d="M32 8l22 10-22 10L10 18Z" fill={goldH} />
      <path d="M10 18l22 10v25L10 43Z" fill={gold} />
      <path d="M54 18 32 28v25l22-10Z" fill="#C98E2C" />
      <path d="M21 13l22 10v5" stroke={INK} strokeWidth="1.600" />
      <path d="M10 18l22 10 22-10" stroke={INK} strokeOpacity=".5" strokeWidth="1.200" />
      <circle cx="47" cy="46" r="10" fill={green} />
      <path d="M42 46.500l3.500 3.500 6.500-7.500" stroke={WHITE} strokeWidth="2.600" />
    </>
  ),
  /* ───────── reach us ───────── */
  chat: (
    <>
      <Ground rx="17" />
      <path d="M32 6c14 0 25 9.500 25 22S46 50 32 50c-3 0-5.500-.4-8-1.200L11 55l3.500-11C10 40 7 34.500 7 28 7 15.500 18 6 32 6Z" fill={green} />
      <path d="M23.500 19c-2 1-3 3.500-2 7 2 7 9 13 15.500 15 3 .8 5-.6 6-2.500l-.5-3-5.500-3-3 2.500c-3-1.500-6.500-5-8-8l2.500-3-1.500-5.500Z" fill={WHITE} />
      <Shine d="M14 20c3-6 9-10 17-10" />
    </>
  ),
  mail: (
    <>
      <Ground rx="19" />
      <rect x="6" y="14" width="52" height="38" rx="6" fill={paper} />
      <path d="M6 20l26 19 26-19" fill={BLUE_SOFT} />
      <path d="M6 48l19-15M58 48L39 33" stroke={INK} strokeOpacity=".55" strokeWidth="1.300" />
      <circle cx="32" cy="39" r="4.800" fill={goldH} />
      <path d="M30 39h4M32 37v4" stroke={INK} strokeWidth="1.200" />
    </>
  ),
  phone: (
    <>
      <Ground rx="15" />
      <path d="M17 7c-4 1.500-6 5-5 11 3 17 18 33 36 38 5 1 9-1 10-5l-1-5-9-5-5 5c-7-3-15-11-17-18l5-5-5-9Z" fill={blue} />
      <path d="M44 8c6 1 11 6 12 12M42 15c3 .6 6 3 7 6" stroke={GOLD} strokeWidth="2.200" />
      <Shine d="M18 11c-2 1-3.500 3-3.500 6" />
    </>
  ),
  play: (
    <>
      <Ground rx="20" />
      <rect x="4" y="13" width="56" height="38" rx="12" fill={navy} />
      <path d="M26 22l16 10-16 10Z" fill={goldH} />
      <Shine d="M10 20c1-3 4-5 8-5" />
    </>
  ),
  facebook: (
    <>
      <Ground rx="19" />
      <rect x="7" y="7" width="50" height="50" rx="14" fill={blue} />
      <path d="M35 55V36h6l1-7.500h-7v-4.500c0-2.200 1-3.500 3.500-3.500H42V13.500h-6C30 13.500 27 17 27 22.500v6h-5V36h5v19Z" fill={WHITE} />
    </>
  ),
  camera: (
    <>
      <Ground rx="19" />
      <rect x="7" y="7" width="50" height="50" rx="14" fill={goldH} />
      <rect x="15" y="15" width="34" height="34" rx="10" fill="none" stroke={INK} strokeWidth="2" />
      <circle cx="32" cy="32" r="8.500" fill={paper} />
      <circle cx="32" cy="32" r="4" fill={blue} />
      <circle cx="42.500" cy="21.500" r="2.200" fill={INK} stroke="none" />
    </>
  ),
  note: (
    <>
      <Ground rx="19" />
      <rect x="7" y="7" width="50" height="50" rx="14" fill={navy} />
      <circle cx="26" cy="43" r="7" fill={goldH} />
      <path d="M33 43V17" stroke={GOLD_LIGHT} strokeWidth="3.400" />
      <path d="M33 17c1 6.500 6.500 9.500 13 9.500" stroke={GOLD_LIGHT} strokeWidth="3.400" />
      <path d="M22 41c0-2 1.500-3.500 3.500-3.500" stroke={WHITE} strokeOpacity=".8" strokeWidth="1.600" />
    </>
  ),
  linkedin: (
    <>
      <Ground rx="19" />
      <rect x="7" y="7" width="50" height="50" rx="14" fill={blue} />
      <circle cx="19.500" cy="20.500" r="3.800" fill={WHITE} stroke="none" />
      <rect x="16" y="28" width="7" height="19" rx="1.500" fill={WHITE} stroke="none" />
      <path d="M28 28h6.500v3c1.500-2.300 4-3.500 7-3.500 6 0 8.500 3.800 8.500 10V47h-7v-9c0-3-1-4.800-3.800-4.800S35 35 35 38v9h-7Z" fill={WHITE} stroke="none" />
    </>
  ),
  link: (
    <>
      <Ground rx="19" />
      <rect x="4" y="24" width="30" height="16" rx="8" fill={BLUE_SOFT} transform="rotate(-35 19 32)" />
      <rect x="28" y="26" width="30" height="16" rx="8" fill={goldH} transform="rotate(-35 43 34)" />
      <path d="M27 34l10-7" stroke={INK} strokeWidth="2.600" />
    </>
  ),
  /* ───────── what a thing is ───────── */
  gift: (
    <>
      <Ground rx="20" />
      <rect x="9" y="27" width="46" height="28" rx="4" fill={goldH} />
      <rect x="6" y="19" width="52" height="11" rx="4" fill={gold} />
      <rect x="28" y="19" width="8" height="36" fill={blue} />
      <path d="M32 19c-5-1-12-3-12-8 0-3 3-4.500 6-3.500 4 1.500 6 6 6 11.500ZM32 19c5-1 12-3 12-8 0-3-3-4.500-6-3.500-4 1.500-6 6-6 11.500Z" fill={BLUE_SOFT} />
      <Shine d="M12 33v17" />
    </>
  ),
  arabic: (
    <>
      <Ground rx="17" />
      <path d="M32 6c14 0 25 8.500 25 20S46 46 32 46c-2.500 0-4.800-.3-7-.9L12 53l3-10.500C10.500 39 7 33 7 26 7 14.500 18 6 32 6Z" fill={paper} />
      <text x="32" y="36" textAnchor="middle" fontSize="27" fontWeight="700" fill={INK} stroke="none" fontFamily="'Readex Pro Variable', sans-serif">
        ع
      </text>
      <path d="M44 13l1.600 3.600 3.600 1.600-3.600 1.600L44 23.400l-1.600-3.600-3.600-1.600 3.600-1.600Z" fill={gold} stroke="none" />
    </>
  ),
  globe: (
    <>
      <Ground rx="17" />
      <circle cx="32" cy="31" r="24" fill={BLUE_SOFT} />
      <ellipse cx="32" cy="31" rx="10.500" ry="24" fill="none" />
      <path d="M8 31h48M12 18h40M12 44h40" stroke={INK} strokeOpacity=".7" strokeWidth="1.300" />
      <path d="M19 22c4-3 9-2 11 2s-2 7-6 8-8-3-5-10Z" fill={green} stroke="none" fillOpacity=".9" />
      <circle cx="49" cy="14" r="7.500" fill={WHITE} />
      <circle cx="49" cy="14" r="3.800" fill={green} />
    </>
  ),
  branch: (
    <>
      <Ground rx="15" />
      <path d="M18 13v38M18 38c0-9 8-10 20-10 3 0 6-2 6-6" stroke={INK} strokeWidth="2.600" />
      <circle cx="18" cy="13" r="6.500" fill={goldH} />
      <circle cx="18" cy="51" r="6.500" fill={paper} />
      <circle cx="46" cy="18" r="6.500" fill={blue} />
    </>
  ),
  calendar: (
    <>
      <Ground rx="19" />
      <rect x="7" y="12" width="50" height="44" rx="7" fill={paper} />
      <path d="M7 19a7 7 0 0 1 7-7h36a7 7 0 0 1 7 7v7H7Z" fill={navy} />
      <path d="M20 7v9M44 7v9" stroke={INK} strokeWidth="3.600" />
      <path d="M20 7v9M44 7v9" stroke={GOLD_LIGHT} strokeWidth="1.600" />
      <g fill={NAVY_400} stroke="none">
        <rect x="14" y="33" width="6" height="5" rx="1.500" />
        <rect x="24.500" y="33" width="6" height="5" rx="1.500" />
        <rect x="35" y="33" width="6" height="5" rx="1.500" />
        <rect x="14" y="43" width="6" height="5" rx="1.500" />
        <rect x="24.500" y="43" width="6" height="5" rx="1.500" />
      </g>
      <rect x="35" y="43" width="9" height="7" rx="2" fill={gold} />
    </>
  ),
  learn: (
    <>
      <Ground rx="22" />
      <path d="M32 9l29 14-29 14L3 23Z" fill={navy} />
      <path d="M15 32v11c0 4.500 7.500 8.500 17 8.500S49 47.500 49 43V32L32 40Z" fill={BLUE_SOFT} />
      <path d="M32 23l29 0M56 26v17" stroke={GOLD} strokeWidth="2" />
      <circle cx="56" cy="46" r="3.200" fill={gold} />
      <Shine d="M12 21L32 12" />
    </>
  ),
  star: (
    <>
      <Ground rx="17" />
      <path d="M32 5l7.400 15.300 16.600 2.200-12.100 11.700 3 16.600L32 42.800 17.100 50.800l3-16.600L8 22.500l16.600-2.200Z" fill={goldH} />
      <path d="M32 5v37.800M8 22.500l24 12.200 24-12.200" stroke={INK} strokeOpacity=".28" strokeWidth="1.200" />
      <Shine d="M15 24l11-2.500" />
    </>
  ),
  puzzle: (
    <>
      <Ground rx="18" />
      <path d="M10 18h13a6 6 0 1 1 12 0h13v13a6 6 0 1 0 0 12v13H35a6 6 0 1 0-12 0H10V43a6 6 0 1 1 0-12Z" fill={goldH} />
      <path d="M14 22h8" stroke={WHITE} strokeOpacity=".8" strokeWidth="1.700" />
    </>
  ),
  community: (
    <>
      <Ground rx="22" />
      <circle cx="32" cy="19" r="9" fill={goldH} />
      <path d="M14 54c0-10 8-17 18-17s18 7 18 17Z" fill={gold} />
      <circle cx="12.500" cy="26" r="6.500" fill={blue} />
      <path d="M2 50c0-8 5-13 11-13 2 0 4 .5 5.500 1.500" fill="none" />
      <circle cx="51.500" cy="26" r="6.500" fill={BLUE_SOFT} />
      <path d="M62 50c0-8-5-13-11-13-2 0-4 .5-5.500 1.500" fill="none" />
    </>
  ),
  compass: (
    <>
      <Ground rx="17" />
      <circle cx="32" cy="31" r="25" fill={paper} />
      <circle cx="32" cy="31" r="19" fill={sand} />
      <path d="M32 6v5M32 51v5M7 31h5M52 31h5" strokeWidth="2.200" />
      <path d="M44 19L36 36 20 43l8-17Z" fill={blue} />
      <path d="M44 19L36 36 28 26Z" fill={goldH} />
      <circle cx="32" cy="31" r="2.600" fill={INK} stroke="none" />
    </>
  ),
  spark: (
    <>
      <Ground rx="14" />
      <path d="M28 5c2 15 8 21 24 24-16 3-22 9-24 24-2-15-8-21-24-24C20 26 26 20 28 5Z" fill={goldH} />
      <path d="M50 8v10M45 13h10M51 44v8M47 48h8" stroke={GOLD} strokeWidth="2.200" />
      <Shine d="M12 25c6-2 10-7 12-14" />
    </>
  ),
  eye: (
    <>
      <Ground rx="20" />
      <path d="M3 31c7-13 17-20 29-20s22 7 29 20c-7 13-17 20-29 20S10 44 3 31Z" fill={paper} />
      <circle cx="32" cy="31" r="12" fill={blue} />
      <circle cx="32" cy="31" r="5.500" fill={INK} />
      <circle cx="28" cy="27" r="2.600" fill={WHITE} stroke="none" />
    </>
  ),
  shield: (
    <>
      <Ground rx="15" />
      <path d="M32 5l22 8v17c0 14-9 23-22 28C19 53 10 44 10 30V13Z" fill={navy} />
      <path d="M32 11l16 6v13c0 10-6 17-16 21Z" fill={WHITE} fillOpacity=".08" stroke="none" />
      <path d="M22 31l7 7 13-14" stroke={GOLD_LIGHT} strokeWidth="3.400" />
    </>
  ),
  layers: (
    <>
      <Ground rx="20" />
      <path d="M32 33l26 12-26 12L6 45Z" fill={navy} />
      <path d="M32 21l26 12-26 12L6 33Z" fill={BLUE_SOFT} />
      <path d="M32 8l26 12-26 12L6 20Z" fill={goldH} />
      <Shine d="M14 20L32 12" />
    </>
  ),
  quote: (
    <>
      <Ground rx="19" />
      <rect x="5" y="7" width="54" height="44" rx="11" fill={navy} />
      <path d="M22 51l-2 9 11-9Z" fill={INK} />
      <path d="M13 38c0-9 4-14 11-16.500l2 3.200C22 26 20.500 28.500 20.300 31.500H27V41H13ZM33 38c0-9 4-14 11-16.500l2 3.200C42 26 40.500 28.500 40.300 31.500H47V41H33Z" fill={goldH} stroke="none" />
    </>
  ),
  form: (
    <>
      <Ground rx="17" />
      <path d="M14 5h26l12 12v37a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5V10a5 5 0 0 1 5-5Z" fill={paper} />
      <path d="M40 5v12h12" fill={BLUE_SOFT} />
      <rect x="16" y="24" width="20" height="3" rx="1.500" fill={INK} stroke="none" />
      <rect x="16" y="31" width="26" height="2.600" rx="1.300" fill={NAVY_400} stroke="none" />
      <rect x="16" y="37" width="16" height="2.600" rx="1.300" fill={NAVY_400} stroke="none" />
      <circle cx="43" cy="48" r="9" fill={green} />
      <path d="M38.500 48l3.200 3.200 6-7" stroke={WHITE} strokeWidth="2.400" />
    </>
  ),
  check: (
    <>
      <Ground rx="14" />
      <path d="M32 6l7 4.500 8.500-.5 3.500 7.800 7 5-2.500 8 2.500 8-7 5-3.500 7.800-8.500-.5L32 58l-7-4.500-8.500.5-3.500-7.800-7-5 2.500-8-2.500-8 7-5 3.500-7.800 8.500.5Z" fill={green} transform="translate(0 -1) scale(.95) translate(1.700 1.700)" />
      <path d="M21 32l8 8 15-17" stroke={WHITE} strokeWidth="4.200" />
    </>
  ),
  trophy: (
    <>
      <Ground rx="15" />
      <path d="M18 8h28v14a14 14 0 0 1-28 0Z" fill={goldH} />
      <path d="M18 12H8c0 9 4 14 11 15M46 12h10c0 9-4 14-11 15" fill="none" strokeWidth="2.600" />
      <path d="M32 36v10" strokeWidth="3" />
      <path d="M22 54h20l-2-8H24Z" fill={navy} />
      <path d="M24 12v8c0 5 2 8 5 10" stroke={WHITE} strokeOpacity=".8" strokeWidth="2" />
      <path d="M32 14l2 4 4.500.6-3.300 3.100.8 4.500L32 24l-4 2.200.8-4.500-3.300-3.100 4.500-.6Z" fill={WHITE} stroke="none" />
    </>
  ),
  grant: (
    <>
      <Ground rx="18" />
      <ellipse cx="32" cy="46" rx="20" ry="7.500" fill={gold} />
      <path d="M12 46v-7c0 4 9 7.500 20 7.500S52 43 52 39v7" fill="none" />
      <ellipse cx="32" cy="38" rx="20" ry="7.500" fill={goldH} />
      <path d="M12 38v-7c0 4 9 7.500 20 7.500S52 35 52 31v7" fill="none" />
      <ellipse cx="32" cy="30" rx="20" ry="7.500" fill={goldH} />
      <path d="M12 30v-7c0 4 9 7.500 20 7.500S52 27 52 23v7" fill="none" />
      <ellipse cx="32" cy="22" rx="20" ry="7.500" fill={GOLD_LIGHT} />
      <path d="M32 17v10M28.500 19.500c0-2 7-2 7 0s-7 2-7 4.500 7 2 7 0" strokeWidth="1.500" />
    </>
  ),
  workshop: (
    <>
      <Ground rx="19" />
      <rect x="6" y="9" width="52" height="34" rx="5" fill={paper} />
      <path d="M12 36l9-10 7 6 8-12 10 14" stroke={BLUE} strokeWidth="2.200" />
      <circle cx="46" cy="19" r="3.500" fill={gold} />
      <path d="M20 43l-5 15M44 43l5 15M32 43v15" strokeWidth="2.400" />
      <rect x="3" y="6" width="58" height="5" rx="2.500" fill={navy} />
    </>
  ),
  sprout: (
    <>
      <Ground rx="14" />
      <path d="M32 50V30" strokeWidth="2.600" />
      <path d="M32 34c-1-9-8-14-18-13 0 9 6 15 18 13Z" fill={green} />
      <path d="M32 28c1-9 8-14 18-13 0 9-6 15-18 13Z" fill={goldH} />
      <path d="M19 48h26l-3 10H22Z" fill={gold} />
      <rect x="17" y="44" width="30" height="6" rx="3" fill={goldH} />
      <path d="M20 26c3 0 6 2 8 5" stroke={WHITE} strokeOpacity=".8" strokeWidth="1.500" />
    </>
  ),
  briefcase: (
    <>
      <Ground rx="19" />
      <path d="M24 17v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4" fill="none" strokeWidth="2.400" />
      <rect x="5" y="17" width="54" height="36" rx="7" fill={navy} />
      <path d="M5 33h54" stroke={NAVY_400} strokeWidth="1.600" />
      <rect x="26" y="29" width="12" height="10" rx="3" fill={goldH} />
      <Shine d="M10 22h40" />
    </>
  ),
  heart: (
    <>
      <Ground rx="17" />
      <path d="M32 54C14 41 7 31 7 21c0-7 5-12 12-12 5 0 10 3 13 8 3-5 8-8 13-8 7 0 12 5 12 12 0 10-7 20-25 33Z" fill={goldH} />
      <path d="M14 20c0-3 2-6 6-6" stroke={WHITE} strokeOpacity=".85" strokeWidth="2.400" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ArtName = keyof typeof ICONS;
export const ART_NAMES = Object.keys(ICONS) as ArtName[];

export function artShapes(name: ArtName): ReactNode {
  return ICONS[name];
}
