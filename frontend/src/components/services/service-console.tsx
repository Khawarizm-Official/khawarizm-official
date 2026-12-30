import { useEffect, useState, type KeyboardEvent } from "react";
import { useLocation } from "react-router";
import { SERVICES_DETAIL } from "@/constants/services";
import { cn } from "@/lib/utils";
import { SERVICE_LOOK } from "./catalog";
import { Glyph } from "./glyph";
import { ServicePanel } from "./service-panel";

const idFromHash = (hash: string) => SERVICES_DETAIL.find((s) => `#${s.id}` === hash)?.id;

/** Home: pick one of the four services, see only that one. `/#web`, `/#apps` … open the matching tab. */
function ServiceConsole() {
  const { hash, key } = useLocation();
  const [active, setActive] = useState(() => idFromHash(hash) ?? SERVICES_DETAIL[0].id);
  const [seen, setSeen] = useState(key);
  if (seen !== key) {
    setSeen(key);
    const wanted = idFromHash(hash);
    if (wanted) setActive(wanted);
  }

  useEffect(() => {
    const onHash = () => setActive((current) => idFromHash(window.location.hash) ?? current);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = event.key === "ArrowLeft" ? 1 : event.key === "ArrowRight" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = SERVICES_DETAIL[(index + step + SERVICES_DETAIL.length) % SERVICES_DETAIL.length];
    setActive(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  const service = SERVICES_DETAIL.find((s) => s.id === active) ?? SERVICES_DETAIL[0];

  return (
    <div>
      <div role="tablist" aria-label="الخدمات" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {SERVICES_DETAIL.map((item, i) => {
          const on = item.id === active;
          return (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="service-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(item.id)}
              onKeyDown={(event) => move(event, i)}
              className={cn(
                "flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-[20px] border-2 border-navy p-3 text-center transition-colors duration-200 sm:flex-row sm:gap-3 sm:p-4 sm:text-start",
                on ? "bg-navy text-navy-foreground" : "bg-surface text-foreground hover:bg-gold-100",
              )}
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-sand">
                <Glyph name={SERVICE_LOOK[item.id].glyph} size={44} />
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-sm leading-6 font-extrabold sm:text-base">{item.title}</span>
                <span dir="ltr" className={cn("block text-center text-xs sm:text-right", on ? "text-brand" : "text-muted")}>{item.en}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div key={service.id} id="service-panel" role="tabpanel" aria-labelledby={`tab-${service.id}`} className="service-enter mt-4">
        <ServicePanel service={service} />
      </div>
    </div>
  );
}

export { ServiceConsole };
