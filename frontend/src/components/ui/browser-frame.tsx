import { cn } from "@/lib/utils";

import { WindowDots } from "./window-dots";

type BrowserFrameProps = {
  src: string;
  alt: string;
  /** Address shown in the bar, e.g. the project's host. */
  address?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

/** A real screenshot inside a minimal browser frame — the "proof" visual used for studio work. */
function BrowserFrame({ src, alt, address, width = 1520, height = 700, priority, className, imageClassName }: BrowserFrameProps) {
  return (
    <figure className={cn("min-w-0 overflow-hidden rounded-xl border border-border-strong bg-surface shadow-elevation-2", className)}>
      <div dir="ltr" className="flex items-center gap-3 border-b border-border-strong bg-sand px-4 py-3" aria-hidden>
        <WindowDots />
        {address && (
          <span dir="ltr" className="min-w-0 flex-1 truncate rounded-pill bg-surface px-3 py-1 text-center font-mono text-xs text-muted">
            {address}
          </span>
        )}
        {/* balances the dots so the address sits in the middle of the window */}
        <span className="w-[52px] shrink-0" />
      </div>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
        className={cn("block h-auto w-full bg-surface object-cover object-top", imageClassName)}
      />
    </figure>
  );
}

export { BrowserFrame };
