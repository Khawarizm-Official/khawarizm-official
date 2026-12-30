import { ArrowUpLeft } from "lucide-react";
import { Art, Hint } from "@/components/art";
import { CHANNEL_ART, SOCIAL_ART } from "@/constants/art-map";
import { CONTACT_CHANNELS, SOCIAL_LINKS } from "@/constants/contact";
import { FOOTER_LEGAL, FOOTER_MENU, HUB, SITE } from "@/constants/site";
import { RouteLink } from "@/components/ui";
import { Container } from "./container";
import { Logo } from "./logo";

const linkClass =
  "inline-flex min-h-11 items-center text-base text-navy-foreground/80 transition-colors hover:text-brand md:min-h-9";

function FooterHeading({ children }: { children: string }) {
  return <h2 className="mb-3 font-heading text-sm font-bold text-brand">{children}</h2>;
}

function Footer() {
  return (
    <footer className="bg-footer text-navy-foreground">
      <Container className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Logo tone="dark" />
          <p className="mt-6 max-w-sm text-base leading-8 text-navy-muted">{SITE.pitch}</p>
        </div>

        <nav aria-label="روابط الموقع" className="md:col-span-2">
          <FooterHeading>الصفحات</FooterHeading>
          <ul>
            {FOOTER_MENU.map((item) => (
              <li key={item.label}>
                <RouteLink href={item.href} className={linkClass}>{item.label}</RouteLink>
              </li>
            ))}
            <li>
              {HUB.url ? (
                <a href={HUB.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {HUB.name}
                  <ArrowUpLeft aria-hidden className="ms-1 size-3.5" />
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center gap-2 text-base text-navy-foreground/50 md:min-h-9">
                  {HUB.name} <span className="text-xs">(قريبًا)</span>
                </span>
              )}
            </li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <FooterHeading>تواصل</FooterHeading>
          <ul>
            {CONTACT_CHANNELS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...(item.label === "واتساب" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${linkClass} [overflow-wrap:anywhere]`}
                >
                  <Art name={CHANNEL_ART[item.label]} size={30} className="me-3 shrink-0" />
                  {item.label === "واتساب" ? "واتساب" : item.label === "الهاتف" ? <span dir="ltr">{item.value}</span> : <span dir="ltr">{item.value.split("@")[0]}<wbr />@{item.value.split("@")[1]}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <FooterHeading>تابعنا</FooterHeading>
          <ul className="grid grid-cols-3 gap-x-3 gap-y-4 pt-1">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}>
                <Hint text={social.label} side="top" decorative>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="block rounded-[14px] transition-transform duration-200 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand motion-reduce:transform-none"
                  >
                    <Art name={SOCIAL_ART[social.label]} size={48} />
                  </a>
                </Hint>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container>
        <div className="flex flex-col items-start justify-between gap-3 border-t border-navy-border py-6 text-sm text-navy-muted md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. جميع الحقوق محفوظة.</p>
          <ul className="flex flex-wrap gap-x-6">
            {FOOTER_LEGAL.map((item) => (
              <li key={item.label}>
                <RouteLink href={item.href} className="inline-flex min-h-11 items-center transition-colors hover:text-brand md:min-h-9">
                  {item.label}
                </RouteLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

export { Footer };
