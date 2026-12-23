import { art, bot, box, btn, check, chip, field, frame, lines, ring, text, tick, type Block, type Scene } from "../spec";

/** AI Integrations: a custom chat assistant inside a product, next to a documents panel it can search, summarise and sort. Generic on purpose (no client, no numbers). */

const DOCS = [
  { n: "فواتير", a: "note" as const },
  { n: "عقود", a: "form" as const },
  { n: "تقارير", a: "plan" as const },
];
const docs: Block[] = DOCS.flatMap((d, i) => {
  const y = 20 + i * 15;
  const t = 2.2 + i * 0.35;
  return [
    box(5, y, 25, 13, "design", t, { tone: "paper", bd: "all", rad: 1, anim: "pop" }),
    art(7, y + 2, 5.4, 5.4, "design", t + 0.2, { art: d.a }),
    text(14, y + 2.4, 0, 3, "code", t + 0.3, { text: d.n, size: 1.7, weight: 700 }),
    lines(7, y + 8.6, 18, 1.6, "code", t + 0.5, { n: 1, widths: [90] }),
  ];
});

export const CHAT: Scene = {
  id: "chat",
  label: "مساعد محادثة بيتبني جوه منتج: نافذة محادثة، وردود بتبحث وتلخّص من مستندات النشاط",
  url: "your-assistant.app",
  pageH: 75,
  length: 11,
  scale: 0.74,
  camera: [],
  blocks: [
    frame(2, 9, 29, 64, "code", 0.2),
    frame(33, 9, 65, 64, "code", 0.34),

    box(0, 0, 100, 7, "design", 0.3, { tone: "paper", bd: "b", anim: "wipe", dur: 0.45 }),
    box(4, 1.8, 3.4, 3.4, "design", 0.6, { tone: "gold", rad: 0.8 }),
    text(9, 2, 0, 3.4, "code", 0.8, { text: "مساعد نشاطك", size: 2.4, weight: 700 }),
    chip(78, 1.8, 18, 3.6, "design", 1.1, { text: "متصل", tone: "greenSoft", size: 1.5 }),

    text(5, 11.6, 0, 3, "code", 1.4, { text: "المستندات", size: 2, weight: 700, color: "muted" }),
    ...docs,

    // the conversation
    box(34, 10, 63, 52, "design", 1.2, { tone: "sand", rad: 1.2, anim: "wipe", dur: 0.5 }),
    box(36, 13, 38, 7, "design", 2.6, { tone: "blueSoft", rad: 1.2 }),
    text(38, 14.8, 0, 3.4, "code", 2.9, { text: "مواعيد العمل إيه؟", size: 1.9 }),
    bot(90, 23.4, 5, 5, "ai", 3.8),
    box(54, 22, 34, 11, "ai", 4.2, { tone: "navy", rad: 1.2 }),
    lines(56, 24.6, 28, 1.8, "ai", 4.6, { n: 2, tone: "lineNavy", widths: [100, 64] }),
    box(36, 37, 38, 7, "design", 5.6, { tone: "blueSoft", rad: 1.2 }),
    text(38, 38.8, 0, 3.4, "code", 5.9, { text: "لخّصلي ملف العقد", size: 1.9 }),
    bot(90, 47.4, 5, 5, "ai", 6.7),
    box(54, 46, 34, 14, "ai", 7.0, { tone: "navy", rad: 1.2 }),
    lines(56, 48.6, 28, 1.8, "ai", 7.4, { n: 3, tone: "lineNavy", widths: [100, 88, 56] }),
    chip(56, 56, 11, 3, "ai", 8.0, { text: "ملخّص", tone: "gold", size: 1.3 }),

    field(36, 64, 50, 6.4, "code", 3.0, { text: "اكتب سؤالك", size: 1.7 }),
    btn(88, 64, 9, 6.4, "design", 3.3, { text: "إرسال", size: 1.6 }),

    ring(88, 64, 9, 6.4, "ship", 9.0, { rad: 1 }),
    tick(94, 11, 3.2, 3.2, "ship", 9.6),
    check(2, 66, 3.6, 3.6, "ship", 8.5),
  ],
};
