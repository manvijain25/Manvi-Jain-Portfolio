import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ExperienceSectionProps {
  standalone?: boolean;
}

export function ExperienceSection({ standalone = false }: ExperienceSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    PORTFOLIO_DATA.experiences[0].id
  );
  const prefersReduced = useReducedMotion();

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="section-experience"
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
            <p className="font-mono text-[11px] tracking-[0.22em] text-[var(--theme-accent-alt)]">
              03. EXPERIENCE
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-bold leading-[1.0] tracking-[-0.035em] text-[var(--theme-ink)]">
              Hands-on{' '}
              <span className="font-serif font-light italic text-[var(--theme-muted)]">
                Involvement
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--theme-muted)]">
            Select any role along the timeline to expand detailed
            responsibilities and areas of focus.
          </p>
        </div>

        {/* Interactive Timeline Accordion */}
        <div className="relative border-t border-[var(--theme-border)]">
          {PORTFOLIO_DATA.experiences.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            const accentHex =
              exp.accent === 'lime'
                ? 'var(--theme-accent)'
                : exp.accent === 'ember'
                  ? 'var(--theme-accent-alt)'
                  : 'var(--theme-ink)';

            return (
              <motion.div
                key={exp.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-b border-[var(--theme-border)]"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(exp.id)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-12 items-center gap-4 py-8 text-left transition-colors hover:bg-[var(--theme-surface-elevated)]/60 md:py-10 md:px-3"
                >
                  {/* Timeline Index */}
                  <div className="col-span-2 flex items-center gap-3 md:col-span-2">
                    <span
                      className="font-mono text-xs tabular-nums tracking-[0.18em] transition-colors"
                      style={{ color: isOpen ? accentHex : 'var(--theme-muted)' }}
                    >
                      {exp.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden h-[1px] flex-1 transition-all duration-300 md:block"
                      style={{
                        backgroundColor: isOpen
                          ? accentHex
                          : 'var(--theme-border)',
                      }}
                    />
                  </div>

                  {/* Organization & Role */}
                  <div className="col-span-8 md:col-span-7">
                    <h3 className="font-display text-[clamp(1.4rem,2.8vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--theme-ink)] transition-colors group-hover:text-white">
                      {exp.organization}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--theme-muted)]">
                      <span className="font-serif italic text-[var(--theme-ink)]">
                        {exp.role}
                      </span>
                      <span aria-hidden="true" className="text-[var(--theme-muted)]">
                        ·
                      </span>
                      <span>{exp.focusLabel}</span>
                    </div>
                  </div>

                  {/* Expand Control */}
                  <div className="col-span-2 flex justify-end md:col-span-3">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center border transition-colors"
                      style={{
                        borderColor: isOpen
                          ? accentHex
                          : 'var(--theme-border)',
                        color: isOpen ? accentHex : 'var(--theme-ink)',
                      }}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`${exp.id}-panel`}
                      initial={
                        prefersReduced
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 pb-10 pt-2 md:grid-cols-12 md:px-3">
                        <div className="md:col-span-5 md:col-start-3">
                          <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--theme-muted)]">
                            SUMMARY
                          </p>
                          <p className="mt-2.5 text-[15px] leading-[1.72] text-[var(--theme-ink)]/85">
                            {exp.summary}
                          </p>
                        </div>

                        <div className="md:col-span-5">
                          <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--theme-muted)]">
                            {exp.id === 'sast' ? 'FOCUS' : 'RESPONSIBILITIES'}
                          </p>
                          <ul className="mt-2.5 space-y-2.5">
                            {exp.details.map((detail, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-3 text-[15px] text-[var(--theme-ink)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0"
                                  style={{ backgroundColor: accentHex }}
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
