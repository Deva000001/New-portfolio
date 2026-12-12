import { SectionHeader } from '@/components/SectionHeader';
import { TimelineNode } from '@/components/sections/TimelineNode';
import { journeyEntries } from '@/content/journey';

interface JourneySectionProps {
  isDev: boolean;
}

export function JourneySection({ isDev }: JourneySectionProps) {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="py-20 md:py-28">
      <div className="route-container">
        <div id="journey-heading">
          <SectionHeader
            waypoint="06"
            sector="THE ROUTE"
            title="Milestones along the way."
            accentWord="way."
            subtitle="2022 — PRESENT"
          />
        </div>

        <div className="relative ml-2 border-l border-[var(--hairline)] sm:ml-4">
          <ol className="space-y-8">
            {journeyEntries.map((entry, idx) => (
              <TimelineNode key={entry.id} entry={entry} index={idx} isDev={isDev} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
