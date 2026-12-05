import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";
import { SITE } from "@/constants/site";

/** Brand emblem from the final Khawarizm logo asset (square, 1300×1300). */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to={ROUTES.home}
      aria-label={`${SITE.name} — الرئيسية`}
      className={cn(
        "inline-flex items-center gap-3 font-heading text-xl font-bold md:text-2xl",
        className,
      )}
    >
      <img
        src="/assets/brand/logo.svg"
        alt=""
        aria-hidden="true"
        className="size-10 rounded-control object-contain md:size-12"
      />
      <span className="font-heading text-xl font-bold text-brand md:text-2xl">
        {SITE.name}
      </span>
    </Link>
  );
}
