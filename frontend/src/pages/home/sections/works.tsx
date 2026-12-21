import { FadeIn } from "@/components/motion";
import { ProjectCard, Section, SectionAction } from "@/components/blocks";
import { SectionHeading } from "@/components/ui";
import { PROJECTS } from "@/constants/home";
import { ROUTES } from "@/router/routes";

/** 02 — Works: proof comes right after the promise. Real screenshots only. */
function Works() {
  return (
    <Section id="works" tone="navy" containerClassName="py-20 md:py-28">
      <SectionHeading tone="dark" index="02" eyebrow="الأعمال" title="من شغلنا" />
      <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <li key={project.id} className={index % 2 === 1 ? "md:mt-16" : undefined}>
            <FadeIn y={24}>
              <ProjectCard project={project} tone="dark" />
            </FadeIn>
          </li>
        ))}
      </ul>
      <SectionAction href={ROUTES.works} variant="light" rowClassName="mt-16">
        كل الأعمال
      </SectionAction>
    </Section>
  );
}

export { Works };
