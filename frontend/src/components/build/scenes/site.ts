import { art, bot, box, btn, chip, frame, lines, pic, ring, text, tick, type Block, type Scene } from "../spec";

/** A small company site, built top to bottom: header, hero, services, works, call to action. Generic on purpose (no client, no numbers). */

const COLS = [5, 36, 67];
const SERVICES = [
  { title: "مواقع", art: "web" as const },
  { title: "تطبيقات", art: "app" as const },
  { title: "ذكاء اصطناعي", art: "ai-chat" as const },
];
const PICS = ["hills", "grid", "map"] as const;

const cards: Block[] = COLS.flatMap((r, i) => {
  const t = 4.6 + i * 0.3;
  return [
    box(r, 60, 28, 17, "design", t, { tone: "paper", bd: "all", rad: 1.2, anim: "pop" }),
    art(r + 3, 62.5, 6.5, 6.5, "design", t + 0.2, { art: SERVICES[i].art }),
    text(r + 3, 69.8, 0, 3.2, "code", t + 0.35, { text: SERVICES[i].title, size: 2.2, weight: 700 }),
    lines(r + 3, 73.6, 21, 2.6, "code", t + 0.6, { n: 2, widths: [100, 62] }),
  ];
});

const works: Block[] = COLS.flatMap((r, i) => {
  const t = 6.1 + i * 0.28;
  return [
    pic(r, 90, 28, 16, "design", t, { pic: PICS[i], rad: 1.2 }),
    lines(r, 107.6, 22, 2.4, "code", t + 0.3, { n: 1, widths: [72] }),
  ];
});

export const SITE: Scene = {
  id: "site",
  label: "موقع شركة بيتبني من الأول: الهيدر والهيرو والخدمات والأعمال والدعوة للتواصل",
  url: "your-project.app",
  pageH: 145,
  length: 12.4,
  scale: 0.74,
  camera: [
    { at: 4.0, f: 0.6 },
    { at: 7.8, f: 1 },
    { at: 10.6, f: 0 },
  ],
  blocks: [
    // code lays the scaffolding for every section first
    frame(2, 8, 96, 40, "code", 0.2),
    frame(2, 50, 96, 28, "code", 0.32),
    frame(2, 80, 96, 31, "code", 0.44),
    frame(2, 114, 96, 16, "code", 0.56),

    // header
    box(0, 0, 100, 7, "design", 0.3, { tone: "paper", bd: "b", anim: "wipe", dur: 0.45 }),
    box(4, 1.8, 3.4, 3.4, "design", 0.6, { tone: "gold", rad: 0.8 }),
    text(8.6, 2, 0, 3.4, "code", 0.8, { text: "استوديو", size: 2.4, weight: 700 }),
    text(32, 2.3, 0, 3, "code", 1.05, { text: "الرئيسية", size: 1.9 }),
    text(44, 2.3, 0, 3, "code", 1.2, { text: "خدماتنا", size: 1.9 }),
    text(55, 2.3, 0, 3, "code", 1.35, { text: "أعمالنا", size: 1.9 }),
    btn(86, 1.5, 10, 4, "design", 1.5, { text: "تواصل", size: 1.8 }),

    // hero
    text(5, 14, 0, 7, "code", 1.0, { text: "نبني فكرتك", size: 6.4, weight: 700 }),
    text(5, 22.4, 0, 7, "code", 1.65, { text: "بشكل يخصّها", size: 6.4, weight: 700 }),
    lines(5, 32.5, 44, 5, "code", 2.4, { n: 2, widths: [100, 68] }),
    btn(5, 40, 17, 5, "design", 2.8, { text: "ابدأ مشروعك", size: 1.9 }),
    btn(24, 40, 15, 5, "design", 3.0, { text: "شوف شغلنا", tone: "white", size: 1.9 }),
    pic(50, 12, 45, 33, "design", 1.4, { pic: "sun", rad: 1.4, dur: 0.5 }),
    bot(88, 38, 6, 6, "ai", 3.0),
    chip(63, 35.4, 22, 4.4, "ai", 3.4, { text: "إزاي أقدر أساعدك؟", tone: "navy", size: 1.7 }),

    // services
    box(0, 49, 100, 30, "design", 4.3, { tone: "sand", anim: "wipe", dur: 0.5 }),
    text(5, 52.2, 0, 4.4, "code", 4.45, { text: "الخدمات", size: 3.4, weight: 700 }),
    ...cards,
    art(86, 61.6, 6, 6, "ai", 5.9, { art: "spark" }),

    // works
    text(5, 82.2, 0, 4.4, "code", 6.0, { text: "أعمالنا", size: 3.4, weight: 700 }),
    ...works,

    // call to action + footer
    box(0, 113, 100, 18, "design", 8.5, { tone: "navy", anim: "wipe", dur: 0.5 }),
    text(5, 117.4, 0, 6, "code", 8.8, { text: "جاهز نبدأ؟", size: 4.6, weight: 700, color: "white" }),
    btn(70, 118.2, 25, 6, "design", 9.2, { text: "ابدأ مشروعك", size: 2, tone: "gold" }),
    box(0, 131, 100, 14, "design", 9.3, { tone: "navy2", anim: "wipe", dur: 0.4 }),
    lines(5, 135, 40, 6, "code", 9.5, { n: 2, tone: "lineNavy", widths: [100, 60] }),

    // ship: click-test the button, then sign off each end of the page
    ring(70, 118.2, 25, 6, "ship", 10.1, { rad: 1 }),
    tick(94, 115, 3.4, 3.4, "ship", 10.5),
    tick(94, 8.8, 3.4, 3.4, "ship", 11.4),
  ],
};

