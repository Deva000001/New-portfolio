const PLACEHOLDER_PATTERN = /\[(ADD|CONFIRM|PLACEHOLDER)\b/i;

/**
 * Returns true if a content field still contains an unfilled placeholder marker
 * (e.g. "[ADD: ...]", "[CONFIRM: ...]", "[PLACEHOLDER]") or is blank.
 */
export function isPlaceholder(value?: string | null): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (trimmed.length === 0) return true;
  return PLACEHOLDER_PATTERN.test(trimmed);
}

/**
 * Returns true if a URL or mailto/path value is filled and safe to render as a link.
 */
export function isLinkConfigured(value?: string | null): boolean {
  if (isPlaceholder(value)) return false;
  const trimmed = value!.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('/')
  );
}

/**
 * Strips "[ADD: ...]" / "[CONFIRM: ...]" prefix formatting for clean dev badges.
 */
export function formatPlaceholderHint(value: string): string {
  return value.replace(/^\[(ADD|CONFIRM|PLACEHOLDER):\s*/i, '').replace(/\]$/, '');
}
