import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpLeft } from "lucide-react";
import { buttonVariants, RouteLink } from "@/components/ui";
import { NAV_ITEMS } from "@/constants/site";
import { ROUTES } from "@/router/routes";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Logo } from "./logo";

const linkClass =
  "relative whitespace-nowrap rounded-lg px-2.5 py-2 font-heading text-sm font-semibold text-white/75 transition-colors after:absolute after:bottom-1 after:right-2.5 after:h-0.5 after:w-0 after:rounded-full after:bg-brand after:transition-all after:duration-300 hover:bg-white/8 hover:text-brand hover:after:w-[calc(100%-1.25rem)]";

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const isActive = (href: string) => {
    if (href.startsWith("/#")) {
      const sectionRoute = "/" + href.slice(2);
      return (pathname === "/" && hash === href.slice(1)) || pathname === sectionRoute;
    }
    return pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
  };

  // Close the mobile menu on navigation (adjusting state during render, not in an effect).
  const locationKey = pathname + hash;
  const [lastLocationKey, setLastLocationKey] = useState(locationKey);
  if (lastLocationKey !== locationKey) {
    setLastLocationKey(locationKey);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    /** Lock page scroll behind the open menu, and release it if the window grows past the menu breakpoint. */
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    wide.addEventListener("change", onWide);

    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 text-navy-foreground shadow-lg shadow-navy/10 backdrop-blur-xl">
      <Container className="flex h-[72px] items-center justify-between gap-3 md:h-20 md:gap-5">
        <Logo className="shrink-0 text-white" />

        <nav aria-label="التنقل الرئيسي" className="hidden min-w-0 flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.label}>
                  <RouteLink
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      linkClass,
                      active && "bg-brand/12 text-brand after:w-[calc(100%-1.25rem)]",
                    )}
                  >
                    {item.label}
                  </RouteLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <RouteLink
          href={ROUTES.contact}
          className={cn(
            buttonVariants({ variant: "light", size: "lg" }),
            "hidden shrink-0 items-center gap-2 lg:inline-flex",
          )}
        >
          ابدأ مشروعك
          <ArrowUpLeft className="size-4" />
        </RouteLink>

        <button
          type="button"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-brand/60 hover:text-brand lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-navy lg:hidden"
          >
            <Container className="py-3">
              <nav aria-label="التنقل على الهاتف">
                <ul className="grid grid-cols-2 gap-2">
                  {NAV_ITEMS.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.label}>
                        <RouteLink
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "block rounded-control border px-4 py-2.5 font-heading text-sm font-semibold transition",
                            active
                              ? "border-brand/55 bg-brand/12 text-brand"
                              : "border-white/10 bg-white/[0.035] text-white/85 hover:border-brand/50 hover:text-brand",
                          )}
                        >
                          {item.label}
                        </RouteLink>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <RouteLink
                href={ROUTES.contact}
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "mt-3 flex w-full items-center justify-center gap-2",
                )}
              >
                ابدأ مشروعك
                <ArrowUpLeft className="size-4" />
              </RouteLink>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dim the page behind the open menu; tapping it closes the menu. Absolute (not fixed) because the header's backdrop-filter makes it the containing block. */}
      {open && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="absolute inset-x-0 top-full -z-10 h-screen cursor-default bg-navy/60 lg:hidden"
        />
      )}
    </header>
  );
}

export { Header };
