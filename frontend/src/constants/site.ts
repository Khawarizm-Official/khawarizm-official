import type { NavItem } from "@/types";
import { ROUTES } from "@/router/routes";

export const SITE = {
  name: "خوارزم",
  tagline: "استوديو تقني · مواقع وتطبيقات وحلول AI",
  /** One sentence used in the footer and as the default pitch. */
  pitch: "استوديو تقني بنصمّم ونبني مواقع وتطبيقات وحلول ذكاء اصطناعي، بهوية خاصة لكل مشروع.",
} as const;

/**
 * خوارزم هاب — our second site (khawarizm-hub repo): free grants, competitions,
 * courses, workshops, internships, jobs and volunteering, each with its details and
 * the official apply link. Content below mirrors what the Hub itself says.
 */
export const HUB = {
  name: "خوارزم هاب",
  url: "https://khawarizmhub.vercel.app",
  description: "كل منحة ومسابقة وفرصة مجانية في مكان واحد، بتفاصيلها وبرابط التقديم الرسمي، من غير تسجيل.",
  /** The seven opportunity categories, with the Hub's own category paths. */
  categories: [
    { label: "منح", path: "/opportunities/type/grant" },
    { label: "مسابقات", path: "/opportunities/type/competition" },
    { label: "كورسات مجانية", path: "/opportunities/type/course" },
    { label: "ورش", path: "/opportunities/type/workshop" },
    { label: "تدريبات", path: "/opportunities/type/internship" },
    { label: "وظائف", path: "/opportunities/type/job" },
    { label: "تطوع", path: "/opportunities/type/volunteering" },
  ],
  steps: [
    { title: "اكتشف الفرصة", text: "دوّر حسب النوع أو البلد أو التكلفة، ولقي اللي يناسبك." },
    { title: "اتأكد إنها ليك", text: "الشروط والمميزات وآخر موعد، مكتوبين في نقط واضحة." },
    { title: "قدّم من المصدر", text: "زرار التقديم بيوديك للجهة نفسها، من غير وسيط." },
  ],
  promises: ["من غير تسجيل", "روابط التقديم رسمية", "معظمها مجاني"],
} as const;

/** Absolute URL of a page on the Hub. */
export const hubUrl = (path = "") => `${HUB.url}${path}`;

/** Main navigation (the call-to-action button goes to contact, so it is not repeated here). */
export const NAV_ITEMS: NavItem[] = [
  { label: "الرئيسية", href: ROUTES.home },
  { label: "الأعمال", href: ROUTES.works },
  { label: "الخدمات", href: ROUTES.services },
  { label: "الكورسات", href: ROUTES.courses },
  { label: "من نحن", href: ROUTES.about },
];

export const FOOTER_MENU: NavItem[] = [
  { label: "الرئيسية", href: ROUTES.home },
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
