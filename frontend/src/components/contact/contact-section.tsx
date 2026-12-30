import { Mail, Phone } from "lucide-react";
import { Section } from "@/components/blocks";
import { buttonVariants } from "@/components/ui";
import { CONTACT_EMAIL, CONTACT_PHONE, WHATSAPP_LINKS } from "@/constants/contact";
import { cn } from "@/lib/utils";
import { ContactForm } from "./contact-form";

type ContactSectionProps = {
  title?: string;
  description?: string;
};

/**
 * The end of every main page: the invitation and the direct routes (WhatsApp, call)
 * beside the project form. Every "ابدأ مشروعك" scrolls here.
 */
function ContactSection({
  title = "عندك فكرة؟ خلّينا نبنيها",
  description = "احكيلنا عنها، وهنرد عليك بالخطوة الأنسب ليها.",
}: ContactSectionProps) {
  return (
    <Section id="contact" tone="navy" className="scroll-mt-16 md:scroll-mt-20" containerClassName="py-16 md:py-24">
      <div className="grid gap-5 lg:grid-cols-[0.88fr_1.12fr] lg:items-stretch">
        <div className="flex flex-col rounded-[24px] border-2 border-navy-border bg-navy-surface p-6 text-navy-foreground sm:p-8 lg:p-10">
          <h2 className="font-heading text-3xl leading-snug font-bold text-balance md:text-4xl">{title}</h2>
          <p className="mt-4 text-lg leading-9 text-navy-muted">{description}</p>

          <p className="mt-8 font-heading text-base font-bold text-brand">لو أسرع بالنسبة لك، كلّمنا</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={WHATSAPP_LINKS[2].href} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "px-3")}>
              واتساب
            </a>
            <a href={CONTACT_PHONE.href} className={cn(buttonVariants({ variant: "surface", size: "lg" }), "px-3")}>
              <Phone aria-hidden className="size-5" />
              اتصال
            </a>
          </div>

          <ul className="mt-auto grid gap-3 border-t border-navy-border pt-6 max-lg:mt-8 lg:pt-8">
            <li>
              <a href={CONTACT_PHONE.href} className="flex min-h-11 items-center gap-3 hover:text-brand">
                <Phone aria-hidden className="size-5 shrink-0 text-brand" />
                <span dir="ltr" className="font-heading font-semibold">{CONTACT_PHONE.value}</span>
              </a>
            </li>
            <li>
              <a href={CONTACT_EMAIL.href} className="flex min-h-11 items-center gap-3 hover:text-brand">
                <Mail aria-hidden className="size-5 shrink-0 text-brand" />
                <span dir="ltr" className="font-heading text-sm font-semibold break-words sm:text-base">{CONTACT_EMAIL.value.split("@")[0]}<wbr />@{CONTACT_EMAIL.value.split("@")[1]}</span>
              </a>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}

export { ContactSection };
