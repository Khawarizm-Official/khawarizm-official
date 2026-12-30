import { useRef, type ReactNode } from "react";
import { Check, FileText, MousePointer2 } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

/* The animated "workbench boards": one story per service, each on its own shade.
   Motion is CSS only (see index.css, `.board`), stops off screen and for reduced motion. */

function Board({ shade, dark, label, children }: { shade: string; dark?: boolean; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      data-run={inView}
      className={cn("board relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border-2 border-navy", shade, dark ? "board-dark text-navy-foreground" : "text-navy")}
    >
      <div aria-hidden className="absolute inset-0">{children}</div>
    </div>
  );
}

function Cursor({ who, className }: { who: string; className?: string }) {
  return (
    <span className={cn("absolute z-20 flex items-start gap-0.5", className)}>
      <MousePointer2 className="size-[5cqw] fill-brand stroke-navy" />
      <span className="mt-[3.4cqw] rounded-pill border-2 border-navy bg-surface px-[1.8cqw] py-[0.2cqw] font-heading text-[2.7cqw] font-extrabold text-navy">{who}</span>
    </span>
  );
}

const card = "rounded-[2.4cqw] border-2 border-navy bg-surface text-navy";

/** Websites: one layout resized live from computer to tablet to phone. */
function WebBoard({ label }: { label: string }) {
  return (
    <Board shade="bg-blue-soft" label={label}>
      <div className="absolute inset-x-[6%] top-[7%] bottom-[13%] flex justify-center">
        <div className={cn(card, "web-frame @container/site relative flex h-full flex-col overflow-visible")}>
          <div className="flex shrink-0 items-center gap-[1.2cqw] border-b-2 border-navy px-[2.5cqw] py-[1.4cqw]" dir="ltr">
            <span className="size-[1.8cqw] rounded-full bg-danger" />
            <span className="size-[1.8cqw] rounded-full bg-brand" />
            <span className="size-[1.8cqw] rounded-full bg-success" />
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-[2.4cqw] overflow-hidden p-[3cqw]">
            <div className="grid shrink-0 grid-cols-1 gap-[2.4cqw] @min-[52cqw]/site:grid-cols-2">
              <div className="flex flex-col justify-center gap-[1.6cqw]">
                <p className="font-heading text-[4cqw] leading-tight font-black">مشروعك هنا</p>
                <span className="h-[1.6cqw] w-4/5 rounded-full bg-navy-300" />
                <span className="w-fit self-start rounded-[1.4cqw] border-2 border-navy bg-brand px-[2.6cqw] py-[0.6cqw] font-heading text-[2.6cqw] font-bold">احجز</span>
              </div>
              <div className="h-[18cqw] rounded-[2cqw] border-2 border-navy bg-gold-100" />
            </div>
            <div className="grid grid-cols-1 gap-[2cqw] @min-[34cqw]/site:grid-cols-2 @min-[52cqw]/site:grid-cols-3">
              {["bg-blue-soft", "bg-sand", "bg-success-bg"].map((c) => (
                <div key={c} className={cn("h-[13cqw] rounded-[1.6cqw] border-2 border-navy", c)} />
              ))}
            </div>
            <div className="mt-auto flex shrink-0 items-center justify-between rounded-[1.6cqw] bg-navy px-[2.4cqw] py-[1.8cqw]">
              <span className="h-[1.6cqw] w-2/5 rounded-full bg-navy-300" />
              <span className="size-[3cqw] rounded-full bg-brand" />
            </div>
          </div>
          <span className="absolute top-1/2 -left-[2.4cqw] h-[11cqw] w-[2.4cqw] -translate-y-1/2 rounded-full border-2 border-navy bg-brand" />
          <Cursor who="تصميم" className="top-[55%] -left-[2.4cqw]" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-[2.5%] flex justify-center">
        <div className="relative h-[7cqw] w-[28cqw]">
          {["كمبيوتر", "تابلت", "موبايل"].map((name, i) => (
            <span key={name} className={cn("web-size absolute inset-0 grid place-items-center rounded-pill bg-navy font-heading text-[3cqw] font-bold text-navy-foreground", `web-size-${i}`)}>{name}</span>
          ))}
        </div>
      </div>
    </Board>
  );
}

/** Systems: an order arrives in a dashboard, someone approves it, the numbers move. */
function SystemBoard({ label }: { label: string }) {
  return (
    <Board shade="bg-gold-100" label={label}>
      <div className={cn(card, "absolute inset-[6%] flex overflow-hidden")}>
        <div className="flex w-[22%] flex-col gap-[2cqw] bg-navy p-[2.4cqw] text-navy-foreground">
          {["الطلبات", "المخزون", "العملاء", "التقارير"].map((item, i) => (
            <span key={item} className={cn("rounded-[1.4cqw] px-[1.6cqw] py-[1cqw] font-heading text-[2.6cqw] font-bold", i === 0 ? "bg-brand text-navy" : "text-navy-muted")}>{item}</span>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[2.4cqw] p-[3cqw]">
          <div className="flex h-[24cqw] shrink-0 items-end justify-between gap-[1.6cqw] rounded-[1.8cqw] border-2 border-navy p-[2cqw]" dir="ltr">
            {[45, 62, 38, 70, 55, 92].map((h, i) => (
              <span key={i} className={cn("sys-bar w-full rounded-t-[1cqw] border-2 border-navy", i === 5 ? "bg-brand" : "bg-blue-soft")} style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }} />
            ))}
          </div>
          {["طلب من العميل أحمد", "طلب من العميلة سارة"].map((row) => (
            <div key={row} className="flex items-center justify-between rounded-[1.6cqw] border-2 border-navy px-[2cqw] py-[1.4cqw] font-heading text-[2.8cqw] font-bold">
              <span>{row}</span>
              <span className="rounded-pill bg-success-bg px-[2cqw] py-[0.3cqw] text-success">تم</span>
            </div>
          ))}
          <div className="sys-new flex items-center justify-between rounded-[1.6cqw] border-2 border-navy bg-blue-soft px-[2cqw] py-[1.4cqw] font-heading text-[2.8cqw] font-bold">
            <span>طلب جديد</span>
            <span className="relative grid">
              <span className="sys-before col-start-1 row-start-1 rounded-[1.2cqw] border-2 border-navy bg-brand px-[2.4cqw] py-[0.3cqw]">اعتماد</span>
              <span className="sys-after col-start-1 row-start-1 rounded-pill bg-success-bg px-[2cqw] py-[0.3cqw] text-center text-success">تم</span>
            </span>
          </div>
        </div>
      </div>
      <Cursor who="المدير" className="sys-cursor" />
    </Board>
  );
}

/** AI integration: a customer asks inside the client's product, the answer comes from the client's own document. */
function AiBoard({ label }: { label: string }) {
  return (
    <Board shade="bg-navy" dark label={label}>
      <div className="absolute inset-y-[9%] right-[6%] flex w-[30%] flex-col gap-[2.4cqw]">
        <p className="font-heading text-[2.8cqw] font-bold text-brand">ملفات نشاطك</p>
        {["سياسة الاستبدال", "قائمة المنتجات", "مواعيد الشغل"].map((name, i) => (
          <span key={name} className={cn(card, "flex items-center gap-[1.4cqw] px-[1.8cqw] py-[2cqw] font-heading text-[2.6cqw] font-bold", i === 0 && "ai-doc")}>
            <FileText className="size-[4cqw] shrink-0" />
            {name}
          </span>
        ))}
      </div>
      <div className="absolute inset-y-[7%] left-[6%] flex w-[52%] flex-col justify-end gap-[2.4cqw] rounded-[3cqw] border-2 border-navy-border bg-navy-surface p-[3cqw]">
        <p className="ai-ask self-start rounded-[2.6cqw] bg-surface px-[2.6cqw] py-[1.6cqw] font-heading text-[2.9cqw] font-bold text-navy">ينفع أستبدل المنتج؟</p>
        <div className="ai-typing flex gap-[1cqw] self-end rounded-pill bg-navy px-[2.4cqw] py-[1.8cqw]">
          {[0, 1, 2].map((i) => <span key={i} className="size-[1.5cqw] rounded-full bg-brand" />)}
        </div>
        <div className="ai-answer self-end rounded-[2.6cqw] bg-brand px-[2.6cqw] py-[1.8cqw] text-navy">
          <p className="font-heading text-[2.9cqw] leading-relaxed font-bold">أيوه، طالما المنتج بحالته ومعاك الفاتورة.</p>
          <span className="mt-[1.2cqw] inline-flex items-center gap-[1cqw] rounded-pill border-2 border-navy bg-surface px-[1.8cqw] font-heading text-[2.4cqw] font-bold">
            <FileText className="size-[2.8cqw]" /> من: سياسة الاستبدال
          </span>
        </div>
        <span className="rounded-pill border-2 border-navy-border px-[2.6cqw] py-[1.2cqw] text-[2.6cqw] text-navy-muted">اكتب سؤالك…</span>
      </div>
    </Board>
  );
}

const FLOW_STEPS = ["فورم جديد من الموقع", "رسالة تأكيد للعميل", "تسجيل في الشيت", "تنبيه للفريق"];

/** Automation: one form entry runs the whole chain on its own. */
function AutomationBoard({ label }: { label: string }) {
  return (
    <Board shade="bg-success-bg" label={label}>
      <div className="absolute top-[6%] right-[10%] bottom-[13%] left-[10%]">
        <span className="absolute inset-y-[9%] right-[5.5cqw] w-[1cqw] rounded-full bg-navy/25" />
        <span className="flow-dot absolute right-[4cqw] size-[4cqw] rounded-full border-2 border-navy bg-brand" />
        <div className="flex h-full flex-col justify-between">
          {FLOW_STEPS.map((step, i) => (
            <div key={step} className="flex items-center gap-[3cqw]">
              <span className="relative z-10 grid size-[12cqw] shrink-0 place-items-center rounded-[3cqw] border-2 border-navy bg-surface">
                <Check className={cn("flow-check size-[7cqw] stroke-[3.5] text-success", `flow-check-${i}`)} />
              </span>
              <span className={cn(card, "flex-1 px-[3cqw] py-[2.6cqw] font-heading text-[3.4cqw] font-bold")}>{step}</span>
            </div>
          ))}
        </div>
      </div>
      <span className="absolute bottom-[3%] left-[4%] rounded-pill bg-navy px-[3cqw] py-[0.8cqw] font-heading text-[2.6cqw] font-bold text-navy-foreground">من غير ما حد يلمس حاجة</span>
    </Board>
  );
}

const BOARDS: Record<string, { Board: (props: { label: string }) => ReactNode; label: string }> = {
  web: { Board: WebBoard, label: "رسم متحرّك: نفس الموقع بيترتّب لوحده على الكمبيوتر والتابلت والموبايل" },
  apps: { Board: SystemBoard, label: "رسم متحرّك: طلب جديد بيوصل للوحة التحكم، المدير بيعتمده والأرقام بتتحدّث" },
  "ai-integrations": { Board: AiBoard, label: "رسم متحرّك: عميل بيسأل، والمساعد بيرد من ملفات النشاط نفسه ويذكر المصدر" },
  "ai-automations": { Board: AutomationBoard, label: "رسم متحرّك: فورم جديد بيشغّل رسالة تأكيد وتسجيل وتنبيه من غير تدخّل" },
};

function ServiceBoard({ id }: { id: string }) {
  const { Board: View, label } = BOARDS[id];
  return (
    <div className="@container">
      <View label={label} />
    </div>
  );
}

export { ServiceBoard };
