import type { ArtName } from "@/components/art";

/**
 * Which drawing stands for which piece of content, plus the one-line hover explanation (CRAFT.md §3).
 * Hints restate what the page already says — they never add claims.
 */

export const SERVICE_ART: Record<string, { art: ArtName; hint: string }> = {
  web: { art: "web", hint: "مواقع بهوية تخص مشروعك، متجاوبة على كل الأجهزة" },
  apps: { art: "app", hint: "أنظمة ولوحات تحكم بتنظّم الشغل أو بتقدّم خدمة رقمية" },
  "ai-integrations": { art: "ai-chat", hint: "ذكاء اصطناعي جوه موقعك أو نظامك: مساعد، بحث، تلخيص" },
  "ai-automations": { art: "automation", hint: "الشغل المتكرر يتعمل لوحده: ربط أدوات وتقارير وردود" },
};

/** One drawing per bullet of each service, in the same order as `SERVICES_DETAIL[].points`. */
export const SERVICE_POINT_ART: Record<string, ArtName[]> = {
  web: ["design", "app", "rocket"],
  apps: ["plan", "layers", "shield"],
  "ai-integrations": ["ai-chat", "eye", "link"],
  "ai-automations": ["link", "mail", "calendar"],
};

/** The three steps of "what happens after you contact us", in order. */
export const STEP_ART: ArtName[] = ["idea", "plan", "deliver"];

/** Khawarizm Hub: one drawing and one explaining line per opportunity type (keyed by the last segment of its path). */
export const HUB_ART: Record<string, { art: ArtName; hint: string }> = {
  grant: { art: "grant", hint: "تمويل أو دعم مالي من جهة مانحة" },
  competition: { art: "trophy", hint: "مسابقات تنافس فيها بمشروعك أو مهارتك" },
  course: { art: "learn", hint: "كورسات مجانية تتعلّم منها" },
  workshop: { art: "workshop", hint: "ورش تدريب عملية قصيرة" },
  internship: { art: "sprout", hint: "تدريبات تبدأ بيها خبرتك" },
  job: { art: "briefcase", hint: "وظائف من جهات مختلفة" },
  volunteering: { art: "heart", hint: "فرص تطوع وخدمة مجتمعية" },
};

/** The three Hub steps: discover, verify, apply. */
export const HUB_STEP_ART: ArtName[] = ["eye", "shield", "form"];

export const SOCIAL_ART: Record<string, ArtName> = {
  Instagram: "camera",
  TikTok: "note",
  Facebook: "facebook",
  LinkedIn: "linkedin",
  YouTube: "play",
  Linktree: "link",
};

export const CHANNEL_ART: Record<string, ArtName> = {
  "الهاتف": "phone",
  "البريد الإلكتروني": "mail",
  "واتساب": "chat",
};
