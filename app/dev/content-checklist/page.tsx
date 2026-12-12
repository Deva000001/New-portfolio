import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContentChecklist } from '@/lib/checklist.server';

export const dynamic = 'force-dynamic';

export default function ContentChecklistPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }

  const items = getContentChecklist();
  const missingRequired = items.filter((item) => item.required && !item.filled);
  const missingOptional = items.filter((item) => !item.required && !item.filled);
  const filledItems = items.filter((item) => item.filled);

  return (
    <div className="pt-28 pb-24">
      <div className="route-container">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-6">
          <div>
            <span className="mono-label text-[var(--accent)]">DEV ONLY // AUDIT</span>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
              Content Checklist
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[var(--muted)] sm:text-base">
              This page is available only in development. Optional unfilled items are hidden in
              production; required items cause <code>npm run check:content</code> to exit non-zero.
            </p>
          </div>
          <Link
            href="/"
            className="mono-label inline-flex min-h-11 items-center border border-[var(--hairline)] bg-[var(--surface)] px-4 py-2 text-[var(--ink)] hover:border-[var(--ink)]"
          >
            ← Back to site
          </Link>
        </div>

        {/* Summary counters */}
        <div className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="border border-[var(--hairline)] bg-[var(--surface)] p-4">
            <span className="mono-label text-[var(--muted)]">TRACKED</span>
            <p className="font-display mt-1 text-3xl font-bold">{items.length}</p>
          </div>
          <div className="border border-[var(--hairline)] bg-[var(--surface)] p-4">
            <span className="mono-label text-[var(--muted)]">FILLED</span>
            <p className="font-display mt-1 text-3xl font-bold">{filledItems.length}</p>
          </div>
          <div className="border border-[var(--accent)]/50 bg-[var(--surface)] p-4">
            <span className="mono-label text-[var(--accent)]">REQUIRED MISSING</span>
            <p className="font-display mt-1 text-3xl font-bold text-[var(--accent)]">
              {missingRequired.length}
            </p>
          </div>
          <div className="border border-[var(--hairline)] bg-[var(--surface)] p-4">
            <span className="mono-label text-[var(--muted)]">OPTIONAL MISSING</span>
            <p className="font-display mt-1 text-3xl font-bold">{missingOptional.length}</p>
          </div>
        </div>

        {/* Missing Required */}
        <section className="mb-12">
          <h2 className="mono-label mb-4 text-[var(--accent)]">
            REQUIRED UNFILLED ({missingRequired.length})
          </h2>
          {missingRequired.length === 0 ? (
            <p className="border border-[var(--hairline)] p-4 text-sm text-[var(--muted)]">
              All required items are filled.
            </p>
          ) : (
            <ul className="divide-y divide-[var(--hairline)] border border-[var(--hairline)]">
              {missingRequired.map((item) => (
                <li
                  key={item.id}
                  className="grid grid-cols-1 gap-2 p-4 md:grid-cols-12 md:items-center"
                >
                  <span className="mono-label text-[var(--muted)] md:col-span-3">
                    {item.section}
                  </span>
                  <span className="font-medium text-[var(--ink)] md:col-span-4">{item.label}</span>
                  <code className="font-mono text-xs text-[var(--muted)] md:col-span-2">
                    {item.file}
                  </code>
                  <span className="font-mono text-xs text-[var(--accent)] md:col-span-3">
                    {item.currentValue}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Missing Optional */}
        <section className="mb-12">
          <h2 className="mono-label mb-4 text-[var(--muted)]">
            OPTIONAL UNFILLED ({missingOptional.length})
          </h2>
          <ul className="divide-y divide-[var(--hairline)] border border-[var(--hairline)]">
            {missingOptional.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-1 gap-2 p-4 md:grid-cols-12 md:items-center"
              >
                <span className="mono-label text-[var(--muted)] md:col-span-3">{item.section}</span>
                <span className="font-medium text-[var(--ink)] md:col-span-4">{item.label}</span>
                <code className="font-mono text-xs text-[var(--muted)] md:col-span-2">
                  {item.file}
                </code>
                <span className="font-mono text-xs text-[var(--muted)] md:col-span-3">
                  {item.currentValue}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
