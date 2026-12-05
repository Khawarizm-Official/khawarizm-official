import { Section, StaggerGrid, StaggerItem, MemberCard } from "@/components/blocks";
import { SectionHeading } from "@/components/ui";
import { TEAM } from "@/constants/about";

export function AboutTeam() {
  return (
    <Section tone="navy" containerClassName="py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          tone="dark"
          eyebrow="فريقنا"
          title="الأشخاص وراء خوارزم"
        />
        <StaggerGrid className="mt-14 gap-6 md:grid-cols-3">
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
