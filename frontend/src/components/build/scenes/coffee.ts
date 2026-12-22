import { art, btn, box, chip, field, frame, lines, pic, ring, text, tick, type Block, type Scene } from "../spec";

/** «Coffee Wizard» (concept site, Mansoura): suggestion bar, hero with two buttons, Ask the Wizard form, menu cards, location. Content from the project's own screenshots. */

const CHIPS = ["Sweet", "Nutty", "Chocolate", "Fruity", "Bold"];
const chips: Block[] = CHIPS.map((c, i) => chip(8 + i * 13, 57, 11.4, 4.4, "design", 4.2 + i * 0.18, { text: c, tone: i === 1 ? "gold" : "sand", size: 1.5 }));

const MENU = ["Pour Over", "Hot Coffee", "Iced", "Matcha"];
const cards: Block[] = MENU.flatMap((m, i) => {
  const r = 4 + i * 23.8;
  const t = 6.4 + i * 0.26;
  return [
    pic(r, 82, 21.8, 13, "design", t, { pic: "cup", rad: 1 }),
    text(r, 96.6, 0, 3, "code", t + 0.25, { text: m, size: 1.9, weight: 700 }),
    lines(r, 100.4, 16, 2, "code", t + 0.45, { n: 1, widths: [70] }),
  ];
});

export const COFFEE: Scene = {
  id: "coffee",
  label: "موقع Coffee Wizard بيتبني: الهيرو، نموذج Ask the Wizard، المنيو، وقسم الموقع",
  url: "coffee-wizard-one.vercel.app",
  pageH: 134,
  length: 11,
  scale: 0.74,
  camera: [
    { at: 3.9, f: 0.5 },
    { at: 6.0, f: 0.85 },
    { at: 8.4, f: 0 },
  ],
  blocks: [
    frame(2, 8, 96, 36, "code", 0.2),
    frame(2, 46, 96, 28, "code", 0.34),
    frame(2, 78, 96, 28, "code", 0.46),
    frame(2, 108, 96, 22, "code", 0.58),

    // proposal bar + header
    box(0, 0, 100, 4, "design", 0.2, { tone: "goldSoft", anim: "wipe", dur: 0.4 }),
    text(4, 0.7, 0, 2.6, "code", 0.5, { text: "موقع مقترح (Concept)، مش الموقع الرسمي للمقهى", size: 1.5, color: "goldInk" }),
    box(0, 4, 100, 6, "design", 0.5, { tone: "paper", bd: "b", anim: "wipe", dur: 0.4 }),
    text(4, 5.6, 0, 3, "code", 0.8, { text: "Coffee Wizard", size: 2.2, weight: 700 }),
    text(60, 5.8, 0, 3, "code", 1.1, { text: "Menu", size: 1.7 }),
    text(70, 5.8, 0, 3, "code", 1.2, { text: "Our Place", size: 1.7 }),
    btn(88, 5.3, 8, 3.6, "design", 1.35, { text: "EN | عربي", tone: "white", size: 1.4 }),

    // hero
    text(5, 16, 0, 6, "code", 1.0, { text: "Your Next Coffee", size: 5.6, weight: 700 }),
    text(5, 23.2, 0, 6, "code", 1.5, { text: "Ritual Starts Here", size: 5.6, weight: 700 }),
    lines(5, 32, 40, 3.4, "code", 2.2, { n: 2, widths: [100, 70] }),
    btn(5, 40, 19, 5, "design", 2.6, { text: "Explore the Menu", size: 1.7 }),
    btn(26, 40, 21, 5, "design", 2.8, { text: "Ask the Wizard", tone: "navy", size: 1.7 }),
    pic(54, 14, 42, 30, "design", 1.3, { pic: "cup", rad: 1.4, dur: 0.5 }),
    art(88, 36, 7, 7, "ai", 3.3, { art: "spark" }),

    // Ask the Wizard
    box(4, 48, 92, 26, "design", 3.8, { tone: "sand", rad: 1.4, anim: "wipe", dur: 0.5 }),
    text(8, 50.6, 0, 4, "code", 4.0, { text: "Ask the Wizard", size: 3, weight: 700 }),
    ...chips,
    btn(8, 63, 16, 4.4, "design", 4.9, { text: "Hot", tone: "gold", size: 1.5 }),
    btn(26, 63, 16, 4.4, "design", 5.0, { text: "Iced", tone: "white", size: 1.5 }),
    btn(44, 63, 20, 4.4, "design", 5.1, { text: "Surprise me", tone: "white", size: 1.5 }),
    field(8, 68.4, 84, 4.2, "code", 5.3, { text: "ملاحظتك للساحر (لحد 280 حرف)", size: 1.5 }),
    chip(66, 63.6, 24, 3.4, "ai", 5.6, { text: "الساحر بيقترح مشروبك", tone: "navy", size: 1.4 }),

    // menu
    text(4, 77, 0, 3.6, "code", 6.2, { text: "Menu", size: 3, weight: 700 }),
    ...cards,

    // location
    box(0, 108, 100, 22, "design", 8.4, { tone: "navy", anim: "wipe", dur: 0.5 }),
    pic(52, 111, 44, 16, "design", 8.8, { pic: "map", rad: 1.2 }),
    text(5, 113, 0, 4, "code", 9.0, { text: "موقعنا، المنصورة", size: 3, weight: 700, color: "white" }),
    btn(5, 120, 16, 4.6, "design", 9.3, { text: "الاتجاهات", size: 1.7 }),
    btn(23, 120, 18, 4.6, "design", 9.4, { text: "اطلب من طلبات", tone: "white", size: 1.7 }),

    ring(5, 40, 19, 5, "ship", 9.9, { rad: 1 }),
    tick(94, 11, 3.2, 3.2, "ship", 10.3),
    tick(94, 126, 3.2, 3.2, "ship", 7.9),
  ],
};
