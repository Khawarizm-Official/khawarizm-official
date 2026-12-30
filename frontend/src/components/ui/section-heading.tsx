import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Small label above the title (rendered with a short rule before it). */
  eyebrow?: string;
  /** Optional section number, shown in mono before the eyebrow (e.g. "01"). */
  index?: string;
  /** Omit to render the eyebrow alone. */
  title?: string;
  /** `dark` = on a navy band. */
  tone?: "light" | "dark";
  align?: "start" | "center";
  /** `lg` = display-scale section title; `md` = a step smaller for dense pages. */
  size?: "lg" | "md";
  className?: string;
};

/** Eyebrow (index + label) and optional H2 shared by every section. */
function SectionHeading({
  eyebrow,
  index,
  title,
  tone = "light",
  align = "start",
  size = "lg",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {(eyebrow || index) && (
        <p
          className={cn(
            title ? "mb-6" : "",
            "flex items-center gap-3 font-heading text-sm font-semibold",
            align === "center" && "justify-center",
            dark ? "text-brand" : "text-brand-ink",
          )}
        >
          {index && (
            <span dir="ltr" className="font-mono text-sm font-medium tracking-wider">
              {index}
            </span>
          )}
          {index && eyebrow && <span aria-hidden className="size-2.5 rotate-45 bg-current" />}
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      {title && (
        <h2
          className={cn(
            "font-heading font-extrabold text-balance",
            size === "lg"
              ? "text-[length:var(--text-title)] leading-[1.25]"
              : "text-3xl leading-snug md:text-4xl",
            dark ? "text-navy-foreground" : "text-foreground",
          )}
        >
          {title}
        </h2>
      )}
    </div>
  );
}

export { SectionHeading };
