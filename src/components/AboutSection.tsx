import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FileDown } from 'lucide-react';
import { PORTFOLIO_DATA, type SectionId } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/documentExport';

interface AboutSectionProps {
  standalone?: boolean;
  onNavigate?: (id: SectionId) => void;
}

const CONTACT_SHEET_PHOTOS = [
  {
    id: 'seated',
    index: '01',
    label: 'Seated Portrait',
    src: '/assets/aistudio/sidephoto_6ae60f42.JPG',
    alt: 'Seated portrait of Manvi Jain in golden suit',
    objectPosition: '54% 24%',
  },
  {
    id: 'sideglance',
    index: '02',
    label: 'Side Glance',
    src: '/assets/aistudio/photo_58ee303c.JPG',
    alt: 'Standing side-glance portrait of Manvi Jain in golden suit',
    objectPosition: '44% 20%',
  },
];

export function AboutSection({ standalone = false, onNavigate }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [monoFilter, setMonoFilter] = useState(false);

  const activePhoto = CONTACT_SHEET_PHOTOS[activePhotoIdx];

  const reveal = {
    initial: prefersReduced ? false : { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section
      id="section-about"
      className={`relative overflow-x-clip ${
        standalone
          ? 'min-h-screen pb-24 pt-24 md:pt-28'
          : 'border-t py-20 md:py-28'
      }`}
      style={{
        backgroundColor: 'var(--theme-surface)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Interactive Side-Photo Contact Sheet Plate */}
        <motion.div
          {...reveal}
          className="relative mb-20 grid grid-cols-1 overflow-hidden border lg:mb-24 lg:grid-cols-12"
          style={{
            backgroundColor: 'var(--theme-bg)',
            borderColor: 'var(--theme-border)',
          }}
        >
          {/* Left Side-Photo Column — Her face is always crystal clear, centered & unobstructed */}
          <div className="flex flex-col border-b lg:col-span-5 lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--theme-border)' }}>
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-black/20">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    objectPosition: activePhoto.objectPosition,
                    filter: monoFilter ? 'grayscale(100%) contrast(1.16)' : 'none',
                  }}
                  className="h-full w-full object-cover transition-[filter] duration-300"
                />
              </AnimatePresence>

              {/* Subtle bottom label strip */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#F4EEE5]">
                <span>
                  {activePhoto.index} / {activePhoto.label}
                </span>
                <span>{PORTFOLIO_DATA.personal.location}</span>
              </div>
            </div>

            {/* Tactile Film Contact Sheet Strip */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
              style={{ backgroundColor: 'var(--theme-surface-elevated)' }}
            >
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Switch portrait photo">
                {CONTACT_SHEET_PHOTOS.map((photo, idx) => {
                  const selected = idx === activePhotoIdx;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActivePhotoIdx(idx)}
                      className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
                      style={{
                        backgroundColor: selected
                          ? 'var(--theme-accent)'
                          : 'transparent',
                        color: selected
                          ? 'var(--theme-accent-ink)'
                          : 'var(--theme-muted)',
                      }}
                    >
                      {photo.index} {photo.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setMonoFilter((prev) => !prev)}
                aria-pressed={monoFilter}
                className="border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
                style={{
                  borderColor: monoFilter
                    ? 'var(--theme-accent)'
                    : 'var(--theme-border)',
                  color: monoFilter ? 'var(--theme-accent)' : 'var(--theme-muted)',
                }}
              >
                {monoFilter ? 'B&W On' : 'Color'}
              </button>
            </div>
          </div>

          {/* Right Bold Typography & Editorial Narrative Column */}
          <div className="relative z-20 flex flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-7 lg:p-14">
            <div
              className="flex items-start justify-between gap-4 border-b pb-5"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <span
                className="font-mono text-[11px] uppercase tracking-[0.22em]"
                style={{ color: 'var(--theme-accent-alt)' }}
              >
                01. About — Profile
              </span>
              <span
                className="font-poster text-lg font-bold tabular-nums"
                style={{ color: 'var(--theme-muted)' }}
              >
                2026
              </span>
            </div>

            <div>
              <h2
                className="font-poster text-[clamp(3.1rem,6.8vw,6.2rem)] font-black uppercase leading-[0.86] tracking-[-0.015em]"
                style={{ color: 'var(--theme-ink)' }}
              >
                <span className="block">Curious Mind</span>
                <span className="block" style={{ color: 'var(--theme-accent)' }}>
                  Bold Ideas
                </span>
                <span className="block">Real Impact</span>
              </h2>

              <div
                className="mt-8 space-y-4 text-[15px] leading-[1.78] md:text-base"
                style={{ color: 'var(--theme-muted)' }}
              >
                {PORTFOLIO_DATA.personal.aboutBio.map((para, idx) => (
                  <p key={idx} className="max-w-[56ch]">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-4 border-t pt-6"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <button
                type="button"
                onClick={downloadResumePdf}
                className="inline-flex h-10 items-center gap-2 px-5 text-xs font-semibold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--theme-accent)',
                  color: 'var(--theme-accent-ink)',
                }}
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </button>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="group inline-flex items-center gap-2 font-poster text-2xl font-extrabold uppercase tracking-[0.03em] transition-opacity hover:opacity-80"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  <span>Projects 2026</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Three Editorial Thinking Pillars */}
        <div
          className="grid grid-cols-1 gap-0 border-t md:grid-cols-3"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          {PORTFOLIO_DATA.personal.aboutPillars.map((pillar, idx) => (
            <motion.article
              key={pillar.index}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between gap-6 border-b py-8 md:border-b-0 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0 md:[&:not(:last-child)]:border-r"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <span
                className="font-mono text-xs tabular-nums tracking-[0.16em]"
                style={{ color: 'var(--theme-accent)' }}
              >
                {pillar.index}
              </span>
              <div>
                <h3
                  className="font-poster text-3xl font-extrabold uppercase tracking-[0.02em]"
                  style={{ color: 'var(--theme-ink)' }}
                >
                  {pillar.title}
                </h3>
                <p
                  className="mt-3 text-sm leading-[1.68]"
                  style={{ color: 'var(--theme-muted)' }}
                >
                  {pillar.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
