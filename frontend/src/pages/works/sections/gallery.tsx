import { useMemo, useState } from "react";
import { Section, FilterSelect, FilterTabs, ShowcaseCard } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { RouteLink } from "@/components/ui";
import { KIND_LABELS, PROJECT_FILTERS, PROJECTS } from "@/constants/home";
import type { ProjectKind } from "@/types";

type Filter = "all" | ProjectKind;

/** Portfolio gallery following the Figma work showcase: centered intro, category tabs,
 * and an alternating editorial grid with consistent image proportions. */
function WorksGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered = useMemo(
    () =>
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.kind === filter),
    [filter],
  );

  return (
    <Section tone="background" containerClassName="py-16 md:py-24">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="font-heading text-sm font-semibold tracking-wide text-[#8A5C14] md:text-base">
          معرض المشاريع
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
          أعمال نفخر بتنفيذها
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-muted md:text-lg">
          مجموعة من التجارب الرقمية التي عملنا عليها في المواقع والتطبيقات والمنصات التعليمية.
        </p>
      </FadeIn>

      <div className="mt-8 md:mt-10">
        <FilterSelect
          value={filter}
          onChange={(id) => setFilter(id as Filter)}
          options={PROJECT_FILTERS}
          ariaLabel="تصفية الأعمال"
        />
        <FilterTabs
          value={filter}
          onChange={(id) => setFilter(id as Filter)}
          options={PROJECT_FILTERS}
          ariaLabel="تصفية الأعمال"
          className="mt-2"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-12">
          {filtered.map((project, index) => {
            const span =
              filtered.length === 1
                ? "md:col-span-12"
                : index % 4 === 0 || index % 4 === 3
                  ? "md:col-span-7"
                  : "md:col-span-5";

            return (
              <FadeIn key={project.id} delay={Math.min(index, 5) * 0.06} className={span}>
                <RouteLink
                  href={`/works/${project.id}`}
                  className="block rounded-control outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4"
                  aria-label={`عرض تفاصيل مشروع ${project.title}`}
                >
                  <ShowcaseCard
                    title={project.title}
                    chip={KIND_LABELS[project.kind]}
                    image={project.image}
                    gradient={project.gradient}
                    className="h-[320px] md:h-[416px]"
                  />
                </RouteLink>
              </FadeIn>
            );
          })}
        </div>
      ) : (
        <p className="py-20 text-center text-base text-muted">لا توجد مشاريع في هذا التصنيف حاليًا.</p>
      )}
    </Section>
  );
}

export { WorksGallery };
