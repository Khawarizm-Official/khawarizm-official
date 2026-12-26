import type { ArtName } from "@/components/art";
import { hubUrl } from "@/constants/site";
import type {
  Course,
  Project,
  ProjectKind,
} from "@/types";

const ALL_PROJECT_FILTERS: { id: "all" | ProjectKind; label: string; art: ArtName }[] = [
  { id: "all", label: "الكل", art: "layers" },
  { id: "website", label: "مواقع", art: "web" },
  { id: "app", label: "تطبيقات", art: "app" },
  { id: "other", label: "أخرى", art: "star" },
];

export const KIND_LABELS: Record<ProjectKind, string> = {
  website: "موقع",
  app: "تطبيق",
  other: "أخرى",
};

const MODAR = "/assets/projects/modar-erp";
const COFFEE = "/assets/projects/coffee-wizard";
const MOLOUK = "/assets/projects/molouk-alta7leel";
const ELGENDY = "/assets/projects/elgendy-teaching";

/**
 * Project content is written from what each product's real screens show (see `screens`).
 * Claims stay inside that: no numbers, clients or features that are not on screen.
 */
const PROJECT_DATA: Omit<Project, "gallery">[] = [
  {
    id: "modar-erp",
    title: "مدار ERP",
    kind: "app",
    description:
      "لوحة عربية لإدارة المنشأة في مكان واحد: مبيعات وفواتير وعملاء ومخزون ومصروفات وموظفين وتقارير، وبياناتك بتتحفظ تلقائيًا على جهازك.",
    client: "مدار ERP",
    date: "2026",
    challenge:
      "منشأة صغيرة بتدير فواتيرها وعملاءها ومخزونها ومصروفاتها وموظفيها من أكتر من مكان، ومحتاجة نظرة واحدة على أرقامها بالعربي ومن غير تعقيد.",
    solution:
      "بنينا لوحة عربية (RTL) بقائمة جانبية بأقسام المنشأة، وصفحة «نظرة عامة» بأرقام ورسوم بيانية، وسجلات للفواتير والموظفين فيها إضافة وتعديل وحذف وطباعة وتصدير، وتقارير بملخص الأداء المالي. الدخول بحساب Google.",
    note: "اللقطات من نسخة ببيانات تجريبية، والأسماء الشخصية فيها مخفية.",
    liveUrl: "https://modar-erp.vercel.app/",
    image: `${MODAR}/modar-erp-icon.svg`,
    screens: [
      {
        src: `${MODAR}/Screenshot 5.webp`,
        title: "نظرة عامة",
        caption: "أربع بطاقات للإجمالي (المبيعات والمصروفات وقيمة المخزون والعملاء)، ورسم «الأداء المالي» لآخر 6 شهور، ورسم دائري لـ«حالة الفواتير»، وأزرار إنشاء فاتورة وتصدير PDF.",
      },
      {
        src: `${MODAR}/Screenshot 2.webp`,
        title: "المبيعات والفواتير",
        caption: "سجل الفواتير برقم الفاتورة والعميل والإجمالي بالجنيه والكمية والحالة (مدفوعة أو بانتظار الدفع) والتاريخ، مع طباعة وتعديل وحذف، وفلتر بالحالة وتصدير Excel / CSV.",
      },
      {
        src: `${MODAR}/Screenshot 3.webp`,
        title: "الموظفون",
        caption: "سجل الموظفين بالرقم الوظيفي والقسم والراتب والحالة والتاريخ، مع إضافة موظف وتصدير. الأسماء مخفية في اللقطة.",
      },
      {
        src: `${MODAR}/Screenshot 4.webp`,
        title: "التقارير",
        caption: "ملخص الأداء المالي: إجمالي المبيعات والمصروفات وقيمة المخزون وصافي الفرق قبل الضرائب، مع تصدير التقرير وتصدير PDF.",
      },
      {
        src: `${MODAR}/Screenshot 1.webp`,
        title: "حساب جديد",
        caption: "نفس اللوحة قبل إدخال أي بيانات: الأرقام أصفار والرسوم فاضية، وفي القائمة بيان إن البيانات محفوظة محليًا على المتصفح والحفظ التلقائي مفعّل.",
      },
    ],
    features: [
      "قائمة أقسام: نظرة عامة، المبيعات والفواتير، العملاء، المنتجات والمخزون، المصروفات، الموظفون، التقارير",
      "نظرة عامة بأرقام الإجمالي ورسم المبيعات مقابل المصروفات لآخر 6 شهور",
      "سجل فواتير بحالة كل فاتورة، وطباعة وتعديل وحذف",
      "سجل موظفين بالرقم الوظيفي والقسم والراتب والحالة",
      "تقرير مالي بصافي الفرق قبل الضرائب وتصدير PDF",
      "تصدير الفواتير والموظفين إلى Excel / CSV",
      "بحث في السجلات واسم منشأة قابل للتعديل من القائمة",
      "حفظ تلقائي محلي على المتصفح، ودخول بحساب Google",
    ],
    technologies: ["Supabase Auth", "Google OAuth"],
    sourceUrl: "https://github.com/Khawarizm-Official/modar-erp",
    gradient: "from-[#d8ece9] via-[#eef7f5] to-[#c9dfdc]",
  },
  {
    id: "coffee-wizard",
    title: "Coffee Wizard",
    kind: "website",
    description:
      "موقع مقترح (Concept) لمقهى متخصص في المنصورة: القصة والمنيو ومساعد «Ask the Wizard» لاختيار المشروب، بالعربي والإنجليزي.",
    client: "Coffee Wizard",
    date: "2026",
    challenge:
      "مقهى محلي بقائمة متنوعة بين القهوة المتخصصة والماتشا والمخبوزات، ومحتاج موقع يخلّي الزائر يختار ويوصل للمكان ويطلب بسهولة.",
    solution:
      "رحلة من الهيرو للمنيو ومساعد اختيار المشروب (نكهات وساخن أو مثلج وملاحظة حرة)، بلغتين EN وعربي والصفحة كلها بتتقلب لليمين، وقسم «موقعنا» بالخريطة وزر الاتجاهات وروابط الطلب من طلبات وإنستجرام.",
    note: "الموقع مكتوب عليه في الأعلى إنه مقترح وليس الموقع الرسمي للمقهى، وبعض الصور توضيحية (Concept image) وليست صورًا فعلية للمكان.",
    liveUrl: "https://coffee-wizard-one.vercel.app/",
    image: `${COFFEE}/coffee-wizard-hero.webp`,
    screens: [
      {
        src: `${COFFEE}/Screenshot 1.webp`,
        title: "الهيرو",
        caption: "«Your Next Coffee Ritual Starts Here» مع زرين: استكشف المنيو، واسأل الساحر لو محتار. شريط علوي بيوضح إن الموقع مقترح.",
      },
      {
        src: `${COFFEE}/Screenshot 2.webp`,
        title: "Ask the Wizard",
        caption: "نموذج اختيار المشروب: نكهات (حلو، مكسرات، شوكولاتة، فواكه، قوي...)، ساخن أو مثلج أو فاجئني، وملاحظة حرة لحد 280 حرف.",
      },
      {
        src: `${COFFEE}/Screenshot 3.webp`,
        title: "النسخة العربية",
        caption: "نفس الصفحة بالعربي واتجاه من اليمين لليسار: بار تحضير يدوي (V60 وChemex وSyphon وSlow Brew) ومشروبات وماتشا ومخبوزات Chimney.",
      },
      {
        src: `${COFFEE}/Screenshot 4.webp`,
        title: "المنيو",
        caption: "كروت للمشروبات بتصنيفاتها (Pour Over وقهوة ساخنة وغيرها)، وكل كارت بيودّي لتفاصيله في المنيو.",
      },
      {
        src: `${COFFEE}/Screenshot 5.webp`,
        title: "موقعنا",
        caption: "خريطة المكان والعنوان في المنصورة، وزر الاتجاهات، وروابط الطلب من طلبات وإنستجرام. رقم التليفون مخفي في اللقطة.",
      },
    ],
    features: [
      "شريط علوي واضح إن الموقع مقترح وليس الموقع الرسمي",
      "واجهة بلغتين (EN / عربي) والصفحة بتتقلب كاملة في العربي",
      "«Ask the Wizard»: نموذج اختيار مشروب بالنكهة والحرارة وملاحظة حرة",
      "قائمة بتصنيفات: Pour Over، قهوة ساخنة، مشروبات مثلجة، ماتشا، مخبوزات",
      "قسم «موقعنا»: خريطة وعنوان وزر اتجاهات",
      "طلب من طلبات وروابط إنستجرام",
    ],
    technologies: [],
    sourceUrl: "https://github.com/Khawarizm-Official/Coffee-Wizard",
    gradient: "from-[#3a251b] via-[#9d6b43] to-[#d7b78f]",
  },
  {
    id: "molouk-alta7leel",
    title: "ملوك التحليل",
    kind: "website",
    description:
      "منصة دروس فيديو لمستر جمال عيسى لشرح اللغة العربية من أولى إعدادي لتالتة ثانوي، بدخول بكود لكل طالب ومتابعة تقدّمه درس بدرس.",
    client: "مستر جمال عيسى",
    date: "2026",
    challenge:
      "تنظيم شرح اللغة العربية لطلاب المرحلتين الإعدادية والثانوية في مكان واحد بدل ما الدروس تتوزع على أكتر من مكان، مع حماية المحتوى بكود وصول.",
    solution:
      "صفحة رئيسية بهوية المنصة، حسابات للطلاب بكود وصول وحالة تفعيل، ولوحة تقدّم بالدروس المكتملة والنقاط والمعدل، وصفحة درس فيها فيديو ووصف وتعليقات وأسئلة.",
    note: "بيانات الطالب في لقطة الملف الشخصي مخفية.",
    liveUrl: "https://molouk-alta7leel.vercel.app/",
    image: `${MOLOUK}/molouk-alta7leel-favicon.jpeg`,
    screens: [
      {
        src: `${MOLOUK}/mlok 1.jpg`,
        title: "الصفحة الرئيسية",
        caption: "«ملوك تحليل اللغة العربية» بثلاث ميزات: دروس فيديو، محتوى منظم حسب المنهج، ووصول آمن بأكواد للطلاب، وزر تسجيل الدخول أو إنشاء حساب.",
      },
      {
        src: `${MOLOUK}/mlok 2.jpg`,
        title: "تقدّم الطالب",
        caption: "إجمالي الدروس والدروس المكتملة والنقاط والمعدل، وتحتها قائمة الدروس بالصف وحالة كل درس.",
      },
      {
        src: `${MOLOUK}/mlok 3.jpg`,
        title: "الملف الشخصي",
        caption: "المعلومات الأكاديمية (العام الدراسي والصف وحالة الوصول بالكود) وتعديل الاسم واسم المستخدم. بيانات الطالب مخفية في اللقطة.",
      },
    ],
    features: [
      "صفحة رئيسية عربية بثلاث ميزات: دروس فيديو، محتوى منظم، وصول آمن",
      "تسجيل دخول وإنشاء حساب للطلاب",
      "كود وصول لكل طالب وحالة تفعيل ظاهرة في الملف الشخصي",
      "لوحة تقدّم: الدروس المكتملة والنقاط والمعدل وحالة كل درس",
      "صفحة درس بمشغّل فيديو وزر «سجل إنك شاهدت الفيديو» ووصف الدرس",
      "تعليقات وأسئلة تحت كل درس وتحذير من تصوير الشاشة أو تسجيل الفيديو",
    ],
    technologies: [],
    gradient: "from-[#28314c] via-[#4e6596] to-[#a8b7da]",
  },
  {
    id: "mahmoud-elgendy",
    title: "Mr. Mahmoud El-Gendy",
    kind: "website",
    description:
      "موقع لمستر محمود الجندي، مدرس اللغة الإنجليزية: صفحة تعريفية للطلاب وأولياء الأمور، ولوحة تحكم للمعلم لإنشاء الامتحانات وإدارة الطلاب والصور.",
    client: "Mr. Mahmoud El-Gendy",
    date: "2025",
    challenge:
      "تقديم المدرس ورسالته لطلاب الإعدادي والثانوي وأولياء الأمور، وإعطاؤه في نفس الوقت مكان واحد يدير فيه الامتحانات وقوائم الطلاب لكل صف دراسي.",
    solution:
      "صفحة تعريفية بالإنجليزية بتبرز خبرته في التعليم البريطاني والأمريكي وروابط التواصل، ولوحة معلم فيها إنشاء امتحان بأسئلة مخصصة، وإدارة الامتحانات، وإدارة الطلاب بالصف ورقم الكشف، ورفع صور المنصة.",
    note: "اللوحة بتتطلب دخول المعلم. أسماء الطلاب في لقطة إدارة الطلاب مخفية.",
    liveUrl: "https://mr-mahmoud-elgendy.vercel.app/",
    image: `${ELGENDY}/elgendy-portrait.jpg`,
    screens: [
      {
        src: `${ELGENDY}/elgendy-teaching 1 .jpeg`,
        title: "صفحة التعريف",
        caption: "«About Mr. El-Gendy»: خبرة في تدريس الإنجليزية من الإعدادي للثانوي، وروابط واتساب وفيسبوك وإنستجرام.",
      },
      {
        src: `${ELGENDY}/elgendy-teaching 2.jpeg`,
        title: "لوحة المعلم",
        caption: "أربعة أقسام: إنشاء امتحان، إدارة الامتحانات، إدارة الطلاب، إدارة الصور. وتحتها عدّادات: 3 امتحانات، 358 طالبًا، 82 محاولة مكتملة (من نسخة اللقطة).",
      },
      {
        src: `${ELGENDY}/elgendy-teaching 3.jpeg`,
        title: "إدارة الامتحانات",
        caption: "جدول الامتحانات بالعنوان والصف الدراسي وعدد الأسئلة والحالة (Published)، مع أزرار للتعديل والإحصاءات والنسخ والحذف.",
      },
      {
        src: `${ELGENDY}/elgendy-teaching 4.jpeg`,
        title: "إدارة الطلاب",
        caption: "إضافة طالب باسمه ورقم كشفه وصفه، وتبويب لكل صف دراسي (MS1 إلى MS3 وHS1 إلى HS3) بعدد طلابه. الأسماء مخفية في اللقطة.",
      },
    ],
    features: [
      "صفحة تعريفية بالإنجليزية وروابط واتساب وفيسبوك وإنستجرام",
      "لوحة معلم بدخول خاص وأربعة أقسام",
      "إنشاء امتحان بأسئلة مخصصة، وإدارة الامتحانات بحالة النشر",
      "عدّادات: الامتحانات والطلاب والمحاولات المكتملة",
      "إدارة الطلاب بتبويب لكل صف دراسي وإضافة وتعديل وحذف",
      "رفع وإدارة صور المنصة",
    ],
    technologies: [],
    gradient: "from-[#1f2937] via-[#64748b] to-[#d6a85f]",
  },
];

export const PROJECTS: Project[] = PROJECT_DATA.map((project) => ({
  ...project,
  gallery: project.screens.map((screen) => screen.src),
}));

export const COURSES: Course[] = [
  {
    title: "تعلم Go (Golang) بالعربي",
    level: "للمبتدئين، من تثبيت اللغة",
    duration: "عدد الفيديوهات بيتحدّث تلقائيًا من يوتيوب",
    description:
      "كورس مجاني بالعربي تتعلم فيه لغة Go خطوة بخطوة، من التثبيت لحد الـ Generics والـ Pointers. خطة الكورس 19 درس، ومدة كل درس من 8 لـ 16 دقيقة، والدروس بتتنشر تدريجيًا.",
    hubUrl: hubUrl("/courses/crs-mxnp4snxtjf"),
    youtubeUrl: "https://youtube.com/playlist?list=PLbSL3giyvFyc",
    communityUrl: "https://chat.whatsapp.com/IwVUD18l7wTKwBPh6sZ0LG?s=cl&p=a&iam=2",
    facts: ["free", "arabic", "youtube"],
  },
];

/** Filter options, limited to categories that currently have at least one project (no empty tabs). */
export const PROJECT_FILTERS = ALL_PROJECT_FILTERS.filter(
  (filter) => filter.id === "all" || PROJECTS.some((project) => project.kind === filter.id),
);
