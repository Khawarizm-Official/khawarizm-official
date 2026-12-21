import { Section, StaggerGrid, StaggerItem, MemberCard } from "@/components/blocks";
import { SectionHeading } from "@/components/ui";
import { TEAM } from "@/constants/about";

export function AboutTeam() {
  return (
    <Section tone="navy" containerClassName="py-16 md:py-24">
      <div>
        <SectionHeading
          tone="dark"
          index="04"
          eyebrow="فريقنا"
          title="الناس اللي بتبني"
        />
        <StaggerGrid className="mt-10 gap-6 md:grid-cols-3">
          {TEAM.map((member) => (
            <StaggerItem key={member.name}>
              <MemberCard
                image={member.image}
                name={member.name}
                role={member.role}
                links={member.links}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </Section>
  );
}
