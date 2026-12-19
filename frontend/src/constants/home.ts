import heroLaptop from "@/assets/home/hero-laptop.webp";
import heroPortrait from "@/assets/home/hero-portrait.webp";
import { GraduationCap, Globe, Smartphone } from "lucide-react";
import type {
  Course,
  HeroImages,
  Project,
  ProjectKind,
  Service,
  Stat,
  Testimonial,
} from "@/types";

/** Hero collage cut-outs (transparent PNGs) wired as `Hero → HeroArt → PhotoFrame` — Vite import hashes the URL at build time. */
export const HERO_IMAGES: HeroImages = {
  laptop: heroLaptop,
  portrait: heroPortrait,
};

/* Keep academy-owned statistics and testimonials unpublished until verified data is supplied. */

export const STATS: Stat[] = [
  { value: "04", label: "أعمال في معرض خوارزم" },
  { value: "03", label: "مجالات نقدم فيها خدماتنا" },
];

export const SERVICES: Service[] = [
  {
    icon: GraduationCap,
    title: "الدورات التعليمية",
    description:
      "دورات تقنية بالعربية تشرح الخوارزميات والبرمجة خطوة بخطوة عبر جلسات مباشرة ومشاريع عملية.",
  },
  {
    icon: Globe,
    title: "تصميم المواقع",
    description:
      "مواقع سريعة وجميلة تعكس هوية مشروعك وتعمل بسلاسة على كل الأجهزة.",
  },
  {
    icon: Smartphone,
    title: "تطوير التطبيقات",
    description:
      "نطوّر تطبيقات متكاملة من الفكرة إلى الإطلاق، بتجربة مستخدم واضحة وأداء موثوق.",
  },
];

const ALL_PROJECT_FILTERS: { id: "all" | ProjectKind; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "website", label: "مواقع" },
  { id: "app", label: "تطبيقات" },
  { id: "other", label: "أخرى" },
];

export const KIND_LABELS: Record<ProjectKind, string> = {
  website: "موقع",
  app: "تطبيق",
  other: "أخرى",
};

export const PROJECTS: Project[] = [
  {
    id: "modar-erp",
    title: "مدار ERP",
    kind: "app",
    description: "مساحة عمل عربية لإدارة الأعمال في مكان واحد، مع دخول آمن عبر Google OAuth وSupabase Auth.",
    client: "مدار ERP",
    date: "2026",
    challenge: "تقديم نقطة دخول واضحة وآمنة لمنشأة تحتاج إلى الوصول إلى لوحة إدارة أعمالها دون تشتيت.",
    solution: "صممنا شاشة دخول هادئة ومباشرة تضع هوية مدار ورسالة إدارة الأعمال في المقدمة، مع جلسة مصادقة موثوقة.",
    note: "المتاح للعامة حاليًا هو شاشة الدخول؛ تفاصيل لوحة التحكم الداخلية غير منشورة.",
    liveUrl: "https://modar-erp.vercel.app/",
    image: "/assets/projects/modar-erp/modar-erp-icon.svg",
    gallery: [
      "/assets/projects/modar-erp/Screenshot 1.webp",
      "/assets/projects/modar-erp/Screenshot 2.webp",
      "/assets/projects/modar-erp/Screenshot 3.webp",
      "/assets/projects/modar-erp/Screenshot 4.webp",
      "/assets/projects/modar-erp/Screenshot 5.webp"
    ],
    gradient: "from-[#d8ece9] via-[#eef7f5] to-[#c9dfdc]",
  },
  {
    id: "coffee-wizard",
    title: "Coffee Wizard",
    kind: "website",
    description: "تجربة ويب لمقهى مختص في المنصورة تجمع القهوة المتخصصة والمشروبات المميزة ومخبوزات الـ chimney.",
    client: "Coffee Wizard",
    date: "2026",
    challenge: "تحويل هوية مقهى محلي وقائمة متنوعة إلى تجربة سهلة للاستكشاف والطلب والوصول إلى المكان.",
    solution: "بنينا رحلة واضحة من القصة والقائمة إلى مساعد اختيار المشروب، مع تصنيفات للقهوة والماتشا والمخبوزات وروابط الطلب والموقع.",
    note: "الموقع المقدم يصف نفسه بأنه concept website، وبعض الصور توضيحية مولدة بالذكاء الاصطناعي وليست صورًا فعلية للمقهى.",
    liveUrl: "https://coffee-wizard-one.vercel.app/",
    image: "/assets/projects/coffee-wizard/coffee-wizard-hero.webp",
    gallery: [
      "/assets/projects/coffee-wizard/Screenshot 1.webp",
      "/assets/projects/coffee-wizard/Screenshot 2.webp",
      "/assets/projects/coffee-wizard/Screenshot 3.webp",
      "/assets/projects/coffee-wizard/Screenshot 4.webp",
      "/assets/projects/coffee-wizard/Screenshot 5.webp",
    ],
    gradient: "from-[#3a251b] via-[#9d6b43] to-[#d7b78f]",
  },
  {
    id: "molouk-alta7leel",
    title: "ملوك التحليل",
    kind: "website",
    description: "منصة مستر جمال عيسى التعليمية المتخصصة في تدريس اللغة العربية من الصف الأول الإعدادي إلى الثالث الثانوي.",
    client: "مستر جمال عيسى",
    date: "2026",
    challenge: "تنظيم شرح اللغة العربية للطلاب داخل مساحة تعليمية واضحة بدلًا من تشتت الدروس والمواد.",
    solution: "قدمت المنصة دروس فيديو مرتبة حسب المنهج، مع وصول آمن يعتمد على أكواد موثوقة للطلاب وتسجيل دخول للحسابات.",
    note: "الاسم التجاري للمنصة واسم المدرس هما البيانات العامة الظاهرة في الموقع؛ لم تُنشر تفاصيل تقنية أو إحصاءات إضافية.",
    liveUrl: "https://molouk-alta7leel.vercel.app/",
    image: "/assets/projects/molouk-alta7leel/molouk-alta7leel-favicon.jpeg",
    gallery: [
      "/assets/projects/molouk-alta7leel/mlok 1.jpg",
      "/assets/projects/molouk-alta7leel/mlok 2.jpg",
      "/assets/projects/molouk-alta7leel/mlok 3.jpg",
      "/assets/projects/molouk-alta7leel/mlok 4.jpg",
    ],
    gradient: "from-[#28314c] via-[#4e6596] to-[#a8b7da]",
  },
  {
    id: "mahmoud-elgendy",
    title: "Mr. Mahmoud El-Gendy",
    kind: "website",
    description: "منصة تعريفية وتعليمية لمستر محمود الجندي، مدرس اللغة الإنجليزية للمرحلتين الإعدادية والثانوية.",
    client: "Mr. Mahmoud El-Gendy",
    date: "2025",
    challenge: "تقديم خبرة المدرس ورسالة التعليم وروابط التواصل في صفحة واحدة واضحة للطلاب وأولياء الأمور.",
    solution: "صممنا صفحة شخصية تبرز التعليم البريطاني والأمريكي، النتائج التعليمية، بوابة المعلم، وقنوات WhatsApp وFacebook وInstagram.",
    note: "الموقع العام لا يعرض تفاصيل الدروس أو الأسعار؛ بوابة المعلم منفصلة وتتطلب تسجيل دخول.",
    liveUrl: "https://mr-mahmoud-elgendy.vercel.app/",
    image: "/assets/projects/elgendy-teaching/elgendy-portrait.jpg",
    gallery: [
      "/assets/projects/elgendy-teaching/elgendy-teaching 1 .jpeg",
      "/assets/projects/elgendy-teaching/elgendy-teaching 2.jpeg",
      "/assets/projects/elgendy-teaching/elgendy-teaching 3.jpeg",
      "/assets/projects/elgendy-teaching/elgendy-teaching 4.jpeg",
    ],  
    gradient: "from-[#1f2937] via-[#64748b] to-[#d6a85f]",
  },
];

export const COURSES: Course[] = [
  {
    title: "تعلم Go (Golang) بالعربي",
    level: "لمن لديه أساسيات البرمجة",
    duration: "عدد الفيديوهات بيتحدّث تلقائيًا من يوتيوب",
    description:
      "كورس مجاني باللغة العربية تبدأ فيه التعرّف على لغة Go وأساسياتها، من المقدمة وأنواع البيانات والمتغيرات إلى عرض البيانات وإسناد القيم. الدروس بتتنشر تدريجيًا، والقائمة بتتحدّث مع كل درس جديد.",
    youtubeUrl: "https://youtube.com/playlist?list=PLbSL3giyvFyc",
    communityUrl: "https://chat.whatsapp.com/IwVUD18l7wTKwBPh6sZ0LG?s=cl&p=a&iam=2",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "[نص رأي مؤقت]",
    name: "[اسم العميل]",
    role: "[الجهة / الدورة]",
    avatar: "/assets/testimonials/avatar-1.webp",
  },
  {
    quote: "[نص رأي مؤقت]",
    name: "[اسم العميل]",
    role: "[الجهة / الدورة]",
    avatar: "/assets/testimonials/avatar-2.webp",
  },
  {
    quote: "[نص رأي مؤقت]",
    name: "[اسم العميل]",
    role: "[الجهة / الدورة]",
    avatar: "/assets/testimonials/avatar-3.webp",
  },
  {
    quote: "[نص رأي مؤقت]",
    name: "[اسم العميل]",
    role: "[الجهة / الدورة]",
    avatar: "/assets/testimonials/avatar-4.webp",
  },
];

/** Filter options, limited to categories that currently have at least one project (no empty tabs). */
export const PROJECT_FILTERS = ALL_PROJECT_FILTERS.filter(
  (filter) => filter.id === "all" || PROJECTS.some((project) => project.kind === filter.id),
);
