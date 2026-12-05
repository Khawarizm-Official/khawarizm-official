import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  CheckCircle2,
  Clock3,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { PageHero, Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { Field, FieldInput, FieldSelect, FieldTextarea, buttonVariants } from "@/components/ui";
import {
  CONTACT_CHANNELS,
  CONTACT_SERVICE_OPTIONS,
  SOCIAL_LINKS,
} from "@/constants/contact";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { cn } from "@/lib/utils";

const SOCIAL_ICONS: Record<(typeof SOCIAL_LINKS)[number]["label"], string> = {
  Instagram: "instagram",
  TikTok: "tiktok",
  Facebook: "facebook",
  LinkedIn: "linkedin",
  YouTube: "youtube",
  Linktree: "linktree",
};

const SOCIAL_DESCRIPTIONS: Record<(typeof SOCIAL_LINKS)[number]["label"], string> = {
  Instagram: "لقطات من أنشطتنا وأحدث أخبارنا",
  TikTok: "محتوى تقني سريع ومفيد",
  Facebook: "تابع أخبار الأكاديمية ومجتمعنا",
  LinkedIn: "تابع رحلتنا وأعمالنا المهنية",
  YouTube: "الدروس والكورسات التعليمية",
  Linktree: "كل روابط خوارزم في مكان واحد",
};

const CONTACT_ICONS = {
  الهاتف: Phone,
  "البريد الإلكتروني": Mail,
  واتساب: MessageCircle,
};

type FormStatus = "idle" | "sending" | "success" | "error";

function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(result?.error || "تعذر إرسال الرسالة الآن.");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <SEO
        title="تواصل معنا"
        description="تواصل مع خوارزم لبدء مشروعك أو الاستفسار عن الدورات والخدمات التقنية."
        canonical={ROUTES.contact}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "تواصل معنا" },
        ]}
      />

      <PageHero
        title="خلّينا نبدأ حاجة مميزة سوا"
        lead="عندك فكرة، مشروع، أو استفسار؟ احكيلنا عنه، وفريق خوارزم هيساعدك تاخد أول خطوة."
      />

      <Section tone="background" containerClassName="pt-0">
        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
          <FadeIn className="relative isolate overflow-hidden rounded-2xl bg-navy p-7 text-white shadow-[0_24px_70px_rgba(15,31,69,0.16)] sm:p-9 lg:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 -z-10 size-64 rounded-full bg-brand/20 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 -z-10 size-72 rounded-full border-[32px] border-white/5" />
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-brand text-navy">
              <Sparkles className="size-6" />
            </span>
            <p className="mt-8 text-sm font-semibold text-brand">تواصل مباشر مع خوارزم</p>
            <h2 className="mt-3 max-w-md font-heading text-3xl font-bold leading-[1.5] sm:text-4xl">
              كل بداية عظيمة بتبدأ بمحادثة.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-8 text-white/70 sm:text-base">
              سواء كنت بتدور على تدريب، أو محتاج تنفّذ فكرة رقمية، أو عندك سؤال — اختار الطريقة الأنسب ليك.
            </p>

            <div className="mt-9 space-y-3">
              {CONTACT_CHANNELS.map((channel) => {
                const Icon = CONTACT_ICONS[channel.label as keyof typeof CONTACT_ICONS];
                const isWhatsApp = channel.label === "واتساب";
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={isWhatsApp ? "_blank" : undefined}
                    rel={isWhatsApp ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.055] p-4 transition hover:border-brand/50 hover:bg-white/10"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-white/55">{channel.label}</span>
                      <span className="mt-1 block break-all text-sm font-semibold text-white sm:text-base">{channel.value}</span>
                    </span>
                    <ArrowUpLeft className="size-4 shrink-0 text-white/45 transition group-hover:-translate-x-1 group-hover:text-brand" />
                  </a>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-white/65">
              <Clock3 className="size-4 text-brand" />
              <span>هنحاول نرد عليك في أقرب وقت ممكن.</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="rounded-2xl border border-border bg-surface p-6 shadow-[0_18px_55px_rgba(15,31,69,0.07)] sm:p-9 lg:p-10">
            <div className="mb-8">
              <p className="text-sm font-bold text-brand-ink">نموذج التواصل</p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl">احكيلنا عن اللي في بالك</h2>
              <p className="mt-3 text-sm leading-7 text-muted">املأ البيانات دي، ورسالتك هتوصل لفريقنا مباشرة.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="الاسم بالكامل">
                  <FieldInput required name="name" autoComplete="name" minLength={2} maxLength={80} placeholder="اكتب اسمك" className="text-right" />
                </Field>
                <Field label="البريد الإلكتروني">
                  <FieldInput required type="email" name="email" autoComplete="email" maxLength={120} placeholder="name@example.com" className="text-left" dir="ltr" />
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="رقم الهاتف (اختياري)">
                  <FieldInput type="tel" name="phone" autoComplete="tel" maxLength={30} placeholder="+20 1X XXXX XXXX" className="text-left" dir="ltr" />
                </Field>
                <Field label="إيه نوع الخدمة اللي مهتم بيها؟">
                  <FieldSelect name="service" defaultValue="" required className="text-right">
                    <option value="" disabled>اختار الخدمة</option>
                    {CONTACT_SERVICE_OPTIONS.map((service) => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                    <option value="استفسار عام">استفسار عام</option>
                    <option value="شراكة أو تعاون">شراكة أو تعاون</option>
                  </FieldSelect>
                </Field>
              </div>

              <Field label="تحب نتواصل معاك عن طريق؟">
                <FieldSelect name="preferredContact" defaultValue="البريد الإلكتروني" className="text-right">
                  <option>البريد الإلكتروني</option>
                  <option>واتساب</option>
                  <option>مكالمة هاتفية</option>
                </FieldSelect>
              </Field>

              <Field label="تفاصيل رسالتك">
                <FieldTextarea required name="message" minLength={10} maxLength={3000} placeholder="اكتب تفاصيل فكرتك أو استفسارك هنا..." rows={6} className="text-right leading-8" />
              </Field>

              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">اترك هذا الحقل فارغًا</label>
                <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className={cn(buttonVariants({ variant: "primary", size: "lg" }), "flex w-full items-center justify-center gap-2 rounded-xl py-4 text-base disabled:cursor-not-allowed disabled:opacity-65")}
              >
                {status === "sending" ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-navy/30 border-t-navy" />
                    جاري إرسال رسالتك...
                  </>
                ) : (
                  <>
                    <Send className="size-4" />
                    إرسال الرسالة
                    <ArrowLeft className="size-4" />
                  </>
                )}
              </button>

              <div aria-live="polite" className="min-h-7">
                {status === "success" && (
                  <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                    <CheckCircle2 className="size-5 shrink-0" />
                    وصلت رسالتك بنجاح! شكرًا لثقتك في خوارزم.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm font-semibold text-red-700">
                    حصلت مشكلة أثناء الإرسال. جرّب مرة تانية أو تواصل معانا مباشرة من وسائل التواصل.
                  </p>
                )}
              </div>
            </form>
          </FadeIn>
        </div>
      </Section>

      <Section tone="background" containerClassName="pt-4">
        <div className="mb-8 text-center">
          <p className="text-sm font-bold text-brand-ink">خليك قريب مننا</p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl">تابع خوارزم على السوشيال ميديا</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted">تابع آخر أخبارنا، محتوى الأكاديمية، والمشاريع الجديدة من خلال منصاتنا المختلفة.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIAL_LINKS.map((social, index) => (
            <FadeIn key={social.label} delay={index * 0.04}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full min-h-28 items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand/70 hover:shadow-[0_16px_35px_rgba(15,31,69,0.09)]"
              >
                <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-navy text-brand transition group-hover:bg-brand group-hover:text-navy">
                  <img
                    src={`https://api.iconify.design/simple-icons/${SOCIAL_ICONS[social.label]}.svg?color=%23E5B65C`}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="size-6 transition group-hover:brightness-0"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-base font-bold text-foreground">{social.label}</span>
                  <span className="mt-1 block text-xs leading-6 text-muted">{SOCIAL_DESCRIPTIONS[social.label]}</span>
                </span>
                <ArrowUpLeft className="size-4 shrink-0 text-muted transition group-hover:-translate-x-1 group-hover:text-brand-ink" />
              </a>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section tone="inverse" containerClassName="py-12 md:py-16">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-right">
          <div>
            <p className="text-sm font-semibold text-brand">عندك فكرة مستنيّة التنفيذ؟</p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">خلّي الخطوة الجاية تبدأ مع خوارزم.</h2>
          </div>
          <a
            href="https://wa.me/201037211039"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-heading text-sm font-bold text-navy transition hover:bg-brand-hover"
          >
            <MessageCircle className="size-5" />
            كلمنا على واتساب
            <ArrowUpLeft className="size-4" />
          </a>
        </div>
      </Section>
    </>
  );
}

export { ContactPage };
export default ContactPage;
