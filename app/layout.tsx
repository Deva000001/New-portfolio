import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Geist, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { Cursor } from '@/components/Cursor';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { Preloader } from '@/components/Preloader';
import { Providers } from '@/components/Providers';
import { siteConfig } from '@/content/site';
import { isLinkConfigured, isPlaceholder } from '@/lib/placeholders';
import { resumePdfExists } from '@/lib/resume.server';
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
    images: !isPlaceholder(siteConfig.seo.ogImage)
      ? [{ url: siteConfig.seo.ogImage, width: 1200, height: 630 }]
      : [{ url: '/opengraph-image', width: 1200, height: 630 }],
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
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#EDEAE2' },
    { media: '(prefers-color-scheme: dark)', color: '#0B0B0C' },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('dev-route-theme');
    var theme = (stored === 'light' || stored === 'dark')
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const isDev = process.env.NODE_ENV !== 'production';
  const resumeExists = resumePdfExists();

  const sameAs = [
    siteConfig.links.linkedin,
    siteConfig.links.github,
    siteConfig.links.instagram,
  ].filter((url) => isLinkConfigured(url));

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
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrumentSerif.variable} ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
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
          <Preloader />
          <Cursor />
          <div className="grain-overlay" aria-hidden="true" />
          <Nav showResumeLink={resumeExists} isDev={isDev} />
          <main id="main-content">{children}</main>
          <Footer isDev={isDev} />
        </Providers>
      </body>
    </html>
  );
}
