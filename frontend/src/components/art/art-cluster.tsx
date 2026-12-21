import { Art } from "./art";
import type { ArtName } from "./icons";

type ArtClusterProps = {
  /** Centre drawing, then two satellites. */
  items: readonly [ArtName, ArtName, ArtName];
  className?: string;
};

/** A small still life of three drawings used as the visual signature of a page intro. Decorative; floats slowly unless motion is reduced. */
export function ArtCluster({ items, className }: ArtClusterProps) {
  const [main, left, right] = items;
  return (
    <div aria-hidden className={className}>
      <div className="relative mx-auto h-[148px] w-[210px]">
        <Art name={left} size={68} className="absolute start-0 top-[58px] -rotate-6 motion-safe:animate-float-slow" />
        <Art name={right} size={64} className="absolute end-0 top-[8px] rotate-6 motion-safe:animate-float" />
        <Art name={main} size={116} className="absolute start-1/2 top-[14px] -translate-x-1/2 drop-shadow-[0_10px_14px_rgba(15,31,69,0.12)]" />
        <span className="absolute start-[26px] top-[14px] size-2 rotate-45 bg-brand" />
        <span className="absolute end-[34px] bottom-[10px] size-1.5 rotate-45 bg-navy-400" />
        <span className="absolute start-[94px] bottom-0 size-1.5 rounded-full bg-brand" />
      </div>
    </div>
  );
}
