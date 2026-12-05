import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Section, SectionAction, FilterSelect, FilterTabs, ShowcaseCard } from "@/components/blocks";
import { RouteLink, SectionHeading } from "@/components/ui";
import { KIND_LABELS, PROJECTS, PROJECT_FILTERS } from "@/constants/home";
import type { ProjectKind } from "@/types";
import { ROUTES } from "@/router/routes";

type Filter = "all" | ProjectKind;

function Works() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = PROJECTS.filter((p) => filter === "all" || p.kind === filter);

  return (
    <Section id="works" tone="navy" containerClassName="pt-16 pb-16 md:pt-24 md:pb-24">
      <SectionHeading
        tone="dark"
        align="center"
        eyebrow="معرض الأعمال"
        title="أحدث الأعمال"
      />

      <FilterSelect
        value={filter}
        onChange={(id) => setFilter(id as Filter)}
        options={PROJECT_FILTERS}
        ariaLabel="تصفية الأعمال"
        className="mt-8"
      />
      <FilterTabs
        value={filter}
        onChange={(id) => setFilter(id as Filter)}
        options={PROJECT_FILTERS}
        ariaLabel="تصفية الأعمال"
        tone="dark"
        className="mt-8"
      />

      <ul className="mt-10 grid items-start gap-x-6 gap-y-8 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              whileHover={{ scale: 1.01 }}
              className={i % 4 === 0 || i % 4 === 3 ? "md:col-span-7" : "md:col-span-5"}
            >
              <RouteLink href={`${ROUTES.works}/${project.id}`}>
                <ShowcaseCard
                  title={project.title}
                  chip={KIND_LABELS[project.kind]}
                  image={project.image}
                  gradient={project.gradient}
                />
              </RouteLink>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <SectionAction
        href={ROUTES.works}
        variant="light"
        rowClassName="mt-12"
      >
        عرض كل الأعمال
      </SectionAction>
    </Section>
  );
}

export { Works };
