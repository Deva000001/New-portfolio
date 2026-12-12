import { formatPlaceholderHint, isPlaceholder } from '@/lib/placeholders';

interface StackTagsProps {
  items: string[];
  isDev: boolean;
}

export function StackTags({ items, isDev }: StackTagsProps) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
      {items.map((item) => {
        const placeholder = isPlaceholder(item);
        if (placeholder && !isDev) return null;

        return (
          <li
            key={item}
            className={`mono-label border px-2.5 py-1 text-[11px] ${
              placeholder
                ? 'border-dashed border-[var(--accent-text)] text-[var(--accent-text)]'
                : 'border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)]'
            }`}
          >
            {placeholder ? `ADD: ${formatPlaceholderHint(item)}` : item}
          </li>
        );
      })}
    </ul>
  );
}
