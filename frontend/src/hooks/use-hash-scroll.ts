import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";

/**
 * Scrolling on navigation: to the #section when the URL has one (waiting for the incoming
 * page to mount, since pages are lazy and cross-fade), otherwise to the top.
 */
function useHashScroll() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const changedPage = lastPath.current !== null && lastPath.current !== pathname;
    const firstLoad = lastPath.current === null;

    if (!hash) {
      lastPath.current = pathname;
      if (type !== "POP" && !firstLoad) window.scrollTo({ top: 0, behavior: changedPage ? "instant" : "auto" });
      return;
    }

    let frame = 0;
    let settle = 0;
    let watcher: ResizeObserver | null = null;
    const release = () => {
      watcher?.disconnect();
      window.clearTimeout(settle);
    };
    const startedAt = performance.now();
    const find = () => {
      const page = document.querySelector(`[data-path="${CSS.escape(pathname)}"]`);
      const target = page?.querySelector<HTMLElement>(`#${CSS.escape(decodeURIComponent(hash.slice(1)))}`);
      if (!target) {
        if (performance.now() - startedAt < 4000) frame = requestAnimationFrame(find);
        return;
      }
      // recorded only once we have moved, so a re-run of the effect still counts as a fresh page
      lastPath.current = pathname;
      target.scrollIntoView({ behavior: changedPage || firstLoad ? "instant" : "auto" });
      // on a fresh page the content above (fonts, screenshots) is still growing: stay lined up until the reader takes over
      if (page && (changedPage || firstLoad)) {
        watcher = new ResizeObserver(() => target.scrollIntoView({ behavior: "instant" }));
        watcher.observe(page);
        settle = window.setTimeout(release, 3000);
        for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) window.addEventListener(event, release, { once: true, passive: true });
      }
    };
    frame = requestAnimationFrame(find);
    return () => {
      cancelAnimationFrame(frame);
      release();
      for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) window.removeEventListener(event, release);
    };
  }, [pathname, hash, key, type]);
}

export { useHashScroll };
