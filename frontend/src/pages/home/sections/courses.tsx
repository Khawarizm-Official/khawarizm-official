import { Section, SectionAction, CourseCard, StaggerGrid, StaggerItem } from "@/components/blocks";
import { SectionHeading } from "@/components/ui";
import { COURSES } from "@/constants/home";
import { ROUTES } from "@/router/routes";

/** Featured courses are displayed as full-width horizontal cards. */
function Courses() {
  return (
    <Section
      id="courses"
      tone="navy"
      containerClassName="pt-16 pb-16 md:pt-28 md:pb-24"
    >
      <SectionHeading
        tone="dark"
        align="center"
        eyebrow="الدورات"
        title="ابدأ رحلتك في البرمجة"
      />

      <StaggerGrid tag="ol" className="mt-10 gap-7 md:mt-14 md:grid-cols-1">
        {COURSES.map((course, i) => (
          <StaggerItem key={course.title}>
            <CourseCard
              index={i + 1}
              level={course.level}
              duration={course.duration}
              title={course.title}
              body={course.description}
              href={ROUTES.courses}
              youtubeUrl={course.youtubeUrl}
              communityUrl={course.communityUrl}
            />
          </StaggerItem>
        ))}
      </StaggerGrid>

      <SectionAction href={ROUTES.courses} variant="light" rowClassName="mt-10">
        كل الدورات
      </SectionAction>
    </Section>
  );
}

export { Courses };
