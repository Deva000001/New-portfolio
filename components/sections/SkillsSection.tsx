import { SectionHeader } from '@/components/SectionHeader';
import { SkillGroupRow } from '@/components/sections/SkillGroupCard';
import { skillGroups } from '@/content/skills';

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20 md:py-28">
      <div className="route-container">
        <div id="skills-heading">
          <SectionHeader
            waypoint="04"
            sector="CAPABILITIES"
            title="Tools & technical index."
            accentWord="index."
            subtitle="BUILDING WITH / EXPLORING"
          />
        </div>

        <div className="border-t border-[var(--hairline)]">
          {skillGroups.map((group, idx) => (
            <SkillGroupRow key={group.id} group={group} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
