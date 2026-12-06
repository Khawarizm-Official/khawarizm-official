import { useState } from "react";
import { Check, ExternalLink, ImagePlus, Link as LinkIcon, Share2 } from "lucide-react";
import { useParams } from "react-router";
import {
  BackLink,
  CtaBand,
  MetaStrip,
  PageIntro,
  Section,
  ShowcaseCard,
} from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { RouteLink, SectionHeading } from "@/components/ui";
import { KIND_LABELS, PROJECTS } from "@/constants/home";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { NotFoundPage } from "@/pages/not-found";

const SCREENSHOT_SLOTS = [
  { number: "01", title: "الواجهة الرئيسية", hint: "لقطة توضح أول شاشة يراها المستخدم", src: "/assets/projects/mlok 1.jfif" },
  { number: "02", title: "الصفحة الداخلية", hint: "لقطة لأهم صفحة أو مساحة داخل المشروع", src: "/assets/projects/mlok 2.jfif" },
  { number: "03", title: "التفاصيل والخصائص", hint: "لقطة لميزة أساسية داخل المشروع", src: "/assets/projects/mlok 3.jfif" },
  { number: "04", title: "تجربة الاستخدام", hint: "لقطة إضافية توضح رحلة المستخدم", src: "/assets/projects/mlok 4.jfif" },
];

const PROJECT_DETAILS: Record<string, { overview: string; features: string[]; technologies: string[]; sourceUrl?: string }> = {
  "modar-erp": {
    overview: "مدار ERP مساحة عمل عربية لإدارة الأعمال. النسخة العامة المتاحة حاليًا تركز على شاشة الدخول، بينما تظل تفاصيل لوحة التحكم الداخلية غير منشورة.",
    features: ["واجهة دخول عربية واضحة", "تسجيل الدخول باستخدام Google OAuth", "إدارة جلسات المستخدم عبر Supabase Auth", "فصل الواجهة العامة عن مساحة العمل الداخلية"],
    technologies: ["Supabase Auth", "Google OAuth"],
    sourceUrl: "https://github.com/Khawarizm-Official/modar-erp",
  },
  "coffee-wizard": {
    overview: "موقع concept لمقهى مختص في المنصورة، يعرض هوية المكان ومشروباته ومخبوزاته في تجربة واحدة تساعد الزائر على الاستكشاف واختيار ما يناسبه.",
    features: ["عرض قصة وهوية المقهى", "استكشاف القهوة المختصة والماتشا", "قسم للمخبوزات وتجارب الاقتران", "مساعد لاختيار المشروب وروابط الطلب والوصول للمكان"],
    technologies: [],
    sourceUrl: "https://github.com/Khawarizm-Official/Coffee-Wizard",
  },
  "molouk-alta7leel": {
    overview: "منصة تعليمية لمستر جمال عيسى لتنظيم محتوى اللغة العربية لطلاب المراحل الإعدادية والثانوية، مع تجربة مخصصة للطلاب المسجلين.",
    features: ["تنظيم دروس الفيديو حسب المنهج", "الوصول للمحتوى باستخدام أكواد الطلاب", "تسجيل دخول للحسابات", "تجميع المحتوى التعليمي في منصة واحدة"],
    technologies: [],
  },
  "mahmoud-elgendy": {
    overview: "موقع تعريفي وتعليمي لمستر محمود الجندي، يقدّم المدرس ومجالات تدريسه ونتائجه وروابط التواصل، مع بوابة منفصلة للمعلم.",
    features: ["التعريف بالمدرس والمراحل التعليمية", "إبراز التعليم البريطاني والأمريكي", "عرض النتائج والمعلومات التعليمية", "بوابة للمعلم وروابط قنوات التواصل"],
    technologies: [],
  },
};

function ScreenshotPlaceholder({ number, title, hint, src }: (typeof SCREENSHOT_SLOTS)[number]) {
  return (
    <figure className="overflow-hidden rounded-md border border-[#EBD9B0] bg-white shadow-elevation-1">
      <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#F5E6C8]/45 p-2 sm:p-3">
        <img src={src} alt={`سكرين شوت ${title} من منصة ملوك التحليل`} loading="lazy" className="h-full w-full rounded-sm object-contain" />
      </div>
      <figcaption className="px-5 py-4">
        <span className="font-mono text-[11px] tracking-[0.2em] text-[#8A5C14]">SCREENSHOT {number}</span>
        <h3 className="mt-2 font-heading text-base font-bold text-brand-ink">{title}</h3>
        <p className="mt-1 text-sm leading-7 text-muted">{hint}</p>
      </figcaption>
    </figure>
  );
}

function ProjectPage() {
  const { projectId } = useParams();
  const [copyFeedback, setCopyFeedback] = useState<"success" | "error" | null>(null);
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!project) return <NotFoundPage />;
  const related = PROJECTS.filter((item) => item.id !== project.id).slice(0, 2);
  const details = PROJECT_DETAILS[project.id];
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";
  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(project.title);

  const copyProjectLink = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(currentUrl);
      } else {
        const field = document.createElement("textarea");
        field.value = currentUrl;
        field.setAttribute("readonly", "");
        field.style.position = "absolute";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copiedSuccessfully = document.execCommand("copy");
        document.body.removeChild(field);
        if (!copiedSuccessfully) throw new Error("Copy command failed");
      }
      setCopyFeedback("success");
    } catch {
      setCopyFeedback("error");
    }
  };

  const shareProject = async () => {
    if (typeof navigator === "undefined" || !navigator.share) return;
    try {
      await navigator.share({ title: project.title, url: currentUrl });
    } catch {
      // The visitor may dismiss the native share sheet.
    }
  };

  return (
    <>
      <SEO
        title={project.title}
        description={project.description}
        canonical={`${ROUTES.works}/${project.id}`}
        image={project.image}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "أعمالنا", path: ROUTES.works },
          { name: project.title },
        ]}
      />

      <Section tone="background" containerClassName="pt-8 pb-20 md:pt-12 md:pb-28">
        <BackLink href={ROUTES.works}>العودة إلى الأعمال</BackLink>

        <FadeIn className="mx-auto mt-12 max-w-4xl md:mt-16">
          <PageIntro
            eyebrow={KIND_LABELS[project.kind]}
            title={project.title}
            lead={project.description}
            note={project.note}
          />

          <div className="mt-8 flex flex-col gap-4 rounded-md border border-[#EBD9B0] bg-white p-5 shadow-elevation-1 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-muted">رابط المشروع المباشر</p>
              <p dir="ltr" className="mt-2 break-all text-left font-mono text-sm text-brand-ink sm:text-base">{project.liveUrl}</p>
            </div>
            <RouteLink
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-control bg-brand-ink px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-[#1E376B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
            >
              زيارة المشروع <ExternalLink className="size-4" />
            </RouteLink>
          </div>
        </FadeIn>

        <FadeIn className="mx-auto mt-10 max-w-4xl md:mt-12" delay={0.08}>
          <MetaStrip
            items={[
              { label: "الفئة", value: KIND_LABELS[project.kind] },
              { label: "العميل", value: project.client },
              { label: "سنة التنفيذ", value: project.date },
            ]}
          />
        </FadeIn>

        <FadeIn className="mt-14 md:mt-20" delay={0.12}>
          <div className={`relative h-72 overflow-hidden rounded-md bg-gradient-to-br md:h-[560px] ${project.gradient}`}>
            {project.image && <img src={project.image} alt={`لوجو وهوية مشروع ${project.title}`} className={project.id === "molouk-alta7leel" ? "h-full w-full object-contain p-12 md:p-20" : "h-full w-full object-cover"} />}
            <div aria-hidden className="absolute inset-0 bg-navy/10" />
          </div>
        </FadeIn>

        <FadeIn className="mx-auto mt-20 max-w-4xl md:mt-28">
          <SectionHeading title="عن المشروع" />
          <p className="mt-6 text-base leading-8 text-muted md:text-lg md:leading-9">{project.description}</p>
        </FadeIn>

        <FadeIn className="mx-auto mt-16 max-w-4xl rounded-md border border-border bg-white p-6 md:mt-20 md:p-10" delay={0.06}>
          <span className="font-mono text-xs tracking-[0.2em] text-[#8A5C14]">PROJECT OVERVIEW</span>
          <SectionHeading title="ماذا يقدم المشروع؟" />
          <p className="mt-5 text-base leading-8 text-muted">{details?.overview ?? project.description}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {(details?.features ?? []).map((feature, index) => (
              <div key={feature} className="flex items-start gap-3 rounded-md bg-[#FBF3E3] p-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#E5B65C] font-mono text-xs font-bold text-brand-ink">{String(index + 1).padStart(2, "0")}</span>
                <p className="pt-0.5 text-sm leading-7 text-brand-ink">{feature}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn className="mx-auto mt-16 max-w-4xl rounded-md border border-border bg-white p-6 md:mt-20 md:p-10" delay={0.04}>
          <span className="font-mono text-xs tracking-[0.2em] text-[#8A5C14]">TECHNOLOGY & SOURCE</span>
          <SectionHeading title="التقنيات المستخدمة" />
          <p className="mt-4 text-sm leading-7 text-muted">التقنيات والتكاملات التي تم التأكد منها لهذا المشروع.</p>
          {details?.technologies?.length ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {details.technologies.map((technology) => (
                <span key={technology} className="inline-flex items-center gap-2 rounded-control border border-[#EBD9B0] bg-[#FBF3E3] px-4 py-2.5 text-sm font-semibold text-brand-ink">
                  <span className="size-2 rounded-full bg-[#E5B65C]" />
                  {technology}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-5 rounded-md bg-[#FBF3E3] px-4 py-3 text-sm leading-7 text-muted">هنضيف أسماء التقنيات هنا بعد مراجعة مستودع المشروع والتأكد منها.</p>
          )}
          <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-heading text-base font-bold text-brand-ink">الكود المصدري</h3>
              <p className="mt-1 text-sm leading-7 text-muted">{details?.sourceUrl ? "استعرض المستودع والملفات الخاصة بالمشروع." : "لم يُضف رابط مستودع عام لهذا المشروع بعد."}</p>
            </div>
            {details?.sourceUrl ? (
              <a href={details.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-control bg-brand-ink px-5 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-[#1E376B]">
                <img src="https://api.iconify.design/simple-icons/github.svg?color=%23FFFFFF" alt="" aria-hidden="true" className="size-4" /> عرض الكود على GitHub <ExternalLink className="size-4" />
              </a>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-2 rounded-control border border-[#EBD9B0] px-4 py-3 text-xs font-semibold text-muted">
                <img src="https://api.iconify.design/simple-icons/github.svg?color=%230F1F45" alt="" aria-hidden="true" className="size-4 shrink-0" /> رابط GitHub قيد الإضافة
              </span>
            )}
          </div>
        </FadeIn>

        <FadeIn className="mx-auto mt-16 grid max-w-4xl gap-10 border-t border-border pt-12 md:mt-20 md:grid-cols-2 md:gap-14 md:pt-16">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#8A5C14]">01 / THE CHALLENGE</span>
            <SectionHeading title="التحدي" />
            <p className="mt-5 text-base leading-8 text-muted">{project.challenge}</p>
          </div>
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#8A5C14]">02 / THE SOLUTION</span>
            <SectionHeading title="الحل والتنفيذ" />
            <p className="mt-5 text-base leading-8 text-muted">{project.solution}</p>
          </div>
        </FadeIn>

        <FadeIn className="mt-20 md:mt-28" delay={0.08}>
          <div className="mx-auto max-w-4xl">
            <span className="font-mono text-xs tracking-[0.2em] text-[#8A5C14]">03 / PROJECT GALLERY</span>
            <SectionHeading title="لقطات من المشروع" />
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              هنضيف هنا صورًا فعلية من داخل المشروع لتوضيح الواجهات والخصائص وطريقة الاستخدام. المساحات دي جاهزة لاستقبال السكرينات الخاصة بكل مشروع.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {SCREENSHOT_SLOTS.map((slot) => <ScreenshotPlaceholder key={slot.number} {...slot} />)}
          </div>
        </FadeIn>

        <FadeIn className="mx-auto mt-20 max-w-4xl border-t border-border pt-12 md:mt-28 md:pt-16">
          <div className="flex flex-col gap-6 rounded-md bg-[#F5E6C8]/55 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <h2 className="font-heading text-xl font-bold text-brand-ink">جرّب المشروع بنفسك</h2>
              <p className="mt-2 text-sm leading-7 text-muted">افتح النسخة المنشورة واستكشف التجربة مباشرة.</p>
            </div>
            <RouteLink
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-control border border-brand-ink px-6 py-3 font-heading text-sm font-bold text-brand-ink transition-colors hover:bg-brand-ink hover:text-white"
            >
              فتح الموقع <ExternalLink className="size-4" />
            </RouteLink>
          </div>

          <div className="mt-10 rounded-md border border-[#EBD9B0] bg-white p-6 md:p-8">
            <div className="flex flex-col gap-2 text-center">
              <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-[#FBF3E3] text-[#8A5C14]">
                <Share2 className="size-5" />
              </span>
              <h2 className="font-heading text-lg font-bold text-brand-ink">شارك المشروع</h2>
              <p className="text-sm leading-7 text-muted">لو المشروع عجبك، ابعته لحد ممكن يستفيد منه أو يهمه يشوفه.</p>
            </div>
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={copyProjectLink}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control bg-brand-ink px-5 py-3 font-heading text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1E376B] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <LinkIcon className="size-4" /> نسخ رابط المشروع
              </button>
              <a
                href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control border border-[#EBD9B0] bg-[#FBF3E3] px-5 py-3 font-heading text-sm font-bold text-brand-ink transition-all hover:-translate-y-0.5 hover:border-[#B88B3D] hover:bg-[#F5E6C8] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <img src="https://api.iconify.design/simple-icons/whatsapp.svg?color=%230F1F45" alt="" aria-hidden="true" className="size-4 shrink-0" /> واتساب
              </a>
              <button
                type="button"
                onClick={shareProject}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control border border-[#EBD9B0] bg-white px-5 py-3 font-heading text-sm font-bold text-brand-ink transition-all hover:-translate-y-0.5 hover:bg-[#FBF3E3] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <Share2 className="size-4" /> مشاركة أخرى
              </button>
            </div>
            {copyFeedback && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-4 flex items-center justify-center gap-2 rounded-control px-4 py-3 text-sm font-semibold ${copyFeedback === "success" ? "bg-[#FBF3E3] text-brand-ink" : "bg-[#FBE0DE] text-[#9F2D29]"}`}
              >
                {copyFeedback === "success" ? (
                  <><Check className="size-4" /> تم نسخ رابط المشروع بنجاح</>
                ) : (
                  "تعذر نسخ الرابط، حاول مرة أخرى"
                )}
              </p>
            )}
          </div>
        </FadeIn>
      </Section>

      <Section tone="background" containerClassName="border-t border-border py-16 md:py-20">
        <h2 className="font-heading text-2xl font-bold text-foreground">مشاريع ذات صلة</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {related.map((item) => (
            <RouteLink key={item.id} href={`${ROUTES.works}/${item.id}`}>
              <ShowcaseCard title={item.title} chip={KIND_LABELS[item.kind]} image={item.image} gradient={item.gradient} />
            </RouteLink>
          ))}
        </div>
      </Section>

      <Section tone="background" containerClassName="pb-20 md:pb-24">
        <CtaBand
          title="جاهز تبدأ مشروعك؟"
          description="تواصل معنا اليوم، وسنساعدك في تحويل فكرتك إلى مشروع حقيقي."
          cta={{ href: ROUTES.contact, label: "تواصل معنا" }}
          media={<img src="/assets/shared/cta-illustration.svg" alt="" className="mx-auto w-full max-w-110 object-contain" />}
          className="md:gap-16 md:py-20"
        />
      </Section>
    </>
  );
}

export { ProjectPage };
export default ProjectPage;
