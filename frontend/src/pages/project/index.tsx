import { ArrowUpLeft } from "lucide-react";
import { useParams } from "react-router";
import { BackLink, CtaBand, ProjectCard, Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { BrowserFrame, buttonVariants } from "@/components/ui";
import { WHATSAPP_LINKS } from "@/constants/contact";
import { KIND_LABELS, PROJECTS } from "@/constants/home";
import { cn } from "@/lib/utils";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { NotFoundPage } from "@/pages/not-found";

const PROJECT_DETAILS: Record<string, { features: string[]; technologies: string[]; sourceUrl?: string }> = {
  "modar-erp": {
    features: ["واجهة دخول عربية واضحة", "تسجيل الدخول باستخدام Google OAuth", "إدارة جلسات المستخدم عبر Supabase Auth", "فصل الواجهة العامة عن مساحة العمل الداخلية"],
    technologies: ["Supabase Auth", "Google OAuth"],
    sourceUrl: "https://github.com/Khawarizm-Official/modar-erp",
  },
  "coffee-wizard": {
    features: ["عرض قصة وهوية المقهى", "استكشاف القهوة المختصة والماتشا", "قسم للمخبوزات وتجارب الاقتران", "مساعد لاختيار المشروب وروابط الطلب والوصول للمكان"],
    technologies: [],
    sourceUrl: "https://github.com/Khawarizm-Official/Coffee-Wizard",
  },
  "molouk-alta7leel": {
    features: ["تنظيم دروس الفيديو حسب المنهج", "الوصول للمحتوى باستخدام أكواد الطلاب", "تسجيل دخول للحسابات", "تجميع المحتوى التعليمي في منصة واحدة"],
    technologies: [],
  },
  "mahmoud-elgendy": {
    features: ["التعريف بالمدرس والمراحل التعليمية", "إبراز التعليم البريطاني والأمريكي", "عرض النتائج والمعلومات التعليمية", "بوابة للمعلم وروابط قنوات التواصل"],
    technologies: [],
  },
};

function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
}

/** Case study: what it is, the challenge and the solution, what it does, real screenshots, then the next works. */
function ProjectPage() {
  const { projectId } = useParams();
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!project) return <NotFoundPage />;
  const related = PROJECTS.filter((item) => item.id !== project.id).slice(0, 2);
  const details = PROJECT_DETAILS[project.id];
  const [cover, ...shots] = project.gallery;
  const address = hostOf(project.liveUrl);
  const kindLabel = KIND_LABELS[project.kind];

  return (
    <>
      <SEO
        title={project.title}
        description={project.description}
        canonical={`${ROUTES.works}/${project.id}`}
        image={project.image}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "الأعمال", path: ROUTES.works },
          { name: project.title },
        ]}
      />

      <Section tone="background" containerClassName="pt-8 pb-16 md:pt-10 md:pb-24">
        <BackLink href={ROUTES.works}>كل الأعمال</BackLink>

        <FadeIn className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end md:gap-10" y={16}>
          <div className="md:col-span-8">
            <p className="font-mono text-sm font-medium text-brand-ink">
              <span dir="ltr">{project.kind === "app" ? "App" : "Website"} · {project.date}</span>
            </p>
            <h1 className="mt-4 text-[length:var(--text-title)] leading-[1.2] font-bold text-balance text-foreground" dir="auto">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-9 text-muted">{project.description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:col-span-4 md:flex-col md:items-stretch">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "w-full")}>
              زيارة المشروع
              <ArrowUpLeft aria-hidden className="size-5" />
            </a>
            {details?.sourceUrl && (
              <a href={details.sourceUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full")}>
                الكود على GitHub
              </a>
            )}
          </div>
        </FadeIn>

        <dl className="mt-10 grid grid-cols-3 border-y border-border-strong py-5 text-sm md:mt-14">
          {[
            ["النوع", kindLabel],
            ["العميل", project.client],
            ["السنة", project.date],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted">{label}</dt>
              <dd className="mt-1 font-heading text-base font-semibold text-foreground md:text-lg" dir="auto">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {cover && (
          <FadeIn className="mt-10 md:mt-14" y={20}>
            <BrowserFrame src={cover} alt={`لقطة من ${project.title}`} address={address} priority width={1520} height={900} />
          </FadeIn>
        )}

        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="font-heading text-sm font-semibold text-brand-ink">التحدي</p>
            <p className="mt-4 text-lg leading-9 text-foreground">{project.challenge}</p>
          </div>
          <div>
            <p className="font-heading text-sm font-semibold text-brand-ink">الحل</p>
            <p className="mt-4 text-lg leading-9 text-foreground">{project.solution}</p>
          </div>
        </div>

        {details && details.features.length > 0 && (
          <div className="mt-16 border-t border-border-strong pt-10 md:mt-20">
            <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">اللي فيه</h2>
            <ul className="mt-6 grid gap-x-12 gap-y-1 md:grid-cols-2">
              {details.features.map((feature, index) => (
                <li key={feature} className="flex gap-4 border-b border-border py-4 text-base leading-8 text-foreground">
                  <span className="font-mono text-sm text-brand-ink" dir="ltr">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            {details.technologies.length > 0 && (
              <p className="mt-6 text-base text-muted">
                التقنيات: <span dir="ltr">{details.technologies.join(" · ")}</span>
              </p>
            )}
          </div>
        )}

        {project.note && <p className="mt-10 max-w-3xl text-sm leading-7 text-muted">ملحوظة: {project.note}</p>}
      </Section>

      {shots.length > 0 && (
        <Section tone="navy" containerClassName="py-16 md:py-24">
          <h2 className="font-heading text-2xl font-bold text-navy-foreground md:text-3xl">لقطات من المشروع</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {shots.map((src, index) => (
              <FadeIn key={src} y={16} delay={Math.min(index, 3) * 0.05}>
                <BrowserFrame src={src} alt={`لقطة ${index + 2} من ${project.title}`} address={address} width={1200} height={750} />
              </FadeIn>
            ))}
          </div>
        </Section>
      )}

      <Section tone="background" containerClassName="py-16 md:py-24">
        <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">من أعمالنا كمان</h2>
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
          {related.map((item) => (
            <ProjectCard key={item.id} project={item} tone="light" />
          ))}
        </div>
      </Section>

      <Section tone="background" containerClassName="pb-16 md:pb-24">
        <CtaBand
          title="عايز مشروعك يبقى هنا؟"
          description="احكيلنا الفكرة، وهنرد عليك بالخطوة الأنسب."
          cta={{ href: ROUTES.contact, label: "ابدأ مشروعك" }}
          secondary={{ href: WHATSAPP_LINKS[2].href, label: "كلمنا على واتساب", external: true }}
        />
      </Section>
    </>
  );
}

export { ProjectPage };
export default ProjectPage;
