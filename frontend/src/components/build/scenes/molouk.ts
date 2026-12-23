import { art, box, btn, chip, frame, lines, pic, ring, text, tick, type Block, type Scene } from "../spec";

/** «ملوك التحليل» (video lessons for Arabic): home with 3 features, student progress, lesson list with status. From the project's own screenshots. */

const FEATURES = [
  { t: "دروس فيديو", a: "play" as const },
  { t: "محتوى منظم حسب المنهج", a: "learn" as const },
  { t: "وصول آمن بأكواد", a: "shield" as const },
];
const feat: Block[] = FEATURES.flatMap((f, i) => {
  const r = 5 + i * 31.6;
  const t = 3.3 + i * 0.3;
  return [
    box(r, 47, 29, 16, "design", t, { tone: "paper", bd: "all", rad: 1.2, anim: "pop" }),
    art(r + 2.6, 49.2, 6, 6, "design", t + 0.2, { art: f.a }),
    text(r + 2.6, 56.4, 0, 3, "code", t + 0.35, { text: f.t, size: 1.9, weight: 700 }),
    lines(r + 2.6, 60.4, 20, 1.8, "code", t + 0.55, { n: 1, widths: [80] }),
  ];
});

const STATS = ["إجمالي الدروس", "الدروس المكتملة", "النقاط", "المعدل"];
const stats: Block[] = STATS.flatMap((s, i) => {
  const r = 5 + i * 23.8;
  const t = 5.0 + i * 0.24;
  return [
    box(r, 82, 21.4, 10, "design", t, { tone: "paper", bd: "all", rad: 1, anim: "pop" }),
    text(r + 1.6, 83.8, 0, 2.6, "code", t + 0.2, { text: s, size: 1.5, color: "muted" }),
    lines(r + 1.6, 88, 8, 2.8, "code", t + 0.4, { n: 1, widths: [100] }),
  ];
});

const LESSONS: [string, string, "greenSoft" | "goldSoft"][] = [
  ["الدرس الأول", "مكتمل", "greenSoft"],
  ["الدرس الثاني", "مكتمل", "greenSoft"],
  ["الدرس الثالث", "لم يُشاهد", "goldSoft"],
];
const lessons: Block[] = LESSONS.flatMap(([n, s, tone], i) => {
  const y = 96 + i * 6.6;
  const t = 6.5 + i * 0.3;
  return [
    box(5, y, 90, 5.8, "design", t, { tone: "paper", bd: "all", rad: 0.8, anim: "wipe", dur: 0.35 }),
    text(8, y + 1.5, 0, 3, "code", t + 0.2, { text: n, size: 1.8, weight: 700 }),
    lines(26, y + 2, 30, 1.8, "code", t + 0.3, { n: 1, widths: [80] }),
    chip(80, y + 1.2, 12, 3.4, "design", t + 0.4, { text: s, tone, size: 1.4 }),
  ];
});

export const MOLOUK: Scene = {
  id: "molouk",
  label: "منصة ملوك التحليل بتتبني: الصفحة الرئيسية بثلاث ميزات، لوحة تقدّم الطالب وقائمة الدروس",
  url: "molouk-alta7leel.vercel.app",
  pageH: 122,
  length: 10.4,
  scale: 0.74,
  camera: [
    { at: 3.6, f: 0.45 },
    { at: 5.8, f: 1 },
    { at: 8.4, f: 0 },
  ],
  blocks: [
    frame(2, 8, 96, 36, "code", 0.2),
    frame(2, 46, 96, 20, "code", 0.34),
    frame(2, 70, 96, 50, "code", 0.48),

    box(0, 0, 100, 7, "design", 0.3, { tone: "paper", bd: "b", anim: "wipe", dur: 0.45 }),
    box(4, 1.8, 3.4, 3.4, "design", 0.6, { tone: "navy", rad: 0.8 }),
    text(8.8, 2, 0, 3.4, "code", 0.8, { text: "ملوك التحليل", size: 2.4, weight: 700 }),
    btn(74, 1.5, 11, 4, "design", 1.2, { text: "تسجيل الدخول", tone: "white", size: 1.5 }),
    btn(86, 1.5, 10, 4, "design", 1.35, { text: "إنشاء حساب", size: 1.5 }),

    text(5, 13, 0, 7, "code", 1.0, { text: "ملوك تحليل", size: 6.4, weight: 700 }),
    text(5, 21.4, 0, 7, "code", 1.6, { text: "اللغة العربية", size: 6.4, weight: 700 }),
    lines(5, 31, 44, 4, "code", 2.3, { n: 2, widths: [100, 66] }),
    btn(5, 38, 20, 5, "design", 2.7, { text: "ابدأ التعلّم", size: 1.9 }),
    pic(52, 11, 43, 32, "design", 1.4, { pic: "board", rad: 1.4, dur: 0.5 }),

    ...feat,
    art(88, 38, 6, 6, "ai", 4.3, { art: "spark" }),

    text(5, 70.4, 0, 4, "code", 4.7, { text: "تقدّم الطالب", size: 3.2, weight: 700 }),
    ...stats,
    ...lessons,

    ring(5, 38, 20, 5, "ship", 8.6, { rad: 1 }),
    tick(94, 8.8, 3.2, 3.2, "ship", 9.2),
    tick(94, 113, 3.2, 3.2, "ship", 7.4),
  ],
};
