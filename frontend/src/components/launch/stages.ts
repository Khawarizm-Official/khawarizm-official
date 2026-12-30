/** The four services as the four stages of the vehicle, in docking order (bottom to top). */
export const LAUNCH_STAGES = [
  { id: "ai-automations", part: "booster", label: "أتمتة", orbit: "مهام بتتنفّذ لوحدها" },
  { id: "ai-integrations", part: "core", label: "ذكاء اصطناعي", orbit: "مساعد بيرد على عملائك" },
  { id: "apps", part: "system", label: "أنظمة", orbit: "لوحة تحكم بشغلك" },
  { id: "web", part: "nose", label: "مواقع", orbit: "موقع مفتوح للزوّار" },
] as const;

/** Where each satellite ends up in orbit (scene coordinates), matched to LAUNCH_STAGES. */
export const ORBIT = [
  { x: 456, y: 500 },
  { x: 144, y: 500 },
  { x: 144, y: 160 },
  { x: 456, y: 160 },
] as const;
export const CORE_AT = { x: 300, y: 330 } as const;
