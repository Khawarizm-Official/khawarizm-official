import { bars, box, btn, chip, donut, dot, frame, lines, ring, text, tick, type Block, type Scene } from "../spec";

/**
 * «مدار ERP» (real project): an Arabic business dashboard with a sidebar of sections, four total cards,
 * a six-month finance chart, an invoice-status ring and an invoice register.
 * Only what the project's own screenshots show: section names, the four card labels, the chart/ring titles, the buttons.
 */

const NAV = ["نظرة عامة", "المبيعات والفواتير", "العملاء", "المنتجات والمخزون", "المصروفات", "الموظفون", "التقارير"];
const CARDS = ["المبيعات", "المصروفات", "قيمة المخزون", "العملاء"];

const nav: Block[] = NAV.flatMap((label, i) => [
  box(3, 14 + i * 6.2, 2.6, 2.6, "design", 0.5 + i * 0.09, { tone: i === 0 ? "gold" : "navyMuted", rad: 0.6 }),
  text(7.4, 13.6 + i * 6.2, 0, 3.4, "code", 0.7 + i * 0.1, { text: label, size: 1.7, color: i === 0 ? "gold" : "navyMuted" }),
]);

const cards: Block[] = CARDS.flatMap((label, i) => {
  const r = 24 + i * 18.6;
  const t = 1.5 + i * 0.22;
  return [
    box(r, 15, 17, 12, "design", t, { tone: "paper", bd: "all", rad: 1, anim: "pop" }),
    text(r + 1.6, 16.8, 0, 3, "code", t + 0.25, { text: label, size: 1.7, color: "muted" }),
    lines(r + 1.6, 21.6, 9, 2.8, "code", t + 0.5, { n: 1, tone: "ink", widths: [100] }),
    dot(r + 13.2, 21, 2.6, 2.6, "design", t + 0.4, { tone: i % 2 ? "goldSoft" : "blueSoft" }),
  ];
});

const rows: Block[] = [0, 1, 2, 3].flatMap((i) => {
  const y = 76 + i * 5.6;
  const t = 5.0 + i * 0.28;
  return [
    box(24, y, 74, 5, "design", t, { tone: i % 2 ? "paper" : "cream", bd: "b", anim: "wipe", dur: 0.35 }),
    lines(26, y + 1.4, 12, 2.2, "code", t + 0.15, { n: 1, widths: [100] }),
    lines(46, y + 1.4, 16, 2.2, "code", t + 0.25, { n: 1, widths: [80] }),
    lines(70, y + 1.4, 10, 2.2, "code", t + 0.35, { n: 1, widths: [100] }),
    chip(88, y + 0.9, 8, 3.2, "design", t + 0.4, { text: i % 2 ? "بانتظار الدفع" : "مدفوعة", tone: i % 2 ? "goldSoft" : "greenSoft", size: 1.3 }),
  ];
});

export const ERP: Scene = {
  id: "erp",
  label: "تطبيق مدار ERP بيتبني: قائمة أقسام، أربع بطاقات، رسم الأداء المالي، رسم حالة الفواتير وسجل الفواتير",
  url: "modar-erp.vercel.app",
  pageH: 112,
  length: 10.8,
  scale: 0.74,
  camera: [
    { at: 4.0, f: 1 },
    { at: 8.4, f: 0 },
  ],
  blocks: [
    frame(23, 9, 76, 19, "code", 0.2),
    frame(23, 30, 49, 31, "code", 0.34),
    frame(73, 30, 25, 31, "code", 0.48),
    frame(23, 65, 76, 28, "code", 0.62),

    // sidebar
    box(0, 0, 22, 112, "design", 0.2, { tone: "navy", anim: "wipe", dur: 0.5 }),
    text(3, 3.6, 0, 4, "code", 0.4, { text: "مدار ERP", size: 2.6, weight: 700, color: "white" }),
    ...nav,

    // top bar
    box(22, 0, 78, 7, "design", 0.5, { tone: "paper", bd: "b", anim: "wipe", dur: 0.45 }),
    text(24.5, 2.2, 0, 3, "code", 0.95, { text: "نظرة عامة", size: 2.2, weight: 700 }),
    btn(80, 1.4, 16, 4.2, "design", 1.15, { text: "إنشاء فاتورة", size: 1.6 }),
    btn(63, 1.4, 14, 4.2, "design", 1.3, { text: "تصدير PDF", tone: "white", size: 1.6 }),

    // total cards
    ...cards,

    // finance chart + invoice-status ring
    box(24, 30, 47, 31, "design", 2.6, { tone: "paper", bd: "all", rad: 1.2, anim: "pop" }),
    text(26, 32, 0, 3, "code", 2.9, { text: "الأداء المالي", size: 1.9, weight: 700 }),
    bars(26, 37, 43, 20, "code", 3.1, { v: [38, 62, 46, 78, 58, 92], tone: "gold" }),
    box(73, 30, 25, 31, "design", 2.8, { tone: "paper", bd: "all", rad: 1.2, anim: "pop" }),
    text(75, 32, 0, 3, "code", 3.0, { text: "حالة الفواتير", size: 1.9, weight: 700 }),
    donut(79, 37, 14, 14, "code", 3.3, { v: [56, 28, 16] }),
    chip(78, 52.6, 7, 3, "design", 3.7, { text: "مدفوعة", tone: "greenSoft", size: 1.2 }),
    chip(87, 52.6, 8, 3, "design", 3.8, { text: "بانتظار", tone: "goldSoft", size: 1.2 }),

    // invoice register
    box(24, 65, 74, 9, "design", 4.4, { tone: "paper", bd: "all", rad: 1.2, anim: "wipe", dur: 0.4 }),
    text(26, 67.4, 0, 3, "code", 4.6, { text: "سجل الفواتير", size: 1.9, weight: 700 }),
    chip(75, 67.4, 21, 4, "ai", 5.1, { text: "اقتراح: فواتير متأخرة", tone: "navy", size: 1.4 }),
    ...rows,

    // ship
    ring(80, 1.4, 16, 4.2, "ship", 9.0, { rad: 1 }),
    tick(95, 1.8, 3.2, 3.2, "ship", 9.4),
    tick(95, 98, 3.2, 3.2, "ship", 6.6),
  ],
};
