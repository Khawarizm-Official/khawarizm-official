import type { ArtName } from "@/components/art";

/**
 * Which drawing stands for which piece of content, plus the one-line hover explanation (CRAFT.md §3).
 * Hints restate what the page already says — they never add claims.
 */

export const SERVICE_ART: Record<string, { art: ArtName; hint: string }> = {
  web: { art: "web", hint: "مواقع بهوية تخص مشروعك، متجاوبة على كل الأجهزة" },
  apps: { art: "app", hint: "تطبيقات وأنظمة بتنظّم الشغل أو بتقدّم خدمة رقمية" },
  "ai-integrations": { art: "ai-chat", hint: "ذكاء اصطناعي جوه موقعك أو تطبيقك: مساعد، بحث، تلخيص" },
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
