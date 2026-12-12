'use client';

import { motion, useMotionValue, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { SectionHeader } from '@/components/SectionHeader';
import { siteConfig } from '@/content/site';

export function AboutSection() {
  const stickerX = useMotionValue(0);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-x-clip py-20 md:py-28"
      onPointerMove={(event) => {
        if (reducedMotion || event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        stickerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 14);
      }}
      onPointerLeave={() => stickerX.set(0)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[20rem] z-0 mx-auto hidden max-w-[1440px] min-[1100px]:block"
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: 'easeOut' }}
          className="relative left-[-90px] w-[34rem] -rotate-[3deg]"
        >
          <motion.div style={{ x: stickerX }}>
            <Image
              src="/images/dev-sticker.webp"
              width={1728}
              height={2304}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-auto w-full mix-blend-multiply"
              style={{
                filter:
                  'drop-shadow(2px 0 0 var(--sticker-outline)) drop-shadow(-2px 0 0 var(--sticker-outline)) drop-shadow(0 2px 0 var(--sticker-outline)) drop-shadow(0 -2px 0 var(--sticker-outline)) drop-shadow(0 12px 18px var(--sticker-shadow))',
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      <div className="route-container relative z-10">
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
            className="relative z-10 flex flex-col justify-between gap-10 md:col-span-10 md:col-start-2"
          >
            <div className="relative space-y-6 min-[1100px]:left-[90px]">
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
            <div className="relative z-10 border-t border-[var(--hairline)] pt-6">
              <div className="relative min-[1100px]:left-[90px]">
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
