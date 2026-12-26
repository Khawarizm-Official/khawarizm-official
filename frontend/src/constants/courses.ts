/**
 * The lessons of the Go course that are published so far, as listed on the course page in Khawarizm Hub
 * (titles shortened, order and links unchanged). The Hub page is the always-current list.
 */
export type CourseLesson = { number: string; title: string; videoId: string };

export const GO_LESSONS: CourseLesson[] = [
  { number: "00", title: "البداية", videoId: "Z59v7AUdT-c" },
  { number: "01", title: "ليه تختار لغة Go؟", videoId: "90eeYm9Yfe8" },
  { number: "02", title: "لغة الآلة", videoId: "KuvmduLpjcg" },
  { number: "03", title: "المتغيرات والأنواع", videoId: "dB0wm0Fm9CI" },
  { number: "04", title: "كل شيء عن الطباعة", videoId: "wk_ITa3MJow" },
  { number: "05", title: "ليه القسمة الغريبة دي؟", videoId: "VRZquXADEjk" },
  { number: "06", title: "الكود بيقرر إزاي؟ If و Switch", videoId: "rwKmBZFKU7E" },
];

export const watchUrl = (videoId: string) => `https://www.youtube.com/watch?v=${videoId}`;
