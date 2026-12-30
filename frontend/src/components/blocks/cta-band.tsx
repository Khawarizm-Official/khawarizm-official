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
  /** Drawings above the title (centre, then two satellites). */
  art?: readonly [ArtName, ArtName, ArtName];
  className?: string;
};

/** The gold conversion band (bg/cta): the statement, then the actions side by side under it. */
function CtaBand({ title, description, cta, secondary, className, art = ["rocket", "idea", "chat"] }: CtaBandProps) {
  return (
    <FadeIn y={20}>
      <div className={cn("flex flex-col items-center rounded-large bg-brand px-6 py-12 text-center md:px-14 md:py-16", className)}>
        <ArtCluster items={art} className="mb-6 hidden md:block" />
        <h2 className="text-[length:var(--text-title)] leading-[1.25] font-bold text-balance text-brand-foreground">{title}</h2>
        {description && <p className="mt-4 max-w-xl text-lg leading-9 text-brand-foreground">{description}</p>}
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Magnetic className="w-full sm:w-auto">
            <RouteLink href={cta.href} className={cn(buttonVariants({ variant: "dark", size: "lg" }), "w-full sm:min-w-52")}>
              {cta.label}
            </RouteLink>
          </Magnetic>
          {secondary && (
            <a
              href={secondary.href}
              {...(secondary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(buttonVariants({ variant: "surface", size: "lg" }), "w-full sm:w-auto")}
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
