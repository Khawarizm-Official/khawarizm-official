import { CourseCard, Section, StaggerGrid, StaggerItem } from "@/components/blocks";
import { SectionHeading } from "@/components/ui";
import { COURSES } from "@/constants/home";

function Courses() {
  return (
    <Section
      id="courses"
      tone="navy"
      className="scroll-mt-24"
      containerClassName="pt-16 pb-16 md:pt-28 md:pb-24"
    >
      <SectionHeading
        tone="dark"
        align="center"
        eyebrow="الدورات"
        title="ابدأ رحلتك في البرمجة"
      />

      <StaggerGrid
        tag="ol"
        className="mt-10 grid-cols-1 gap-7 md:mt-14"
      >
        {COURSES.map((course, i) => (
          <StaggerItem key={course.title} className="w-full min-w-0">
            <CourseCard
              className="w-full"
              index={i + 1}
              level={course.level}
              duration={course.duration}
              title={course.title}
              body={course.description}
              href={course.youtubeUrl ?? "/"}
              youtubeUrl={course.youtubeUrl}
              communityUrl={course.communityUrl}
            />
          </StaggerItem>
        ))}
      </StaggerGrid>
    </Section>
  );
}

export { Courses };
