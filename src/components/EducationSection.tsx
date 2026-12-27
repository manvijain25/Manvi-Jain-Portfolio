import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface EducationSectionProps {
  standalone?: boolean;
}

export function EducationSection({ standalone = false }: EducationSectionProps) {
  const prefersReduced = useReducedMotion();
  const { education } = PORTFOLIO_DATA;

  return (
    <section
      id="section-education"
      className={`relative overflow-x-clip bg-[var(--theme-surface)] ${
        standalone
          ? 'min-h-screen pb-24 pt-24 md:pt-28'
          : 'border-t border-[var(--theme-border)] py-24 md:py-36'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Heading */}
        <div className="mb-14 flex flex-col gap-4 border-b border-[var(--theme-border)] pb-8 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[var(--theme-ink)]/85">
              05. EDUCATION
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-bold leading-[1.0] tracking-[-0.035em] text-[var(--theme-ink)]">
              Academic{' '}
              <span className="font-serif font-light italic text-[var(--theme-accent)]">
                Foundation
              </span>
            </h2>
          </div>

          <span className="font-mono text-sm tabular-nums tracking-[0.18em] text-[var(--theme-accent)]">
            {education.duration}
          </span>
        </div>

        {/* Sculptural Education Feature Plate */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-8 md:p-12 lg:grid-cols-12 lg:gap-14 lg:p-16"
        >
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--theme-muted)]">
                {education.location} · UNDERGRADUATE TRACK
              </p>
              <h3 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3.3rem)] font-bold leading-[1.05] tracking-[-0.03em] text-chrome">
                {education.institution}
              </h3>
              <p className="mt-4 font-serif text-xl italic text-[var(--theme-ink)] md:text-2xl">
                {education.degree}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start justify-end border-t border-[var(--theme-border)] pt-6 lg:col-span-5 lg:items-end lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <span className="font-display text-[clamp(3.2rem,6vw,5.4rem)] font-extrabold leading-none tracking-[-0.04em] tabular-nums text-[var(--theme-accent)]">
              2026
            </span>
            <span className="my-2 block h-[1px] w-16 bg-zinc-600" aria-hidden="true" />
            <span className="font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-light italic leading-none tabular-nums text-[var(--theme-ink)]/85">
              2030
            </span>
          </div>
        </motion.div>

        {/* Horizontal Academic Timeline Track */}
        <div className="relative mt-14 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-3 md:gap-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-3 hidden h-[1px] bg-gradient-to-r from-[var(--theme-accent)] via-zinc-600 to-zinc-800 md:block"
          />

          {education.milestones.map((milestone, idx) => (
            <motion.div
              key={milestone.phase}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col gap-3 pt-0 md:pt-10"
            >
              <span
                aria-hidden="true"
                className={`hidden h-2.5 w-2.5 md:absolute md:left-0 md:top-[7px] md:block ${
                  idx === 0
                    ? 'bg-[var(--theme-accent)]'
                    : idx === 1
                      ? 'border border-[var(--theme-accent-alt)] bg-[var(--theme-surface)]'
                      : 'border border-zinc-300 bg-[var(--theme-surface)]'
                }`}
              />
              <span className="font-mono text-xs tabular-nums tracking-[0.18em] text-[var(--theme-accent)]">
                {milestone.phase}
              </span>
              <h4 className="font-display text-xl font-semibold text-[var(--theme-ink)]">
                {milestone.title}
              </h4>
              <p className="text-sm leading-relaxed text-[var(--theme-muted)]">
                {milestone.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
