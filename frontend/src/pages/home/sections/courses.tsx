import { ArrowUpLeft } from "lucide-react";
import { Art } from "@/components/art";
import { Section } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { buttonVariants, RouteLink, SectionHeading } from "@/components/ui";
import { COURSES } from "@/constants/home";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";

/** 04 — Courses: what we teach now, said briefly, with one action: watch the Go course. */
function Courses() {
  const [course] = COURSES;

  return (
    <Section id="courses" tone="background" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <SectionHeading size="md" index="04" eyebrow="الكورسات" title="بنعلّم البرمجة خطوة بخطوة" />
      <p className="mt-4 max-w-2xl text-lg leading-9 text-muted">كورسات على يوتيوب، ومعاها جروب متابعة بيسندك وإنت بتتعلّم.</p>

      <FadeIn y={16} className="mt-10 rounded-[24px] border-2 border-navy bg-surface p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="grid size-24 shrink-0 place-items-center rounded-2xl bg-sand">
              <Art name="learn" size={76} />
            </span>
            <div className="max-w-xl">
              <h3 className="font-heading text-2xl leading-snug font-bold text-foreground md:text-3xl">تعلّم Go (Golang)</h3>
              <p className="mt-3 text-base leading-8 text-muted">من تثبيت اللغة لحد الـ Generics والـ Pointers، درس ورا درس.</p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-stretch gap-2">
            <a href={course.youtubeUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "h-16 text-lg")}>
              <Art name="play" size={36} />
              شاهد على تعلّم Go
              <ArrowUpLeft aria-hidden className="size-5" />
            </a>
            <RouteLink href={ROUTES.courses} className="min-h-11 text-center font-heading text-sm leading-[2.75rem] font-semibold text-link underline underline-offset-4 hover:text-link-hover">
              تفاصيل الكورس وجروب المتابعة
            </RouteLink>
          </div>
        </div>
      </FadeIn>

      <p className="mt-6 text-base leading-8 text-muted">كورسات جديدة بتتجهّز.</p>
    </Section>
  );
}

export { Courses };
