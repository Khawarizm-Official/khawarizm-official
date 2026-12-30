import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpLeft, Menu, X } from "lucide-react";
import { buttonVariants, RouteLink } from "@/components/ui";
import { HUB, NAV_ITEMS } from "@/constants/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { contactHref, ROUTES } from "@/router/routes";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Logo } from "./logo";

const SPY_SECTIONS = ["works", "services", "courses", "process", "testimonials", "hub", "contact"] as const;

const linkClass =
  "relative whitespace-nowrap px-3 py-2 font-heading text-[15px] font-semibold text-foreground/70 transition-colors hover:text-foreground after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:origin-right after:scale-x-0 after:bg-brand after:transition-transform after:duration-200 hover:after:scale-x-100";

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const section = useActiveSection(SPY_SECTIONS, pathname === ROUTES.home);
  const contact = contactHref(pathname);

  const isActive = (href: string) => {
    // on Home the highlight follows the scroll position
    if (pathname === ROUTES.home) {
      if (href === ROUTES.home) return section === null;
      return href === `/#${section === "process" ? "services" : section}`;
    }
    // deeper pages light up the Home section they belong to
    const page = href.replace("/#", "/");
    return page !== ROUTES.home && (pathname === page || pathname.startsWith(page + "/"));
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
    const closeOnDesktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => closeOnDesktop.matches && setOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeOnDesktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      closeOnDesktop.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/97 text-foreground backdrop-blur-md">
      <Container className="flex h-[68px] items-center justify-between gap-4 md:h-20">
        <Logo className="shrink-0" />

        <nav aria-label="التنقل الرئيسي" className="hidden min-w-0 flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.label}>
                  <RouteLink
                    href={item.href}
                    aria-current={active ? (pathname === ROUTES.home ? "location" : "page") : undefined}
                    className={cn(linkClass, active && "text-foreground after:scale-x-100")}
                  >
                    {item.label}
                  </RouteLink>
                </li>
              );
            })}
            <li>
              {HUB.url ? (
                <a href={HUB.url} target="_blank" rel="noopener noreferrer" className={cn(linkClass, "inline-flex items-center gap-1")}>
                  {HUB.name}
                  <ArrowUpLeft aria-hidden className="size-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-3 py-2 font-heading text-[15px] font-semibold text-foreground/45">
                  {HUB.name}
                  <span className="rounded-pill border border-border px-2 text-xs font-medium">قريبًا</span>
                </span>
              )}
            </li>
          </ul>
        </nav>

        <RouteLink
          href={contact}
          className={cn(buttonVariants({ variant: "primary", size: "md" }), "hidden shrink-0 lg:inline-flex")}
        >
          ابدأ مشروعك
          <ArrowUpLeft aria-hidden className="size-4" />
        </RouteLink>

        <button
          type="button"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-foreground/30 text-foreground transition hover:bg-foreground hover:text-background lg:hidden"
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
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-80px)] overflow-y-auto border-y border-border bg-background lg:hidden"
          >
            <Container className="pb-6 pt-2">
              <nav aria-label="التنقل على الهاتف">
                <ul className="divide-y divide-border">
                  {NAV_ITEMS.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.label}>
                        <RouteLink
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? (pathname === ROUTES.home ? "location" : "page") : undefined}
                          className={cn(
                            "flex min-h-14 items-center justify-between font-heading text-2xl font-bold",
                            active ? "text-brand-ink" : "text-foreground",
                          )}
                        >
                          {item.label}
                          <ArrowUpLeft aria-hidden className="size-5 opacity-50" />
                        </RouteLink>
                      </li>
                    );
                  })}
                  <li>
                    {HUB.url ? (
                      <a href={HUB.url} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-between font-heading text-2xl font-bold text-foreground">
                        {HUB.name}
                        <ArrowUpLeft aria-hidden className="size-5 opacity-50" />
                      </a>
                    ) : (
                      <span className="flex min-h-14 items-center gap-3 font-heading text-2xl font-bold text-foreground/45">
                        {HUB.name}
                        <span className="rounded-pill border border-border px-2.5 text-sm font-medium">قريبًا</span>
                      </span>
                    )}
                  </li>
                </ul>
              </nav>
              <RouteLink
                href={contact}
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: "primary", size: "lg" }), "mt-4 flex w-full")}
              >
                ابدأ مشروعك
                <ArrowUpLeft aria-hidden className="size-4" />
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
          className="absolute inset-x-0 top-full -z-10 h-screen cursor-default bg-navy/50 lg:hidden"
        />
      )}
    </header>
  );
}

export { Header };
