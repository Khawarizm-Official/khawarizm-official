import { Link } from "react-router";
import {
  CONTACT_CHANNELS,
  SOCIAL_LINKS,
  WHATSAPP_LINKS,
} from "@/constants/contact";
import {
  FOOTER_LEGAL,
  FOOTER_MENU,
  FOOTER_SERVICES,
  SITE,
} from "@/constants/site";
import { ROUTES } from "@/router/routes";
import type { NavItem } from "@/types";
import { cn } from "@/lib/utils";
import { RouteLink } from "@/components/ui";
import { Container } from "./container";

const SOCIAL_ICONS: Record<(typeof SOCIAL_LINKS)[number]["label"], string> = {
  Instagram: "instagram",
  TikTok: "tiktok",
  Facebook: "facebook",
  LinkedIn: "linkedin",
  YouTube: "youtube",
  Linktree: "linktree",
};

function FooterColumn({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <nav
      aria-label={title}
      className="flex flex-col items-center gap-4 md:items-start"
    >
      <h2 className="font-heading text-base font-medium leading-7 text-brand-ink">
        {title}
      </h2>
      <ul className="flex flex-col items-center gap-0 md:items-start md:gap-2.5">
        {items.map((item) => (
          <li key={item.label}>
            <RouteLink
              href={item.href}
              className="inline-flex min-h-11 items-center font-sans text-base leading-7.5 text-foreground transition-colors hover:text-brand-ink md:min-h-0"
            >
              {item.label}
            </RouteLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-background pt-16 md:pt-24">
      <Container className="grid grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 md:grid-cols-3 md:justify-items-start min-[1280px]:grid-cols-[1.1fr_1fr_1fr_1fr_1.5fr]">
        <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-right">
          <Link
            to={ROUTES.home}
            aria-label={`${SITE.name} — الرئيسية`}
            className="inline-flex min-h-11 items-center font-heading text-xl font-bold text-foreground md:min-h-0 md:text-2xl"
          >
            {SITE.name}
          </Link>
          <p className="max-w-56 text-sm leading-7 text-muted">
            مجتمع تقني نتعلّم فيه بالتطبيق، ونحوّل الأفكار إلى منتجات وحلول رقمية.
          </p>
        </div>

        <FooterColumn title="القائمة" items={FOOTER_MENU} />
        <FooterColumn title="خدماتنا" items={FOOTER_SERVICES} />

        <div className="flex flex-col items-center gap-4 md:items-start">
          <h2 className="font-heading text-base font-medium leading-7 text-brand-ink">
            تابعنا
          </h2>
          <ul className="flex max-w-56 flex-wrap justify-center gap-3 md:justify-start" aria-label="حسابات خوارزم">
            {SOCIAL_LINKS.map((social) => {
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex size-11 items-center justify-center rounded-full bg-brand text-navy transition-colors hover:bg-brand-hover"
                  >
                    <img
                      src={`https://api.iconify.design/simple-icons/${SOCIAL_ICONS[social.label]}.svg?color=%230B1F3A`}
                      alt=""
                      aria-hidden="true"
                      className="size-5"
                      loading="lazy"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col items-center gap-4 md:items-start">
          <h2 className="font-heading text-base font-medium leading-7 text-brand-ink">
            تواصل معنا
          </h2>
          <ul className="flex flex-col items-center gap-0 md:items-start md:gap-2.5">
            {WHATSAPP_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm leading-7 text-foreground transition-colors [overflow-wrap:anywhere] hover:text-brand-ink md:min-h-0"
                >
                  {item.label}
                </a>
              </li>
            ))}
            {CONTACT_CHANNELS.filter((item) => item.label !== "واتساب").map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm leading-7 text-foreground transition-colors [overflow-wrap:anywhere] hover:text-brand-ink md:min-h-0"
                >
                  {item.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="mt-14 pb-10 md:mt-20">
        <div className="border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="font-sans text-sm leading-7.5 text-muted">
              © {new Date().getFullYear()} {SITE.name}. جميع الحقوق محفوظة.
            </p>
            <ul className="flex items-center gap-8 md:gap-12">
              {FOOTER_LEGAL.map((item) => (
                <li key={item.label}>
                  <RouteLink
                    href={item.href}
                    className={cn(
                      "inline-flex min-h-11 items-center font-sans text-sm leading-7.5 text-foreground md:min-h-0",
                      "transition-colors hover:text-brand-ink",
                    )}
                  >
                    {item.label}
                  </RouteLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export { Footer };
