import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "@/lib/utils";

type RouteLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  children: ReactNode;
};

/**
 * Hash destinations use native anchors so the browser scrolls correctly,
 * including when navigating from another route. App pages use Router links.
 */
export function RouteLink({ href, children, className, ...props }: RouteLinkProps) {
  if (href.startsWith("/#")) {
    return (
      <a href={href} className={cn(className)} {...props}>
        {children}
      </a>
    );
  }

  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link to={href} className={cn(className)} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={cn(className)} {...props}>
      {children}
    </a>
  );
}

export type { RouteLinkProps };
