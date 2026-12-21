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
  /** `dark` for navy bands, `light` for cream. */
  tone?: "light" | "dark";
  className?: string;
  /** Heading level; `h2` on pages where the card list directly follows the page title. */
  heading?: "h2" | "h3";
};

/** Studio work tile: a real screenshot in a browser frame, then title, type and a one-line description. The whole card links to the case page. */
function ProjectCard({ project, tone = "dark", className, heading: Heading = "h3" }: ProjectCardProps) {
  const dark = tone === "dark";
  const cover = project.gallery[0] ?? project.image;
  return (
    <RouteLink
      href={`${ROUTES.works}/${project.id}`}
      data-cursor="شاهد"
      className={cn("group block min-w-0 outline-none", className)}
    >
      <article>
        {cover && (
          <BrowserFrame
            src={cover}
            alt={`لقطة من موقع ${project.title}`}
            address={hostOf(project.liveUrl)}
            className="transition-transform duration-300 group-hover:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-accent"
          />
        )}
        <div className="mt-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className={cn("flex items-center gap-2.5 font-heading text-sm font-semibold", dark ? "text-brand" : "text-brand-ink")}>
              <span aria-hidden className="grid size-9 place-items-center rounded-pill bg-sand shadow-[inset_0_-3px_6px_rgba(15,31,69,0.08)]">
                <Art name={project.kind === "app" ? "app" : "web"} size={24} />
              </span>
              {KIND_LABELS[project.kind]} · <span dir="ltr">{project.date}</span>
            </p>
            <Heading className={cn("mt-1 font-heading text-2xl font-bold md:text-3xl", dark ? "text-navy-foreground" : "text-foreground")}>
              {project.title}
            </Heading>
            <p className={cn("mt-2 line-clamp-2 text-base leading-7", dark ? "text-navy-muted" : "text-muted")}>
              {project.description}
            </p>
          </div>
          <span
            aria-hidden
            className={cn(
              "mt-1 flex size-11 shrink-0 items-center justify-center rounded-pill border transition-colors duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground",
              dark ? "border-navy-border text-navy-foreground" : "border-border-strong text-foreground",
            )}
          >
            <ArrowUpLeft className="size-5" />
          </span>
        </div>
      </article>
    </RouteLink>
  );
}

export { ProjectCard };
