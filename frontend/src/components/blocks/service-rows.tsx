import { ArrowDown } from "lucide-react";
import { Art } from "@/components/art";
import { FadeIn } from "@/components/motion";
import { RouteLink } from "@/components/ui";
import { SERVICE_ART, SERVICE_POINT_ART } from "@/constants/art-map";
import { SERVICE_TONES } from "@/constants/service-tones";
import { SERVICES_DETAIL } from "@/constants/services";
import { cn } from "@/lib/utils";
import { contactHref } from "@/router/routes";
import { useLocation } from "react-router";
import { DeviceRow } from "./device-row";
import { BuildStage } from "@/components/build";
import { CHAT, ERP, FLOW, SITE } from "@/components/build/scenes";
import type { Scene } from "@/components/build";

const SERVICE_SCENES: Record<string, { scenes: Scene[]; label: string }> = {
  web: { scenes: [SITE], label: "رسم متحرّك: موقع بيتبني من الهيدر للفوتر، تصميم وكود وإطلاق" },
  apps: { scenes: [ERP], label: "رسم متحرّك: نظام إدارة بيتبني بقائمة أقسام وبطاقات ورسوم بيانية وسجل فواتير" },
  "ai-integrations": { scenes: [CHAT], label: "رسم متحرّك: مساعد محادثة بيتبني جوه منتج ويلخّص مستندات" },
  "ai-automations": { scenes: [FLOW], label: "رسم متحرّك: مسارات أتمتة بتربط الأدوات ببعضها وتسجّل التشغيل" },
};

/**
 * The four services, one panel each. The rule is the same in all four: words on the right,
 * the live build on the left, then that service's own stages. Each panel has its own colour.
 * Shared by Home and /services; each panel is an anchor (`#web`, `#apps` …).
 */
function ServiceRows({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  const contact = contactHref(useLocation().pathname);

  return (
    <ol className="grid gap-6 md:gap-8">
      {SERVICES_DETAIL.map((service) => {
        const tone = SERVICE_TONES[service.id];
        return (
          <li key={service.id} id={service.id} className={cn("scroll-mt-24 rounded-[24px] border p-5 sm:p-7 lg:p-10", tone.card)}>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <FadeIn className="min-w-0 lg:col-span-5" y={16}>
                <span className="grid size-[84px] place-items-center rounded-2xl bg-sand">
                  <Art name={SERVICE_ART[service.id].art} size={64} />
                </span>
                <Heading className="mt-4 font-heading text-3xl leading-snug font-bold">{service.title}</Heading>
                <p dir="ltr" className={cn("w-fit text-base", tone.soft)}>{service.en}</p>
                <p className="mt-5 font-heading text-xl leading-9 font-semibold md:text-2xl">{service.heading}</p>
                <p className={cn("mt-3 text-base leading-8", tone.soft)}>{service.body}</p>
                <ul className="mt-6 grid gap-2">
                  {service.points.map((point, i) => (
                    <li key={point} className={cn("flex items-center gap-3 rounded-thumbnail p-2 pe-3 font-heading text-[15px] leading-6 font-semibold", tone.chip)}>
                      <span className="grid size-11 shrink-0 place-items-center rounded-control bg-sand">
                        <Art name={SERVICE_POINT_ART[service.id][i]} size={34} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </FadeIn>

              <FadeIn className="flex min-w-0 flex-col gap-4 lg:col-span-7" y={20}>
                <BuildStage legend={false} scenes={SERVICE_SCENES[service.id].scenes} label={SERVICE_SCENES[service.id].label} aspect="classic" />
                {service.id === "web" && <DeviceRow />}
                <ol aria-label={`مراحل ${service.title}`} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {service.flow.map((step, i) => (
                    <li key={step} className={cn("flex items-center gap-2 rounded-thumbnail p-2.5 sm:block sm:p-3", tone.chip)}>
                      <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-pill bg-brand font-mono text-sm font-bold text-brand-foreground ring-1 ring-navy/30">{i + 1}</span>
                      <span className="block font-heading text-sm leading-6 font-bold sm:mt-2">{step}</span>
                    </li>
                  ))}
                </ol>
              </FadeIn>
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-current/20 pt-5 md:flex-row md:items-center md:justify-between">
              <p className="max-w-3xl text-base leading-8">
                <strong className="font-heading font-bold">السعر بيتحدد حسب: </strong>
                <span className={tone.soft}>{service.priceBy}</span>
              </p>
              <RouteLink href={contact} className="inline-flex min-h-11 shrink-0 items-center gap-2 font-heading font-bold underline underline-offset-4">
                اطلب عرض سعر
                <ArrowDown aria-hidden className="size-4" />
              </RouteLink>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export { ServiceRows };
