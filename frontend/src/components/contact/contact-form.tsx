import { useCallback, useEffect, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "react-router";
import { Rocket, XCircle } from "lucide-react";
import { Field, FieldInput, FieldSelect, FieldTextarea, buttonVariants } from "@/components/ui";
import { SERVICE_LOOK } from "@/components/services/catalog";
import { CONTACT_SERVICE_OPTIONS } from "@/constants/contact";
import { cn } from "@/lib/utils";

const MOTION_EASE: [number, number, number, number] = [0.2, 0, 0, 1];
const REVEAL = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.25, ease: MOTION_EASE },
} as const;

type FormStatus = "idle" | "sending" | "success" | "error";
type FieldName = "name" | "email" | "phone" | "service" | "preferredContact" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

function validateField(name: string, value: string): string | undefined {
  const clean = value.trim();

  switch (name as FieldName) {
    case "name":
      if (clean.length < 2) return "اكتب اسمك بشكل صحيح (حرفين على الأقل).";
      break;
    case "email":
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return "اكتب بريدًا إلكترونيًا صحيحًا.";
      break;
    case "phone":
      if (clean && !/^[+()\d\s-]{7,30}$/.test(clean)) return "راجع رقم الهاتف أو اتركه فارغًا.";
      break;
    case "service":
      if (!clean) return "اختار نوع الخدمة اللي مهتم بيها.";
      break;
    case "message":
      if (clean.length < 10) return "اكتب تفاصيل أكتر (10 أحرف على الأقل).";
      break;
  }

  return undefined;
}

function getFormErrors(form: HTMLFormElement): FieldErrors {
  const data = new FormData(form);
  const errors: FieldErrors = {};

  for (const [name, value] of data.entries()) {
    if (typeof value !== "string") continue;
    const error = validateField(name, value);
    if (error) errors[name as FieldName] = error;
  }
  // an unchecked radio group sends nothing, so it has to be asked for by name
  if (!data.get("service")) errors.service = validateField("service", "");

  return errors;
}

/** The project form: validation, POST /api/contact, and the sending / sent / failed states. */
function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [validatedFields, setValidatedFields] = useState<Partial<Record<FieldName, boolean>>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const wanted = SERVICE_LOOK[useSearchParams()[0].get("service") ?? ""]?.option ?? "";

  function handleFieldBlur(event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = event.currentTarget;
    const error = validateField(name, value);
    if (name === "email" || name === "phone") {
      setValidatedFields((current) => ({ ...current, [name]: Boolean(value.trim()) && !error }));
    }
    setFieldErrors((current) => {
      const next = { ...current };
      if (error) next[name as FieldName] = error;
      else delete next[name as FieldName];
      return next;
    });
  }

  const closeSuccess = useCallback(() => {
    formRef.current?.reset();
    setFieldErrors({});
    setValidatedFields({});
    setStatus("idle");
    window.setTimeout(() => {
      formRef.current?.querySelector<HTMLElement>("input:not([type='hidden']), select, textarea")?.focus();
    }, 0);
  }, []);

  useEffect(() => {
    if (status !== "success") return;
    const timer = window.setTimeout(closeSuccess, 8000);
    return () => window.clearTimeout(timer);
  }, [status, closeSuccess]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "success") return;

    const form = event.currentTarget;
    const errors = getFormErrors(form);
    setFieldErrors(errors);

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      const firstField = form.elements.namedItem(firstError);
      if (firstField instanceof HTMLElement) firstField.focus();
      else if (firstField instanceof RadioNodeList) (firstField[0] as HTMLElement).focus();
      return;
    }

    setStatus("sending");
    const startedAt = performance.now();
    let sent = false;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      if (!response.ok) throw new Error("Contact request failed");
      sent = true;
    } catch {
      // Network or server failure: `sent` stays false and the error state shows below.
    }

    const remaining = 600 - (performance.now() - startedAt);
    if (remaining > 0) {
      await new Promise((resolve) => window.setTimeout(resolve, remaining));
    }

    setStatus(sent ? "success" : "error");
  }

  return (
      <motion.div
        {...REVEAL}
        transition={{ duration: 0.25, delay: 0.06, ease: MOTION_EASE }}
        className="relative rounded-[24px] bg-surface p-5 text-foreground sm:p-7 lg:p-8"
      >
        <div className="mb-6">
          <h2 id="contact-form-title" className="font-heading text-2xl font-bold text-foreground md:text-3xl">احكي لنا عن مشروعك</h2>
          <p className="mt-2 text-base leading-7 text-muted">رسالتك بتوصل لفريقنا مباشرة.</p>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
          <fieldset disabled={status === "sending"} className="space-y-4 disabled:opacity-75">
            <fieldset aria-describedby={fieldErrors.service ? "contact-service-error" : undefined}>
              <legend className="mb-2 font-heading text-sm font-bold">عايز تعمل إيه؟</legend>
              <div className="flex flex-wrap gap-2">
                {CONTACT_SERVICE_OPTIONS.map((option) => (
                  <label key={`${option}-${wanted === option}`} className="cursor-pointer">
                    <input
                      type="radio" name="service" value={option} defaultChecked={wanted === option}
                      onChange={() => setFieldErrors((current) => ({ ...current, service: undefined }))}
                      className="peer sr-only"
                    />
                    <span className="flex min-h-11 items-center rounded-pill border-2 border-navy px-4 text-sm font-semibold transition-colors peer-checked:bg-navy peer-checked:text-navy-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus hover:bg-gold-100 peer-checked:hover:bg-navy">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
              {fieldErrors.service && <span id="contact-service-error" role="alert" className="mt-1.5 block text-xs font-semibold text-danger">{fieldErrors.service}</span>}
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="الاسم بالكامل">
                <FieldInput
                  required name="name" autoComplete="name" minLength={2} maxLength={80}
                  placeholder="اكتب اسمك" className={cn("text-right hover:border-border-strong", fieldErrors.name && "border-danger focus:border-danger focus:ring-danger/15")}
                  aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                  onBlur={handleFieldBlur}
                />
                {fieldErrors.name && <motion.span id="contact-name-error" initial={{ x: 0 }} animate={{ x: [0, -4, 4, -4, 0] }} transition={{ duration: 0.24 }} className="mt-1.5 block text-xs font-semibold text-danger">{fieldErrors.name}</motion.span>}
              </Field>
              <Field label="البريد الإلكتروني">
                <FieldInput
                  required type="email" name="email" autoComplete="email" maxLength={120}
                  placeholder="name@example.com" className={cn("text-left hover:border-border-strong", fieldErrors.email ? "border-danger focus:border-danger focus:ring-danger/15" : validatedFields.email ? "border-success focus:border-success focus:ring-success/15" : "")}
                  dir="ltr" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                  onBlur={handleFieldBlur}
                />
                {fieldErrors.email ? <motion.span id="contact-email-error" initial={{ x: 0 }} animate={{ x: [0, -4, 4, -4, 0] }} transition={{ duration: 0.24 }} className="mt-1.5 block text-xs font-semibold text-danger">{fieldErrors.email}</motion.span> : validatedFields.email && <span className="mt-1.5 block text-xs font-semibold text-success">تم التحقق</span>}
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="رقم الهاتف (اختياري)">
                <FieldInput
                  type="tel" name="phone" autoComplete="tel" maxLength={30} placeholder="+20 1X XXXX XXXX"
                  className={cn("text-left hover:border-border-strong", fieldErrors.phone ? "border-danger focus:border-danger focus:ring-danger/15" : validatedFields.phone ? "border-success focus:border-success focus:ring-success/15" : "")}
                  dir="ltr" aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
                  onBlur={handleFieldBlur}
                />
                {fieldErrors.phone ? <motion.span id="contact-phone-error" initial={{ x: 0 }} animate={{ x: [0, -4, 4, -4, 0] }} transition={{ duration: 0.24 }} className="mt-1.5 block text-xs font-semibold text-danger">{fieldErrors.phone}</motion.span> : validatedFields.phone && <span className="mt-1.5 block text-xs font-semibold text-success">تم التحقق</span>}
              </Field>
            <Field label="تحب نتواصل معاك عن طريق؟">
              <FieldSelect name="preferredContact" defaultValue="البريد الإلكتروني" className="text-right hover:border-border-strong focus:ring-2 focus:ring-focus/20" onBlur={handleFieldBlur}>
                <option>البريد الإلكتروني</option>
                <option>واتساب</option>
                <option>مكالمة هاتفية</option>
              </FieldSelect>
            </Field>

            </div>



            <Field label="تفاصيل المشروع">
              <FieldTextarea
                required name="message" minLength={10} maxLength={3000}
                placeholder="إيه الفكرة؟ ولمين؟ وفي أي مرحلة إنت دلوقتي؟" rows={4}
                className={cn("text-right leading-7 hover:border-border-strong", fieldErrors.message && "border-danger focus:border-danger focus:ring-danger/15")}
                aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                onBlur={handleFieldBlur}
              />
              {fieldErrors.message && <motion.span id="contact-message-error" initial={{ x: 0 }} animate={{ x: [0, -4, 4, -4, 0] }} transition={{ duration: 0.24 }} className="mt-1.5 block text-xs font-semibold text-danger">{fieldErrors.message}</motion.span>}
            </Field>

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">اترك هذا الحقل فارغًا</label>
              <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <motion.button
              type="submit"
              disabled={status === "sending"}
              aria-busy={status === "sending"}
              whileHover={status === "sending" ? undefined : { y: -2, boxShadow: "0 8px 18px rgba(15,31,69,0.12)" }}
              whileTap={status === "sending" ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.15, ease: MOTION_EASE }}
              className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full disabled:cursor-not-allowed disabled:opacity-45")}
            >
              {status === "sending" ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-brand-foreground/30 border-t-brand-foreground [animation-duration:800ms]" />
                  جارٍ الإرسال...
                </>
              ) : (
                "ابعت وأطلق مشروعك"
              )}
            </motion.button>
          </fieldset>
        </form>

        <AnimatePresence>
          {status !== "idle" && (
            <motion.div
              key={status}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-surface/90 p-5 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2, ease: MOTION_EASE }}
                className="w-full max-w-sm text-center"
              >
                {status === "sending" && (
                  <div role="status" aria-live="polite" className="flex flex-col items-center">
                    <span className="flex size-16 items-center justify-center rounded-full bg-brand/15 text-brand-ink">
                      <span className="size-8 animate-spin rounded-full border-[3px] border-brand/25 border-t-brand-ink [animation-duration:800ms]" />
                    </span>
                    <h3 className="mt-5 font-heading text-xl font-bold text-foreground">بنرسل رسالتك دلوقتي</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">ثواني بسيطة، وخليك معانا.</p>
                  </div>
                )}

                {status === "success" && (
                  <div role="status" aria-live="polite" className="flex flex-col items-center">
                    <motion.span
                      initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", damping: 9, stiffness: 140 }}
                      className="flex size-16 items-center justify-center rounded-full border-2 border-navy bg-brand"
                    >
                      <Rocket aria-hidden className="size-8 -rotate-45 fill-surface" />
                    </motion.span>
                    <h3 className="mt-5 font-heading text-xl font-bold text-foreground">وصلتنا رسالتك بنجاح!</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">شكرًا لتواصلك مع خوارزم. هنراجع رسالتك ونتواصل معاك قريب.</p>
                    <button type="button" onClick={closeSuccess} className="mt-5 min-h-11 rounded-control bg-brand px-6 font-heading text-sm font-semibold text-navy transition hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                      تم
                    </button>
                  </div>
                )}

                {status === "error" && (
                  <div role="alert" className="flex flex-col items-center">
                    <span className="flex size-16 items-center justify-center rounded-full bg-danger-bg text-danger">
                      <XCircle className="size-9" />
                    </span>
                    <h3 className="mt-5 font-heading text-xl font-bold text-foreground">تعذّر إرسال الرسالة</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">اتأكد من اتصال الإنترنت وحاول تاني. بياناتك لسه موجودة في النموذج.</p>
                    <button type="button" onClick={() => formRef.current?.requestSubmit()} className="mt-5 min-h-11 rounded-control bg-brand px-6 font-heading text-sm font-semibold text-navy transition hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                      إعادة المحاولة
                    </button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
  );
}

export { ContactForm };
