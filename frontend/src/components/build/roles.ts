import type { Role } from "./spec";

export const ROLES: Record<Role, { label: string; verb: string; note: string; color: string; tag: string }> = {
  design: { label: "تصميم", verb: "نصمّم", note: "الواجهة والهوية", color: "#E5B65C", tag: "bg-brand text-brand-foreground" },
  code: { label: "كود", verb: "نبرمج", note: "الكود والتشغيل", color: "#1568D1", tag: "bg-action-blue text-navy-foreground" },
  ai: { label: "ذكاء اصطناعي", verb: "نضيف ذكاء", note: "مساعد وأتمتة", color: "#0F1F45", tag: "bg-navy text-brand" },
  ship: { label: "إطلاق", verb: "نطلق", note: "اختبار وتسليم", color: "#1F8A55", tag: "bg-[#15693F] text-navy-foreground" },
};

export const ROLE_ORDER: Role[] = ["design", "code", "ai", "ship"];
