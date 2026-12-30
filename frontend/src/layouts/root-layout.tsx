import { lazy, Suspense } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useLocation, useOutlet } from "react-router";
import { Footer, Header, WhatsAppFab } from "@/components/layout";
import { ArtDefs } from "@/components/art";
import { useHashScroll } from "@/hooks/use-hash-scroll";
import { pageTransitionProps } from "@/components/motion/variants";

/** Pointer-only polish: loaded after the page, so GSAP stays out of the entry bundle. */
const CursorChip = lazy(() => import("@/components/motion/cursor-chip").then((m) => ({ default: m.CursorChip })));

/** App-wide wrapper every route renders into. Hosts the shared shell (header/footer) and animates between routes. */
function RootLayout() {
  const location = useLocation();
  /** Snapshot the current outlet so the exiting page keeps rendering its own content while it animates out (mode="wait"). */
  const outlet = useOutlet();
  useHashScroll();

  return (
    /** `reducedMotion="user"` makes every motion animation respect the OS "reduce motion" setting. */
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-svh flex-col bg-background text-foreground">
        <ArtDefs />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-brand focus:px-5 focus:py-3 focus:font-heading focus:text-sm focus:font-bold focus:text-navy focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
        >
          تخطّي إلى المحتوى
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 bg-background outline-none">
          <AnimatePresence mode="wait" initial>
            <motion.div
              key={location.pathname}
              data-path={location.pathname}
              {...pageTransitionProps}
              className="min-h-full"
            >
              {outlet}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
        <WhatsAppFab />
        <Suspense fallback={null}>
          <CursorChip />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export { RootLayout };
export default RootLayout;
