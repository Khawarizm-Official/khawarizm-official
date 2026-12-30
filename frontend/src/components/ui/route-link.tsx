import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "@/lib/utils";

type RouteLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  children: ReactNode;
};

/** App pages (with or without a #section) use Router links; the layout's scroll manager moves to the section. */
export function RouteLink({ href, children, className, ...props }: RouteLinkProps) {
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
