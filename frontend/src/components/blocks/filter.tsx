import { Fragment } from "react";
import { Art, type ArtName } from "@/components/art";
import { cn } from "@/lib/utils";

export type FilterOption = { id: string; label: string; /** Drawing shown on the desktop tab. */ art?: ArtName };

type FilterProps = {
  options: FilterOption[];
  value: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  className?: string;
};

/** Mobile-first filter: the native 48px dropdown the Figma mobile frame swaps the tabs for (`تصفية الأعمال`). Pair with `FilterTabs` — it renders below `md` only in the section wiring. */
function FilterSelect({ value, onChange, options, ariaLabel, className }: FilterProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.currentTarget.value)}
      aria-label={ariaLabel}
      className={cn(
        "h-12 w-full rounded-md border border-border bg-surface px-4 font-sans text-base text-foreground md:hidden",
        className,
      )}
    >
      {options.map((option) => (
        <option key={option.id} value={option.id}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

/** Desktop filter: plain text tabs separated by Arabic dot glyphs `٠`. Reads on cream by default; `tone="dark"` flips to the navy-band palette (`white` active tab, `navy-muted` idle). */
type FilterTabsProps = FilterProps & {
  /** Band the tabs sit on — `light` = default cream canvas, `dark` = navy (`text-white` active). */
  tone?: "light" | "dark";
};

const TAB_TONES = {
  light: {
    active: "font-bold text-foreground",
    idle: "text-muted hover:text-foreground",
  },
  dark: {
    active: "text-white",
    idle: "text-navy-muted hover:text-white/80",
  },
} as const;

function FilterTabs({ value, onChange, options, ariaLabel, tone = "light", className }: FilterTabsProps) {
  const tokens = TAB_TONES[tone];

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn("hidden items-center justify-center md:flex", className)}
    >
      {options.map((option, i) => (
        <Fragment key={option.id}>
          {i > 0 && !option.art && (
            <span aria-hidden className="mx-6 text-sm leading-6 text-navy-muted">
              ٠
            </span>
          )}
          <button
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className={cn(
              "cursor-pointer font-sans text-base leading-7.5 transition-colors",
              option.art
                ? cn("me-3 flex items-center gap-2.5 rounded-pill border py-1.5 ps-1.5 pe-5 font-heading font-semibold", value === option.id ? "border-brand bg-brand text-brand-foreground" : tone === "dark" ? "border-navy-border text-navy-muted hover:border-navy-300 hover:text-white" : "border-border-strong text-muted hover:text-foreground")
                : cn("px-1 py-2", value === option.id ? tokens.active : tokens.idle),
            )}
          >
            {option.art && (
              <span aria-hidden className="grid size-9 place-items-center rounded-pill bg-sand">
                <Art name={option.art} size={26} />
              </span>
            )}
            {option.label}
          </button>
        </Fragment>
      ))}
    </div>
  );
}

export { FilterSelect, FilterTabs, type FilterProps };
