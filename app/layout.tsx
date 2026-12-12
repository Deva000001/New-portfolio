import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Geist, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { ComicFinale } from '@/components/ComicFinale';
import { Cursor } from '@/components/Cursor';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { Providers } from '@/components/Providers';
import { TeamRadio } from '@/components/TeamRadio';
import { ZipIntro } from '@/components/ZipIntro';
import { siteConfig } from '@/content/site';
import { resumePdfExists } from '@/lib/resume.server';
import { THEME_DEFAULT, THEME_PALETTES, THEME_STORAGE_KEY } from '@/lib/theme';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
  axes: ['opsz', 'wdth'],
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument',
  display: 'swap',
});

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.domain,
    siteName: `${siteConfig.shortName} — ${siteConfig.name}`,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: THEME_PALETTES[THEME_DEFAULT].background,
  colorScheme: THEME_PALETTES[THEME_DEFAULT].colorScheme,
};

const themeInitScript = `
(function() {
  var theme = ${JSON.stringify(THEME_DEFAULT)};
  var palettes = ${JSON.stringify(THEME_PALETTES)};
  try {
    var stored = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    if (stored === 'light' || stored === 'dark') theme = stored;
  } catch (e) {}
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = palettes[theme].colorScheme;
  document.querySelectorAll('meta[name="theme-color"]').forEach(function(meta) {
    meta.setAttribute('content', palettes[theme].background);
  });
  var schemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (schemeMeta) schemeMeta.setAttribute('content', palettes[theme].colorScheme);
})();
`;

const zipIntroInitScript = `
(function() {
  try {
    var skip = sessionStorage.getItem('dev-zip-intro-seen') === '1'
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.setAttribute('data-zip-intro', skip ? 'skip' : 'play');
  } catch (e) {
    document.documentElement.setAttribute('data-zip-intro', 'skip');
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const resumeExists = resumePdfExists();

  const sameAs = [siteConfig.links.linkedin, siteConfig.links.github, siteConfig.links.instagram];

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.domain,
    description: siteConfig.seo.description,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <html
      lang="en"
      data-theme={THEME_DEFAULT}
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrumentSerif.variable} ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: zipIntroInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--ink)] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Providers>
          <ZipIntro />
          <Cursor />
          <div className="grain-overlay" aria-hidden="true" />
          <Nav showResumeLink={resumeExists} />
          <main id="main-content">{children}</main>
          <Footer />
          <ComicFinale />
          <TeamRadio />
        </Providers>
      </body>
    </html>
  );
}
