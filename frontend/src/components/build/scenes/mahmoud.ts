import { art, box, btn, chip, frame, lines, pic, ring, text, tick, type Block, type Scene } from "../spec";

/** «Mr. Mahmoud El-Gendy»: English about page, teacher dashboard with four sections, exams table with Published status, student tabs MS1-HS3. From the project's own screenshots. */

const SECTIONS = [
  { t: "Create Exam", a: "form" as const },
  { t: "Manage Exams", a: "note" as const },
  { t: "Manage Students", a: "community" as const },
  { t: "Manage Images", a: "camera" as const },
];
const sections: Block[] = SECTIONS.flatMap((s, i) => {
  const r = 4 + i * 23.8;
  const t = 3.4 + i * 0.28;
  return [
    box(r, 47, 21.8, 14, "design", t, { tone: "paper", bd: "all", rad: 1.2, anim: "pop" }),
    art(r + 2, 49, 5.6, 5.6, "design", t + 0.2, { art: s.a }),
    text(r + 2, 55.8, 0, 3, "code", t + 0.35, { text: s.t, size: 1.8, weight: 700 }),
  ];
});

const ROWS: string[] = ["Published", "Published", "Published"];
const rows: Block[] = ROWS.flatMap((s, i) => {
  const y = 80 + i * 6;
  const t = 5.2 + i * 0.3;
  return [
    box(4, y, 92, 5.4, "design", t, { tone: i % 2 ? "cream" : "paper", bd: "b", anim: "wipe", dur: 0.35 }),
    lines(70, y + 1.6, 22, 2, "code", t + 0.2, { n: 1, widths: [90] }),
    lines(44, y + 1.6, 12, 2, "code", t + 0.3, { n: 1, widths: [100] }),
    chip(28, y + 1, 12, 3.4, "design", t + 0.4, { text: s, tone: "greenSoft", size: 1.3 }),
    btn(6, y + 1, 9, 3.4, "design", t + 0.5, { text: "Edit", tone: "white", size: 1.3 }),
  ];
});

const GRADES = ["MS1", "MS2", "MS3", "HS1", "HS2", "HS3"];
const tabs: Block[] = GRADES.map((g, i) => chip(4 + i * 12.6, 105, 11, 4.2, "design", 6.8 + i * 0.14, { text: g, tone: i === 0 ? "gold" : "sand", size: 1.6 }));

export const MAHMOUD: Scene = {
  id: "mahmoud",
  label: "موقع مستر محمود الجندي بيتبني: صفحة التعريف، لوحة المعلم بأربعة أقسام، جدول الامتحانات وتبويبات الصفوف",
  url: "mr-mahmoud-elgendy.vercel.app",
  pageH: 122,
  length: 10.4,
  scale: 0.74,
  camera: [
    { at: 3.6, f: 0.42 },
    { at: 5.6, f: 1 },
    { at: 8.4, f: 0 },
  ],
  blocks: [
    frame(2, 8, 96, 36, "code", 0.2),
    frame(2, 46, 96, 18, "code", 0.34),
    frame(2, 68, 96, 52, "code", 0.48),

    box(0, 0, 100, 7, "design", 0.3, { tone: "paper", bd: "b", anim: "wipe", dur: 0.45 }),
    text(4, 2, 0, 3.4, "code", 0.8, { text: "Mr. Mahmoud El-Gendy", size: 2.2, weight: 700 }),
    btn(84, 1.5, 12, 4, "design", 1.2, { text: "Teacher", tone: "navy", size: 1.5 }),

    text(5, 13, 0, 7, "code", 1.0, { text: "About", size: 6.4, weight: 700 }),
    text(5, 21.4, 0, 7, "code", 1.5, { text: "Mr. El-Gendy", size: 6.4, weight: 700 }),
    lines(5, 31, 44, 4, "code", 2.2, { n: 2, widths: [100, 64] }),
    btn(5, 38, 17, 5, "design", 2.6, { text: "WhatsApp", tone: "green", size: 1.8 }),
    btn(24, 38, 17, 5, "design", 2.8, { text: "Facebook", tone: "white", size: 1.8 }),
    pic(54, 11, 41, 32, "design", 1.3, { pic: "board", rad: 1.4, dur: 0.5 }),

    text(4, 43.6, 0, 3, "code", 3.0, { text: "Teacher dashboard", size: 2, weight: 700, color: "muted" }),
    ...sections,
    art(88, 63, 5.6, 5.6, "ai", 4.4, { art: "spark" }),

    text(4, 70, 0, 4, "code", 4.8, { text: "Manage Exams", size: 3.2, weight: 700 }),
    box(4, 76, 92, 5, "design", 5.0, { tone: "sand", anim: "wipe", dur: 0.4 }),
    ...rows,

    text(4, 100, 0, 3, "code", 6.5, { text: "Manage Students", size: 2.2, weight: 700 }),
    ...tabs,
    lines(4, 111, 70, 2.4, "code", 7.6, { n: 3, widths: [100, 90, 60] }),

    ring(5, 38, 17, 5, "ship", 8.6, { rad: 1 }),
    tick(94, 8.8, 3.2, 3.2, "ship", 9.2),
    tick(94, 116, 3.2, 3.2, "ship", 7.6),
  ],
};
