interface SectionHeaderProps {
  waypoint: string;
  sector: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
}

export function SectionHeader({
  waypoint,
  sector,
  title,
  accentWord,
  subtitle,
}: SectionHeaderProps) {
  const parts = accentWord ? title.split(accentWord) : [title];

  return (
    <div className="mb-10 border-b border-[var(--hairline)] pb-6 md:mb-14 md:pb-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="mono-label text-[var(--ink)]">
          WAYPOINT {waypoint} {'//'} {sector}
        </span>
        {subtitle ? <span className="mono-label text-[var(--muted)]">{subtitle}</span> : null}
      </div>
      <h2 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.04] font-semibold tracking-[-0.025em] text-[var(--ink)]">
        {accentWord && parts.length === 2 ? (
          <>
            {parts[0]}
            <span className="display-serif-accent font-normal text-[var(--accent)]">
              {accentWord}
            </span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
    </div>
  );
}
