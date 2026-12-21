import type { Testimonial } from "@/types";

/**
 * Opinions transcribed from the screenshots in `public/assets/reviews/`.
 * Every `quote` is the exact text visible in its screenshot; `name`/`role` are
 * filled only when the screenshot shows them. YouTube comments are merged in
 * at runtime from `/api/youtube-testimonials` (see `use-youtube-comments.ts`).
 */
export const SCREENSHOT_TESTIMONIALS: Testimonial[] = [
  {
    id: "shot-1",
    name: "يوسف محمود",
    role: "مشارك في الدورة · قيّمها 5 من 5",
    quote: "الشرح كان فوق الممتاز ومعاملتهم كانت راضية تماما عني والمعلم كان ناجح ومؤدب",
    source: { kind: "screenshot", image: "/assets/reviews/review-03.png", label: "رد في نموذج تقييم الدورة" },
  },
  {
    id: "shot-2",
    name: "Hadeel",
    role: "من تعليقات المجتمع",
    quote: "كنت بدور على حاجه زى كده تكون كل الفرص و المنح و التدريبات و المسابقات",
    source: { kind: "screenshot", image: "/assets/reviews/review-02.jpg", label: "لقطة شاشة لتعليقها" },
  },
  {
    id: "shot-3",
    name: "مشارك في الدورة",
    role: "رد في نموذج تقييم الدورة",
    quote: "أكتر حاجة عجبتني إن السيشن كانت مفيدة وشرحت أساسيات الـ Web Development بطريقة بسيطة وواضحة وعرفتني أكتر على المجال والمهارات المطلوبة فيه",
    source: { kind: "screenshot", image: "/assets/reviews/review-04.png", label: "رد في نموذج تقييم الدورة" },
  },
  {
    id: "shot-4",
    name: "Hadeel",
    role: "من تعليقات المجتمع",
    quote: "التشانيل دى تحفه بجد عاش اتمنى تستمرو",
    source: { kind: "screenshot", image: "/assets/reviews/review-01.jpg", label: "لقطة شاشة لتعليقها" },
  },
  {
    id: "shot-5",
    name: "مشارك في السيشن",
    role: "تعليق على السيشن",
    quote: "الشرح ما شاء الله حلو اووي ومبسط واستفدت جدا من السيشن",
    source: { kind: "screenshot", image: "/assets/reviews/review-05.png", label: "لقطة شاشة لتعليقه" },
  },
];
