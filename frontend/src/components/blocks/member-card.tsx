import { Instagram, Linkedin, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

type MemberLink = {
  label: string;
  href: string;
  platform: "linkedin" | "instagram" | "portfolio";
};

type MemberCardProps = {
  image: string;
  name: string;
  role: string;
  links: readonly MemberLink[];
  className?: string;
};

export function MemberCard({
  image,
  name,
  role,
  links,
  className,
}: MemberCardProps) {
  return (
    <article
      className={cn(
        "relative rounded-md border border-navy-border p-6",
        className,
      )}
    >
      <div className="aspect-[4/5] w-full overflow-hidden rounded-md bg-navy-surface">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
      </div>
      <h3 className="mt-6 font-heading text-xl font-bold text-white">{name}</h3>
      <p className="mt-1 text-base text-navy-muted">{role}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {links.map((link) => {
          const Icon =
            link.platform === "linkedin"
              ? Linkedin
              : link.platform === "instagram"
                ? Instagram
                : Globe;

          return (
            <a
              key={link.platform}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} - ${name}`}
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:border-brand hover:bg-brand hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <Icon aria-hidden="true" className="size-4" />
              <span>{link.label}</span>
            </a>
          );
        })}
      </div>
    </article>
  );
}

export type { MemberCardProps };
