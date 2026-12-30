import type { GlyphName } from "./glyph";

/** How each service looks: its own glyph, shade and the value preselected in the request form. */
export const SERVICE_LOOK: Record<string, { glyph: GlyphName; shade: string; option: string }> = {
  web: { glyph: "web", shade: "bg-blue-soft", option: "موقع إلكتروني" },
  apps: { glyph: "apps", shade: "bg-gold-100", option: "نظام أو لوحة تحكم" },
  "ai-integrations": { glyph: "ai", shade: "bg-navy", option: "دمج الذكاء الاصطناعي" },
  "ai-automations": { glyph: "automation", shade: "bg-success-bg", option: "أتمتة بالذكاء الاصطناعي" },
};
