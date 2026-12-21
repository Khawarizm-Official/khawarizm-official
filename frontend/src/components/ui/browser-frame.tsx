import { cn } from "@/lib/utils";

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
    <figure className={cn("min-w-0 overflow-hidden rounded-thumbnail border border-navy-border bg-navy shadow-elevation-2", className)}>
      <div className="flex items-center gap-3 border-b border-navy-border bg-navy-surface px-4 py-2.5" aria-hidden>
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-navy-border" />
          <span className="size-2.5 rounded-full bg-navy-border" />
          <span className="size-2.5 rounded-full bg-navy-border" />
        </span>
        {address && (
          <span dir="ltr" className="min-w-0 flex-1 truncate rounded-pill bg-navy px-3 py-0.5 text-center font-mono text-xs text-navy-muted">
            {address}
          </span>
        )}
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
