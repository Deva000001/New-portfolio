import { formatPlaceholderHint, isPlaceholder } from '@/lib/placeholders';

interface StatusChipProps {
  status: string;
  isDev: boolean;
}

export function StatusChip({ status, isDev }: StatusChipProps) {
  const placeholder = isPlaceholder(status);
  const display = placeholder ? formatPlaceholderHint(status) : status;
  const isActive = /development|progress|building|active/i.test(display);

  return (
    <span
      className={`mono-label inline-flex items-center gap-2 border px-2.5 py-1 text-[11px] ${
        placeholder && isDev
          ? 'border-dashed border-[var(--accent-text)] text-[var(--accent-text)]'
          : 'border-[var(--hairline)] text-[var(--muted)]'
      }`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{
          backgroundColor: isActive ? 'var(--live)' : 'var(--muted)',
        }}
      />
      <span>{placeholder && isDev ? `CONFIRM: ${display}` : display}</span>
    </span>
  );
}
