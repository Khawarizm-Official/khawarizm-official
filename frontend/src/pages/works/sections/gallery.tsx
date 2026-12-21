import { useMemo, useState } from "react";
import { FilterSelect, FilterTabs, ProjectCard, Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { PROJECT_FILTERS, PROJECTS } from "@/constants/home";
import type { ProjectKind } from "@/types";

type Filter = "all" | ProjectKind;

/** Works on a navy band: filter by type, then real screenshots in browser frames. */
function WorksGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered = useMemo(() => (filter === "all" ? PROJECTS : PROJECTS.filter((project) => project.kind === filter)), [filter]);

  return (
    <Section tone="navy" containerClassName="py-16 md:py-24">
      <div>
        <FilterSelect value={filter} onChange={(id) => setFilter(id as Filter)} options={PROJECT_FILTERS} ariaLabel="تصفية الأعمال" />
        <FilterTabs value={filter} onChange={(id) => setFilter(id as Filter)} options={PROJECT_FILTERS} ariaLabel="تصفية الأعمال" tone="dark" className="justify-start" />
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-14 md:mt-14 md:grid-cols-2">
          {filtered.map((project, index) => (
            <FadeIn key={project.id} y={20} delay={Math.min(index, 3) * 0.06} className={index % 2 === 1 ? "md:mt-16" : undefined}>
              <ProjectCard project={project} tone="dark" heading="h2" />
            </FadeIn>
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-base text-navy-muted">مفيش مشاريع في التصنيف ده حاليًا.</p>
      )}
    </Section>
  );
}

export { WorksGallery };
