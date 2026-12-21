import { CourseRows, Section } from "@/components/blocks";
import { buttonVariants, SectionHeading } from "@/components/ui";
import { WHATSAPP_LINKS } from "@/constants/contact";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";
import { RouteLink } from "@/components/ui";

/** 03 — Courses: every course, in full. The count comes live from YouTube. */
function Courses() {
  const channel = WHATSAPP_LINKS[0];

  return (
    <Section id="courses" tone="background" className="scroll-mt-24" containerClassName="py-20 md:py-28">
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <SectionHeading
          className="md:col-span-7"
          index="03"
          eyebrow="الكورسات"
          title="بنعلّم البرمجة بالعربي، خطوة بخطوة"
        />
        <p className="text-lg leading-9 text-muted md:col-span-5">
          كورسات مجانية على يوتيوب، ومعاها مجتمع بيسندك وإنت بتتعلّم.
        </p>
      </div>

      <div className="mt-12 md:mt-16">
        <CourseRows />
      </div>

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-lg leading-8 text-foreground">كورسات جديدة بتتجهّز، وبنعلن عنها أول بأول في قناة خوارزم.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={channel.href} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "secondary" }), "w-full sm:w-auto")}>
            تابع القناة على واتساب
          </a>
          <RouteLink href={ROUTES.courses} className={cn(buttonVariants({ variant: "ghost" }), "w-full sm:w-auto")}>
            صفحة الكورسات
          </RouteLink>
        </div>
      </div>
    </Section>
  );
}

export { Courses };
