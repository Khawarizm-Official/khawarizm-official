import type { ArtName } from "@/components/art";
import { art, box, check, chip, frame, lines, ring, text, tick, type Block, type Scene } from "../spec";

type Step = { title: string; a: ArtName };

/** AI Automations: two workflows wiring tools together (message → AI → report; form → sort → auto-reply) and a run log. Generic on purpose (no client, no numbers). */

const ROW1: Step[] = [
  { title: "رسالة جديدة", a: "mail" },
  { title: "معالجة بالذكاء الاصطناعي", a: "spark" },
  { title: "تقرير وتنبيه", a: "note" },
];
const ROW2: Step[] = [
  { title: "نموذج جديد", a: "form" },
  { title: "تنظيم البيانات", a: "layers" },
  { title: "رد تلقائي", a: "chat" },
];

function row(items: Step[], y: number, t0: number, aiIndex: number): Block[] {
  return items.flatMap((n, i) => {
    const r = 4 + i * 33;
    const t = t0 + i * 0.5;
    const blocks: Block[] = [
      box(r, y, 27, 20, "design", t, { tone: i === aiIndex ? "goldSoft" : "paper", bd: "all", rad: 1.2, anim: "pop" }),
      art(r + 2.4, y + 2.4, 6.4, 6.4, i === aiIndex ? "ai" : "design", t + 0.2, { art: n.a }),
      text(r + 2.4, y + 10.6, 0, 3, "code", t + 0.35, { text: n.title, size: 1.7, weight: 700 }),
      lines(r + 2.4, y + 15, 20, 1.6, "code", t + 0.55, { n: 1, widths: [78] }),
    ];
    if (i < items.length - 1) blocks.push(box(r + 27, y + 9.4, 6, 0.6, "code", t + 0.45, { tone: "ink", anim: "wipe", dur: 0.3 }));
    return blocks;
  });
}

const LOG = ["تم الاستلام", "تمت المعالجة", "تم الإرسال"];
const log: Block[] = LOG.map((l, i) => chip(5 + i * 20, 64.6, 18, 4, "design", 5.4 + i * 0.3, { text: l, tone: "greenSoft", size: 1.5 }));

export const FLOW: Scene = {
  id: "flow",
  label: "مسارات أتمتة بتتبني: رسالة وذكاء اصطناعي وتقرير، ونموذج وتنظيم ورد تلقائي، مع سجل تشغيل",
  url: "your-workflow.app",
  pageH: 75,
  length: 10,
  scale: 0.74,
  camera: [],
  blocks: [
    frame(2, 9, 96, 24, "code", 0.2),
    frame(2, 35, 96, 24, "code", 0.34),

    box(0, 0, 100, 7, "design", 0.3, { tone: "paper", bd: "b", anim: "wipe", dur: 0.45 }),
    box(4, 1.8, 3.4, 3.4, "design", 0.6, { tone: "gold", rad: 0.8 }),
    text(9, 2, 0, 3.4, "code", 0.8, { text: "مسارات الشغل", size: 2.4, weight: 700 }),

    ...row(ROW1, 10, 1.0, 1),
    ...row(ROW2, 36, 2.6, 1),

    box(3, 62, 94, 10, "design", 5.0, { tone: "sand", rad: 1, anim: "wipe", dur: 0.4 }),
    ...log,

    ring(37, 10, 27, 20, "ship", 7.4, { rad: 1.2 }),
    check(4, 10, 3.4, 3.4, "ship", 8.0),
    check(4, 36, 3.4, 3.4, "ship", 8.4),
    tick(94, 11, 3.2, 3.2, "ship", 8.9),
  ],
};
