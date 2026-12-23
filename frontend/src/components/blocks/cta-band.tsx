import type { ReactNode } from "react";
import { ArtCluster, type ArtName } from "@/components/art";
import { FadeIn, Magnetic } from "@/components/motion";
import { buttonVariants, RouteLink } from "@/components/ui";
import { cn } from "@/lib/utils";

type CtaBandProps = {
  title: string;
  description?: string;
  cta: { href: string; label: string };
  /** Optional secondary link next to the button. */
  secondary?: { href: string; label: string; external?: boolean };
  /** Kept for older callers; the new band is typographic and ignores it. */
  media?: ReactNode;
  /** Drawings beside the button (centre, then two satellites). */
  art?: readonly [ArtName, ArtName, ArtName];
  className?: string;
  mediaClassName?: string;
};

/** The gold conversion band (bg/cta): big statement, one navy button. */
function CtaBand({ title, description, cta, secondary, className, art = ["rocket", "idea", "chat"] }: CtaBandProps) {
  return (
    <FadeIn y={20}>
      <div className={cn("grid gap-8 rounded-large bg-brand px-6 py-12 md:grid-cols-12 md:items-center md:gap-10 md:px-14 md:py-16", className)}>
        <div className="md:col-span-8">
          <h2 className="text-[length:var(--text-title)] leading-[1.25] font-bold text-balance text-brand-foreground">{title}</h2>
          {description && <p className="mt-4 max-w-xl text-lg leading-9 text-brand-foreground">{description}</p>}
        </div>
        <div className="flex flex-col gap-3 md:col-span-4 md:items-center">
          <ArtCluster items={art} className="hidden md:mb-3 md:block" />
          <Magnetic className="w-full md:w-auto">
            <RouteLink href={cta.href} className={cn(buttonVariants({ variant: "dark", size: "lg" }), "w-full md:w-auto")}>
              {cta.label}
            </RouteLink>
          </Magnetic>
          {secondary && (
            <a
              href={secondary.href}
              {...(secondary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex min-h-11 items-center text-base font-semibold text-brand-foreground underline underline-offset-4"
            >
              {secondary.label}
            </a>
          )}
        </div>
      </div>
    </FadeIn>
  );
}

export { CtaBand, type CtaBandProps };
