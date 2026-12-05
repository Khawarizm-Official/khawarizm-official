import { Globe } from "lucide-react";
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
        "relative rounded-control border border-navy-border p-8 shadow-elevation-1",
        className,
      )}
    >
      <div className="aspect-[4/5] w-full overflow-hidden rounded-thumbnail bg-navy-surface">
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
        {links.map((link) => (
            <a
              key={link.platform}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} - ${name}`}
              className="inline-flex items-center gap-2 rounded-control border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:border-brand hover:bg-brand hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {link.platform === "linkedin" ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>
              ) : link.platform === "instagram" ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none"/></svg>
              ) : (
                <Globe aria-hidden="true" className="size-4" />
              )}
              <span>{link.label}</span>
            </a>
        ))}
      </div>
    </article>
  );
}

export type { MemberCardProps };
