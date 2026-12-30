import { ArrowUpLeft } from "lucide-react";
import { Art } from "@/components/art";
import { BrowserFrame, RouteLink } from "@/components/ui";
import { KIND_LABELS } from "@/constants/home";
import { ROUTES } from "@/router/routes";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/** Host of the live site, shown in the browser bar (e.g. `coffee-wizard-one.vercel.app`). */
function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
}

type ProjectCardProps = {
  project: Project;
  className?: string;
  /** Heading level; `h2` on pages where the card list directly follows the page title. */
  heading?: "h2" | "h3";
};

/** Studio work tile: a real screenshot in a browser frame, then title, type and a one-line description. The whole card links to the case page. */
function ProjectCard({ project, className, heading: Heading = "h3" }: ProjectCardProps) {
  const cover = project.gallery[0] ?? project.image;
  return (
    <RouteLink
      href={`${ROUTES.works}/${project.id}`}
      data-cursor="شاهد"
      className={cn("group block min-w-0 outline-none", className)}
    >
      <article className="h-full rounded-[24px] border-2 border-navy bg-surface p-3 pb-5 text-foreground transition-transform duration-300 group-hover:-translate-y-1.5 group-focus-visible:ring-4 group-focus-visible:ring-accent motion-reduce:transform-none">
        {cover && (
          <BrowserFrame
            src={cover}
            alt={`لقطة من موقع ${project.title}`}
            address={hostOf(project.liveUrl)}
                      />
        )}
        <div className="mt-4 flex items-start justify-between gap-4 px-2">
          <div className="min-w-0">
            <p className={"flex items-center gap-2.5 font-heading text-sm font-semibold text-brand-ink"}>
              <span aria-hidden className="grid size-9 place-items-center rounded-pill bg-sand">
                <Art name={project.kind === "app" ? "app" : "web"} size={24} />
              </span>
              {KIND_LABELS[project.kind]} · <span dir="ltr">{project.date}</span>
            </p>
            <Heading className={"mt-2 font-heading text-2xl font-extrabold"}>
              {project.title}
            </Heading>
            <p className={"mt-2 line-clamp-2 text-base leading-7 text-muted"}>
              {project.description}
            </p>
          </div>
          <span
            aria-hidden
            className="mt-1 flex size-11 shrink-0 items-center justify-center rounded-pill border-2 border-navy transition-colors duration-200 group-hover:bg-brand"
          >
            <ArrowUpLeft className="size-5" />
          </span>
        </div>
      </article>
    </RouteLink>
  );
}

export { ProjectCard };
