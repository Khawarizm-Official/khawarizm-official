import { ArrowUpLeft } from "lucide-react";
import { useParams } from "react-router";
import { Art, Hint } from "@/components/art";
import { BackLink, CtaBand, ProjectCard, Section } from "@/components/blocks";
import { FadeIn, RevealHeading, ScrollScale } from "@/components/motion";
import { BrowserFrame, buttonVariants } from "@/components/ui";
import { WHATSAPP_LINKS } from "@/constants/contact";
import { KIND_LABELS, PROJECTS } from "@/constants/home";
import { cn } from "@/lib/utils";
import { SEO } from "@/seo";
import { HOME_ANCHORS, ROUTES } from "@/router/routes";
import { NotFoundPage } from "@/pages/not-found";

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
  const [cover, ...shots] = project.screens;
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
            <RevealHeading className="mt-4 text-[length:var(--text-title)] leading-[1.2] font-bold text-balance text-foreground" dir="auto">
              {project.title}
            </RevealHeading>
            <p className="mt-5 max-w-2xl text-lg leading-9 text-muted">{project.description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:col-span-4 md:flex-col md:items-stretch">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "w-full")}>
              زيارة المشروع
              <ArrowUpLeft aria-hidden className="size-5" />
            </a>
            {project.sourceUrl && (
              <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full")}>
                <Art name="branch" size={26} />
                الكود على GitHub
              </a>
            )}
          </div>
        </FadeIn>

        <dl className="mt-10 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3 md:mt-14">
          {([
            ["النوع", kindLabel, project.kind === "app" ? "app" : "web", "نوع المشروع"],
            ["العميل", project.client, "community", "صاحب المشروع"],
            ["السنة", project.date, "calendar", "سنة التنفيذ"],
          ] as const).map(([label, value, art, hint]) => (
            <div key={label} className="rounded-thumbnail border border-border-strong bg-surface p-4 shadow-elevation-1">
              <dt className="flex items-center gap-3 text-muted">
                <Hint text={hint} focusable>
                  <Art name={art} size={44} label={label} />
                </Hint>
                {label}
              </dt>
              <dd className="mt-3 font-heading text-base font-semibold text-foreground md:text-lg" dir="auto">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {cover && (
          <figure className="mt-10 md:mt-14">
            <ScrollScale>
              <BrowserFrame src={cover.src} alt={`${cover.title} — ${project.title}`} address={address} priority width={1520} height={900} />
            </ScrollScale>
            <figcaption className="mt-4 max-w-3xl text-sm leading-7 text-muted">
              <span className="font-heading font-semibold text-foreground">{cover.title}.</span> {cover.caption}
            </figcaption>
          </figure>
        )}

        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="flex items-center gap-3 font-heading text-base font-bold text-brand-ink">
              <Art name="puzzle" size={44} />
              التحدي
            </p>
            <p className="mt-4 text-lg leading-9 text-foreground">{project.challenge}</p>
          </div>
          <div>
            <p className="flex items-center gap-3 font-heading text-base font-bold text-brand-ink">
              <Art name="idea" size={44} />
              الحل
            </p>
            <p className="mt-4 text-lg leading-9 text-foreground">{project.solution}</p>
          </div>
        </div>

        {project.features.length > 0 && (
          <div className="mt-16 border-t border-border-strong pt-10 md:mt-20">
            <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">اللي فيه</h2>
            <ul className="mt-6 grid gap-x-12 gap-y-1 md:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-4 border-b border-border py-4 text-base leading-8 text-foreground">
                  <Art name="check" size={30} className="mt-0.5 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            {project.technologies.length > 0 && (
              <div className="mt-8">
                <p className="font-heading text-sm font-semibold text-muted">التقنيات المستخدمة</p>
                <ul dir="ltr" className="mt-3 flex flex-wrap justify-end gap-2.5">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="inline-flex items-center gap-2 rounded-pill border border-navy/25 bg-surface px-3.5 py-1.5 font-mono text-sm text-foreground shadow-elevation-1">
                      <span aria-hidden className="size-2 rotate-45 bg-brand" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {project.note && <p className="mt-10 max-w-3xl text-sm leading-7 text-muted">ملحوظة: {project.note}</p>}
      </Section>

      {shots.length > 0 && (
        <Section tone="navy" containerClassName="py-16 md:py-24">
          <h2 className="font-heading text-2xl font-bold text-navy-foreground md:text-3xl">لقطات من المشروع</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {shots.map((shot, index) => (
              <FadeIn key={shot.src} y={16} delay={Math.min(index, 3) * 0.05} className="min-w-0">
                <BrowserFrame src={shot.src} alt={`${shot.title} — ${project.title}`} address={address} width={1200} height={750} />
                <p className="mt-4 text-sm leading-7 text-navy-muted">
                  <span className="font-heading font-semibold text-navy-foreground">{shot.title}.</span> {shot.caption}
                </p>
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
          cta={{ href: HOME_ANCHORS.contact, label: "ابدأ مشروعك" }}
          secondary={{ href: WHATSAPP_LINKS[2].href, label: "كلمنا على واتساب", external: true }}
        />
      </Section>
    </>
  );
}

export { ProjectPage };
export default ProjectPage;
