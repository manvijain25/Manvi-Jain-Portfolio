import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function InterestsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="section-interests"
      className="relative overflow-x-clip border-t border-[var(--theme-border)] bg-[var(--theme-surface)]"
    >
      {/* Distinct Editorial Atmosphere: Warm Vermilion Kinetic Ribbon for Hobbies */}
      <div className="marquee-wrapper w-full overflow-hidden border-b border-black/20 bg-[var(--theme-accent-alt)] py-4 text-[var(--theme-accent-ink)] md:py-5">
        <div className="flex w-max animate-marquee-ribbon items-center whitespace-nowrap">
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center">
              {PORTFOLIO_DATA.hobbies.map((hobby, idx) => (
                <div key={`${dup}-${idx}`} className="flex items-center">
                  <span className="px-5 font-display text-lg font-extrabold uppercase tracking-[0.06em] md:px-8 md:text-2xl">
                    {hobby}
                  </span>
                  <span aria-hidden="true" className="font-serif text-xl italic opacity-70">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Distinct Two-Column Contrast Editorial Canvas */}
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="mb-14 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[var(--theme-accent-alt)]">
              BEYOND THE SCREEN
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.1rem,4.4vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--theme-ink)]">
              Hobbies, Interests &amp;{' '}
              <span className="font-serif font-light italic text-[var(--theme-accent-alt)]">
                Strengths
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-[var(--theme-muted)]">
            What keeps energy sharp, ideas moving, and collaboration grounded.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-0 border border-[var(--theme-border)] lg:grid-cols-3">
          {/* Column 1 — Hobbies (Warm Ember Accent) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between border-b border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-8 lg:border-b-0 lg:border-r lg:p-10"
          >
            <span className="font-mono text-[11px] tracking-[0.22em] text-[var(--theme-accent-alt)]">
              HOBBIES
            </span>
            <ul className="mt-8 space-y-4">
              {PORTFOLIO_DATA.hobbies.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline justify-between border-b border-[var(--theme-border)] pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="font-display text-xl font-medium text-[var(--theme-ink)] md:text-2xl">
                    {item}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--theme-muted)]">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 2 — Interests (High-Contrast Chrome Serif) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between border-b border-[var(--theme-border)] bg-[var(--theme-bg)] p-8 lg:border-b-0 lg:border-r lg:p-10"
          >
            <span className="font-mono text-[11px] tracking-[0.22em] text-[var(--theme-muted)]">
              INTERESTS
            </span>
            <ul className="mt-8 space-y-4">
              {PORTFOLIO_DATA.interests.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline justify-between border-b border-[var(--theme-border)] pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="font-serif text-xl font-light italic text-chrome md:text-2xl">
                    {item}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--theme-muted)]">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 — Personal Strengths (Inverted Acid-Lime Editorial Surface) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between bg-[var(--theme-accent)] p-8 text-[var(--theme-accent-ink)] lg:p-10"
          >
            <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[var(--theme-accent-ink)]/75">
              PERSONAL STRENGTHS
            </span>
            <ul className="mt-8 space-y-4">
              {PORTFOLIO_DATA.strengths.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline justify-between border-b border-[var(--theme-accent-ink)]/15 pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--theme-accent-ink)] md:text-2xl">
                    {item}
                  </span>
                  <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--theme-accent-ink)]/60">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
