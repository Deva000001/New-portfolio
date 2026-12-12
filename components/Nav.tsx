'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { MobileMenu, type NavItem } from '@/components/MobileMenu';
import { ThemeToggle } from '@/components/ThemeToggle';

interface NavProps {
  showResumeLink: boolean;
  isDev: boolean;
}

const SECTION_IDS = ['hero', 'about', 'work', 'skills', 'beyond', 'journey', 'resume', 'contact'];

export function Nav({ showResumeLink, isDev }: NavProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [activeId, setActiveId] = useState<string>('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  const items: NavItem[] = useMemo(() => {
    const base: NavItem[] = [
      { id: 'work', label: 'Work', href: '/#work', waypoint: 'WP 03' },
      { id: 'about', label: 'About', href: '/#about', waypoint: 'WP 02' },
      { id: 'beyond', label: 'Beyond', href: '/#beyond', waypoint: 'WP 05' },
      { id: 'journey', label: 'Journey', href: '/#journey', waypoint: 'WP 06' },
      { id: 'contact', label: 'Contact', href: '/#contact', waypoint: 'END' },
    ];
    if (showResumeLink || isDev) {
      base.splice(4, 0, {
        id: 'resume',
        label: 'Résumé',
        href: '/#resume',
        waypoint: 'CV',
      });
    }
    return base;
  }, [showResumeLink, isDev]);

  const effectiveActiveId = isHome ? activeId : pathname.startsWith('/projects') ? 'work' : '';

  useEffect(() => {
    if (!isHome) return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, pathname]);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-40 border-b border-[var(--hairline)] bg-[var(--bg)]/88 backdrop-blur-md">
        <div className="route-container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-display inline-flex min-h-11 items-center text-lg font-bold tracking-tight text-[var(--ink)] transition-colors hover:text-[var(--ink)]"
            >
              Dev
            </Link>
            {isDev ? (
              <Link
                href="/dev/content-checklist"
                className="mono-label hidden border border-[var(--accent-text)]/45 bg-[var(--surface)] px-2 py-1 text-[10px] text-[var(--accent-text)] sm:inline-flex"
              >
                Checklist
              </Link>
            ) : null}
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {items.map((item) => {
              const isActive = effectiveActiveId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`mono-label relative inline-flex min-h-11 items-center transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-2 left-0 h-[1.5px] bg-[var(--accent)]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="mono-label inline-flex min-h-11 items-center justify-center border border-[var(--hairline)] bg-[var(--surface)] px-4 py-2 text-[var(--ink)] md:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={items}
        activeId={effectiveActiveId}
      />
    </>
  );
}
