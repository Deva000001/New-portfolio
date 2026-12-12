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
            subtitle="USING / EXPLORING"
          />
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-3" aria-label="Skill legend">
          <span className="mono-label inline-flex items-center gap-2 text-xs text-[var(--muted)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            Used in a project
          </span>
          <span className="mono-label inline-flex items-center gap-2 text-xs text-[var(--muted)]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full border border-[var(--muted)]"
            />
            Exploring
          </span>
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
