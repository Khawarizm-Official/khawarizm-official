import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { RouteLink } from "@/components/ui";

type BackLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** Detail pages' back affordance: right-pointing arrow (RTL back direction) + semibold caption across the whole hit area. */
function BackLink({ href, children, className }: BackLinkProps) {
  return (
    <RouteLink
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center gap-3 font-heading text-sm font-semibold text-foreground transition-colors hover:text-brand-ink",
        className,
      )}
    >
      <ArrowRight className="size-4" />
      {children}
    </RouteLink>
  );
}

export { BackLink, type BackLinkProps };
