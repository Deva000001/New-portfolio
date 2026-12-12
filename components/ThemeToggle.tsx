'use client';

import { useTheme } from '@/components/Providers';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'Bone (light)' : 'Pit lane (dark)'} theme`}
      aria-pressed={isDark}
      className="mono-label inline-flex min-h-11 min-w-11 items-center justify-center gap-2 border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)]"
    >
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 rounded-full border border-[var(--ink)] transition-colors duration-200"
        style={{ backgroundColor: isDark ? 'var(--ink)' : 'transparent' }}
      />
      <span className="hidden sm:inline" suppressHydrationWarning>
        {isDark ? 'Pit lane' : 'Bone'}
      </span>
    </button>
  );
}
