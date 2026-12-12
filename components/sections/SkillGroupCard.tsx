import type { SkillGroup } from '@/content/skills';

interface SkillGroupRowProps {
  group: SkillGroup;
  index: number;
}

export function SkillGroupRow({ group, index }: SkillGroupRowProps) {
  return (
    <div className="grid grid-cols-1 gap-5 border-b border-[var(--hairline)] px-2 py-8 transition-colors duration-200 hover:bg-[var(--surface)] md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 md:px-4 md:py-10">
      <div>
        <p className="mono-label text-[var(--muted)]">
          {String(index + 1).padStart(2, '0')} {'//'} GROUP
        </p>
        <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[var(--ink)] md:text-3xl">
          {group.label}
        </h3>

        {group.usedIn.length > 0 ? (
          <div className="mt-5">
            <p className="mono-label mb-2 text-xs text-[var(--muted)]">Used in</p>
            <ul className="flex flex-wrap gap-2">
              {group.usedIn.map((project) => (
                <li key={`${group.id}-${project.id}`}>
                  <a
                    href={`#project-${project.id}`}
                    className="mono-label inline-flex min-h-8 items-center border border-[var(--hairline)] bg-[var(--bg)] px-2 py-1 text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                  >
                    {project.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {group.items.map((item) => {
          const isExploring = item.usedIn.length === 0;
          return (
            <li key={item.name} className="flex min-h-8 items-baseline justify-between gap-3">
              <span
                className={`text-base font-medium ${
                  isExploring ? 'text-[var(--muted)]' : 'text-[var(--ink)]'
                }`}
              >
                {item.name}
              </span>
              {isExploring ? (
                <span className="mono-label shrink-0 text-xs text-[var(--muted)]">Exploring</span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
