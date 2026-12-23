import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type HintProps = {
  /** The one-line explanation shown on hover, keyboard focus and tap. */
  text: string;
  children: ReactNode;
  side?: "top" | "bottom";
  /** Make a non-interactive wrapper reachable by keyboard so the explanation isn't mouse-only. */
  focusable?: boolean;
  /** Inside a link/button that already has a name: don't also announce the tooltip text. */
  decorative?: boolean;
  className?: string;
};

const EDGE = 8;

/**
 * Explains a drawing in one sentence. Works on hover, keyboard focus and touch tap. The visible bubble only exists
 * while open (so a bubble near the screen edge can never create sideways scrolling), and a screen-reader copy of
 * the text is always present and linked with `aria-describedby`, so nothing is mouse-only.
 */
export function Hint({ text, children, side = "top", focusable = false, decorative = false, className }: HintProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const bubble = useRef<HTMLSpanElement>(null);

  // Keep the bubble inside the viewport: measure once it exists and nudge it sideways if it would be clipped.
  useLayoutEffect(() => {
    const el = bubble.current;
    if (!open || !el) return;
    el.style.marginInlineStart = "0px";
    const rect = el.getBoundingClientRect();
    const max = document.documentElement.clientWidth - EDGE;
    let shift = 0;
    if (rect.left < EDGE) shift = EDGE - rect.left;
    else if (rect.right > max) shift = max - rect.right;
    if (shift) el.style.marginInlineStart = `${shift}px`;
  }, [open]);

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
      <span
        tabIndex={focusable ? 0 : undefined}
        aria-describedby={decorative ? undefined : id}
        className="inline-flex w-full rounded-control outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        {children}
      </span>
      {!decorative && (
        <span id={id} className="sr-only">
          {text}
        </span>
      )}
      {open && (
        <span
          ref={bubble}
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-1/2 z-30 w-max max-w-[15rem] -translate-x-1/2 animate-hint-in rounded-control bg-navy px-3 py-2 text-center font-heading text-[13px] leading-5 font-medium text-navy-foreground shadow-elevation-2",
            side === "top" ? "bottom-[calc(100%+10px)]" : "top-[calc(100%+10px)]",
          )}
        >
          {text}
        </span>
      )}
    </span>
  );
}
