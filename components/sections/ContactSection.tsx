import { CopyEmailButton } from '@/components/CopyEmailButton';
import { siteConfig } from '@/content/site';

export function ContactSection() {
  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(siteConfig.emailSubject)}`;
  const socials = [
    { label: 'LinkedIn', url: siteConfig.links.linkedin },
    { label: 'GitHub', url: siteConfig.links.github },
    { label: 'Instagram', url: siteConfig.links.instagram },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--hairline)] py-20 md:py-28"
    >
      <div className="route-container">
        <span className="mono-label mb-4 block text-[var(--accent)]">
          FINAL WAYPOINT // CONTACT
        </span>

        <h2
          id="contact-heading"
          className="font-display max-w-4xl text-[clamp(2.25rem,5.2vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.025em] text-[var(--ink)]"
        >
          {siteConfig.contact.headline}
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <CopyEmailButton email={siteConfig.email} variant="primary" />

          <a
            href={mailtoHref}
            data-cursor="Mail"
            className="mono-label inline-flex min-h-12 items-center border border-[var(--hairline)] bg-[var(--surface)] px-6 py-3 text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)]"
          >
            Open mail client ↗
          </a>
        </div>

        {/* Social links */}
        <div className="mt-12 border-t border-[var(--hairline)] pt-8">
          <p className="mono-label mb-4 text-[var(--muted)]">ELSEWHERE</p>
          <div className="flex flex-wrap items-center gap-4">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
                className="mono-label inline-flex min-h-11 items-center border border-[var(--hairline)] bg-[var(--surface)] px-4 py-2 text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {item.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
