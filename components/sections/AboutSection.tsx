'use client';

import { motion } from 'motion/react';
import { SectionHeader } from '@/components/SectionHeader';
import { siteConfig } from '@/content/site';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 md:py-28">
      <div className="route-container">
        <div id="about-heading">
          <SectionHeader
            waypoint="02"
            sector="ABOUT"
            title="Curious mind, builder habit."
            accentWord="builder"
            subtitle={siteConfig.degree}
          />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-10 md:col-span-10 md:col-start-2"
          >
            <div className="space-y-6">
              <h3 className="font-display text-[clamp(1.5rem,2.75vw,2.35rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                {siteConfig.about.headline}
              </h3>

              <div className="max-w-2xl space-y-4 text-base leading-[1.65] text-[var(--muted)] md:text-lg">
                {siteConfig.about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Compact "currently" row */}
            <div className="border-t border-[var(--hairline)] pt-6">
              <p className="mono-label mb-4 text-[var(--muted)]">CURRENTLY</p>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {siteConfig.about.currently.map((item) => (
                  <div key={item.label} className="border-l border-[var(--hairline)] pl-4">
                    <dt className="mono-label text-[var(--muted)]">{item.label}</dt>
                    <dd className="mt-1.5 text-sm font-medium text-[var(--ink)]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
