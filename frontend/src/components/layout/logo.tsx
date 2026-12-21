import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";
import { SITE } from "@/constants/site";

/** Brand emblem (square SVG) + wordmark. Navy on cream by default; pass `tone="dark"` on navy bands. */
export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <Link
      to={ROUTES.home}
      aria-label={`${SITE.name} — الرئيسية`}
      className={cn(
        "inline-flex min-h-11 items-center gap-3 font-heading text-2xl font-bold",
        tone === "dark" ? "text-navy-foreground" : "text-foreground",
        className,
      )}
    >
      <img
        src="/assets/brand/logo.svg"
        alt=""
        aria-hidden="true"
        className="size-10 rounded-control object-contain md:size-11"
      />
      <span>{SITE.name}</span>
    </Link>
  );
}
