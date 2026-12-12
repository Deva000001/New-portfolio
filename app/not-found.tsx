import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100svh-12rem)] items-center pt-28 pb-20">
      <div className="route-container">
        <span className="mono-label text-[var(--accent)]">WAYPOINT 404 // OFF ROUTE</span>
        <h1 className="font-display mt-4 text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.92] font-bold tracking-[-0.04em] text-[var(--ink)]">
          Route not <span className="display-serif-accent font-normal">found.</span>
        </h1>
        <p className="mt-6 max-w-lg text-base text-[var(--muted)] md:text-lg">
          This waypoint does not exist or has moved. Return to the main route to explore projects,
          capabilities, and background.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            data-cursor="Home"
            className="mono-label inline-flex min-h-12 items-center border border-[var(--ink)] bg-[var(--ink)] px-6 py-3 text-[var(--bg)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
          >
            ← Return to start
          </Link>
          <Link
            href="/#work"
            className="mono-label inline-flex min-h-12 items-center border border-[var(--hairline)] bg-[var(--surface)] px-6 py-3 text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
          >
            Explore work
          </Link>
        </div>
      </div>
    </section>
  );
}
