import type { NavItem } from "@/types";
import { ROUTES } from "@/router/routes";

export const SITE = {
  name: "خوارزم",
  tagline: "استوديو تقني · مواقع وتطبيقات وحلول AI",
  /** One sentence used in the footer and as the default pitch. */
  pitch: "استوديو تقني بنصمّم ونبني مواقع وتطبيقات وحلول ذكاء اصطناعي، بهوية خاصة لكل مشروع.",
} as const;

/**
 * خوارزم هاب — our second site (opportunities, grants and free services).
 * Leave `url` empty until the link is confirmed: the UI then shows «قريبًا»
 * and never links anywhere (STRATEGY.md §3).
 */
export const HUB = {
  name: "خوارزم هاب",
  url: "",
  description:
    "المساحة اللي بنشارك فيها الفرص، والمنح، والخدمات المجانية، وبنوضّح فيها توجّهنا في دعم اللي بيبدأوا.",
} as const;

/** Main navigation: the logo goes home and the call-to-action button goes to contact, so neither is repeated here. */
export const NAV_ITEMS: NavItem[] = [
  { label: "الأعمال", href: ROUTES.works },
  { label: "الخدمات", href: ROUTES.services },
  { label: "الكورسات", href: ROUTES.courses },
  { label: "من نحن", href: ROUTES.about },
];

export const FOOTER_MENU: NavItem[] = [
  { label: "الأعمال", href: ROUTES.works },
  { label: "الخدمات", href: ROUTES.services },
  { label: "الكورسات", href: ROUTES.courses },
  { label: "من نحن", href: ROUTES.about },
  { label: "ابدأ مشروعك", href: ROUTES.contact },
];

export const FOOTER_LEGAL: NavItem[] = [
  { label: "سياسة الخصوصية", href: ROUTES.privacy },
  { label: "الشروط والأحكام", href: ROUTES.terms },
];
