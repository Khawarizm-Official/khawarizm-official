import type { NavItem } from "@/types";
import { HOME_ANCHORS, ROUTES } from "@/router/routes";

export const SITE = {
  name: "خوارزم",
  tagline: "استوديو تقني · مواقع وأنظمة وحلول AI",
  /** One sentence used in the footer and as the default pitch. */
  pitch: "استوديو تقني بنصمّم ونبني مواقع وأنظمة وحلول ذكاء اصطناعي، بهوية خاصة لكل مشروع.",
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

/** Main navigation. Work, services and courses move through Home; About (and the Hub) are their own pages. */
export const NAV_ITEMS: NavItem[] = [
  { label: "الرئيسية", href: ROUTES.home },
  { label: "الخدمات", href: HOME_ANCHORS.services },
  { label: "الأعمال", href: HOME_ANCHORS.works },
  { label: "الكورسات", href: HOME_ANCHORS.courses },
  { label: "الآراء", href: HOME_ANCHORS.testimonials },
  { label: "من نحن", href: ROUTES.about },
];

export const FOOTER_MENU: NavItem[] = [...NAV_ITEMS, { label: "ابدأ مشروعك", href: HOME_ANCHORS.contact }];

export const FOOTER_LEGAL: NavItem[] = [
  { label: "سياسة الخصوصية", href: ROUTES.privacy },
  { label: "الشروط والأحكام", href: ROUTES.terms },
];
