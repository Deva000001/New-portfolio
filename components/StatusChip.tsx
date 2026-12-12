import type { ProjectStatus } from '@/content/projects';

interface StatusChipProps {
  status: ProjectStatus;
}

const STATUS_LABELS: Record<ProjectStatus, string> = {
  'in-development': 'In development',
  built: 'Built',
  pending: 'Pending',
};

export function StatusChip({ status }: StatusChipProps) {
  const isInDevelopment = status === 'in-development';
  const isPending = status === 'pending';

  return (
    <span
      aria-label={`Status: ${STATUS_LABELS[status]}`}
      className={`mono-label inline-flex min-h-8 items-center gap-2 border px-2.5 py-1 text-xs ${
        isInDevelopment
          ? 'border-[var(--accent)] text-[var(--accent-text)]'
          : 'border-[var(--hairline)] text-[var(--muted)]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${
          isInDevelopment
            ? 'bg-[var(--accent)]'
            : isPending
              ? 'border border-[var(--muted)] bg-transparent'
              : 'bg-[var(--muted)]'
        }`}
      />
      <span>{STATUS_LABELS[status]}</span>
    </span>
  );
}
