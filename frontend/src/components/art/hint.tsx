import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type HintProps = {
  /** The one-line explanation shown on hover, keyboard focus and tap. */
  text: string;
  children: ReactNode;
  side?: "top" | "bottom";
  /** Make a non-interactive wrapper reachable by keyboard so the explanation isn't mouse-only. */
  focusable?: boolean;
  /** Inside a link/button that already has a name: hide the tooltip from screen readers so it doesn't join that name. */
  decorative?: boolean;
  className?: string;
};

/**
 * Explains a drawing in one sentence. Works on hover, keyboard focus and touch tap; the text is also exposed to
 * screen readers through `aria-describedby`, so the drawing never carries meaning that only a mouse can reach.
 */
export function Hint({ text, children, side = "top", focusable = false, decorative = false, className }: HintProps) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <span
      className={cn("relative inline-flex", className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={() => setOpen(false)}
      onClick={() => setOpen((v) => !v)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <span tabIndex={focusable ? 0 : undefined} aria-describedby={decorative ? undefined : id} className="inline-flex rounded-control outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
        {children}
      </span>
      <span
        id={id}
        role={decorative ? undefined : "tooltip"}
        aria-hidden={decorative || undefined}
        className={cn(
          "pointer-events-none absolute left-1/2 z-30 w-max max-w-[15rem] -translate-x-1/2 rounded-control bg-navy px-3 py-2 text-center font-heading text-[13px] leading-5 font-medium text-navy-foreground shadow-elevation-2 transition-[opacity,translate] duration-150",
          side === "top" ? "bottom-[calc(100%+10px)]" : "top-[calc(100%+10px)]",
          open ? "opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        {text}
        <span
          aria-hidden
          className={cn(
            "absolute left-1/2 size-2 -translate-x-1/2 rotate-45 bg-navy",
            side === "top" ? "-bottom-1" : "-top-1",
          )}
        />
      </span>
    </span>
  );
}
