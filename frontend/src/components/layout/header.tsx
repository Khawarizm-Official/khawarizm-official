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
  "relative rounded-lg px-3 py-2 font-sans text-sm font-semibold text-white/75 transition-colors after:absolute after:bottom-1 after:right-3 after:h-0.5 after:w-0 after:rounded-full after:bg-brand after:transition-all after:duration-300 hover:bg-white/8 hover:text-brand hover:after:w-[calc(100%-1.5rem)]";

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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 text-navy-foreground shadow-lg shadow-navy/10 backdrop-blur-xl">
      <Container className="flex h-[76px] items-center justify-between gap-4 md:h-20 md:gap-6">
        <Logo className="shrink-0 text-white" />

        <nav aria-label="التنقل الرئيسي" className="hidden flex-1 justify-center md:flex">
          <ul className="flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <RouteLink href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={cn(linkClass, isActive(item.href) && "bg-brand/15 text-brand ring-1 ring-inset ring-brand/35 shadow-[0_0_18px_rgba(212,175,55,0.12)] after:w-[calc(100%-1.5rem)]")}>
                  {item.label}
                </RouteLink>
              </li>
            ))}
          </ul>
        </nav>

        <RouteLink
          href={ROUTES.contact}
          className={cn(
            buttonVariants({ variant: "light", size: "lg" }),
            "hidden shrink-0 items-center gap-2 md:inline-flex",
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
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-brand/60 hover:text-brand md:hidden"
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
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-navy md:hidden"
          >
            <Container className="py-4">
              <nav aria-label="التنقل على الهاتف">
                <ul className="grid grid-cols-2 gap-2">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.label}>
                      <RouteLink
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn("block rounded-lg border px-4 py-3 font-sans text-sm font-semibold transition", isActive(item.href) ? "border-brand/60 bg-brand/15 text-brand shadow-[0_0_18px_rgba(212,175,55,0.12)]" : "border-white/10 bg-white/[0.035] text-white hover:border-brand/50 hover:text-brand")}
                      >
                        {item.label}
                      </RouteLink>
                    </li>
                  ))}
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
    </header>
  );
}

export { Header };
