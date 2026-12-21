import { Art } from "@/components/art";
import { Container } from "@/components/layout";
import { RouteLink } from "@/components/ui";
import { KIND_LABELS, PROJECTS } from "@/constants/home";
import { ROUTES } from "@/router/routes";

/** Four real projects, looped twice so the row fills wide screens. */
const ITEMS = [...PROJECTS, ...PROJECTS];

function TickerGroup({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
      dir="rtl"
    >
      {ITEMS.map((project, index) => {
        // Only the first copy of each project is reachable; repeats exist just to fill the row.
        const repeat = hidden || index >= PROJECTS.length;
        return (
          <li
            key={`${project.id}-${index}`}
            aria-hidden={repeat || undefined}
            className="flex items-center"
          >
            <RouteLink
              href={`${ROUTES.works}/${project.id}`}
              tabIndex={repeat ? -1 : undefined}
              data-cursor="شاهد"
              className="group flex items-center gap-3 px-8 py-4 transition-colors hover:text-brand-ink"
            >
              <span
                aria-hidden
                className="grid size-11 shrink-0 place-items-center rounded-full bg-background shadow-elevation-1 transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                <Art name={project.kind === "app" ? "app" : "web"} size={30} />
              </span>
              <span className="font-heading text-2xl font-bold text-foreground group-hover:text-inherit md:text-3xl">
                {project.title}
              </span>
              <span className="self-end pb-1 text-sm text-muted">
                {KIND_LABELS[project.kind]}
              </span>
            </RouteLink>
            <span aria-hidden className="size-2 shrink-0 bg-brand" />
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Proof right under the hero, like the client-logo strips on the reference studios —
 * but made only of projects we actually built. Each name opens its case study.
 */
function WorkTicker() {
  return (
    <section
      aria-label="أعمال اتبنت فعلًا"
      className="border-y border-border-strong bg-sand"
    >
      <Container className="flex items-stretch">
        <p className="flex shrink-0 items-center border-e border-border-strong pe-6 font-heading text-sm font-semibold text-brand-ink md:pe-8">
          اتبنى فعلًا
        </p>
        <div className="marquee min-w-0 flex-1 overflow-hidden" dir="ltr">
          <div className="marquee-track flex w-max">
            <TickerGroup />
            <TickerGroup hidden />
          </div>
        </div>
      </Container>
    </section>
  );
}

export { WorkTicker };
