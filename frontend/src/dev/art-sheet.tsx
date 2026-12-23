import { Art, ART_NAMES } from "@/components/art";

/** Dev-only contact sheet of every illustration (route `/__art`, stripped from production builds). */
export function ArtSheet() {
  return (
    <div className="mx-auto max-w-6xl p-8">
      <div className="grid grid-cols-4 gap-6 sm:grid-cols-6 lg:grid-cols-8">
        {ART_NAMES.map((name) => (
          <figure key={name} className="flex flex-col items-center gap-2 rounded-thumbnail bg-surface p-3">
            <Art name={name} size={96} />
            <figcaption className="font-mono text-xs" dir="ltr">{name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-6 rounded-thumbnail bg-navy p-6">
        {ART_NAMES.slice(0, 12).map((name) => (
          <div key={name} className="grid size-14 place-items-center rounded-pill bg-sand"><Art name={name} size={36} /></div>
        ))}
      </div>
    </div>
  );
}
