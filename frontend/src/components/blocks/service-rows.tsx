import { Art, Hint } from "@/components/art";
import { FadeIn } from "@/components/motion";
import { SERVICE_ART, SERVICE_POINT_ART } from "@/constants/art-map";
import { SERVICES_DETAIL } from "@/constants/services";
import { BuildStage } from "@/components/build";
import { CHAT, ERP, FLOW, SITE } from "@/components/build/scenes";
import type { Scene } from "@/components/build";

const SERVICE_SCENES: Record<string, { scenes: Scene[]; label: string }> = {
  web: { scenes: [SITE], label: "رسم متحرّك: موقع بيتبني من الهيدر للفوتر، تصميم وكود وإطلاق" },
  apps: { scenes: [ERP], label: "رسم متحرّك: تطبيق إدارة بيتبني بقائمة أقسام وبطاقات ورسوم بيانية وسجل فواتير" },
  "ai-integrations": { scenes: [CHAT], label: "رسم متحرّك: مساعد محادثة بيتبني جوه منتج ويلخّص مستندات" },
  "ai-automations": { scenes: [FLOW], label: "رسم متحرّك: مسارات أتمتة بتربط الأدوات ببعضها وتسجّل التشغيل" },
};

/** The services as numbered rows (title left, promise + scope right). Shared by Home and /services; each row is an anchor (`#web`, `#apps` …). */
function ServiceRows({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ol className="border-t border-border-strong">
      {SERVICES_DETAIL.map((service) => (
        <li key={service.id} id={service.id} className="grid scroll-mt-24 gap-8 border-b border-border-strong py-10 md:grid-cols-12 md:gap-12 md:py-14">
          <div className="md:col-span-5">
            <Hint text={SERVICE_ART[service.id].hint} focusable>
              <Art name={SERVICE_ART[service.id].art} size={72} label={service.title} />
            </Hint>
            <Heading className="mt-3 font-heading text-3xl font-bold text-foreground" dir="auto">
              {service.title}
            </Heading>
            <FadeIn y={16}>
              <p className="mt-5 font-heading text-xl leading-9 font-semibold text-foreground md:text-2xl">{service.heading}</p>
              <p className="mt-4 text-base leading-8 text-muted md:text-lg md:leading-9">{service.body}</p>
              <ul className="mt-6 grid gap-2 text-base leading-8 text-foreground">
                {service.points.map((point, i) => (
                  <li key={point} className="flex items-center gap-3">
                    <Art name={SERVICE_POINT_ART[service.id][i]} size={34} className="shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
          <FadeIn className="min-w-0 md:col-span-7" y={20}>
            <BuildStage scenes={SERVICE_SCENES[service.id].scenes} label={SERVICE_SCENES[service.id].label} aspect="classic" />
          </FadeIn>
        </li>
      ))}
    </ol>
  );
}

export { ServiceRows };
