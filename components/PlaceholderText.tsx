import Link from 'next/link';
import { formatPlaceholderHint, isPlaceholder } from '@/lib/placeholders';

interface PlaceholderTextProps {
  value: string;
  isDev: boolean;
  fallback?: string;
  className?: string;
}

export function PlaceholderText({ value, isDev, fallback, className = '' }: PlaceholderTextProps) {
  if (!isPlaceholder(value)) {
    return <span className={className}>{value}</span>;
  }

  if (!isDev) {
    if (!fallback) return null;
    return <span className={className}>{fallback}</span>;
  }

  return (
    <Link
      href="/dev/content-checklist"
      title={`Placeholder in content config: ${value}`}
      className={`inline-flex items-center gap-1.5 border border-dashed border-[var(--accent-text)] bg-[var(--surface)] px-2 py-0.5 font-mono text-xs text-[var(--accent-text)] ${className}`}
    >
      <span>[ADD: {formatPlaceholderHint(value)}]</span>
    </Link>
  );
}
