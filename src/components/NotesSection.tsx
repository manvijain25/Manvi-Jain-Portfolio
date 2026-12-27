import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function NotesSection() {
  const [openId, setOpenId] = useState<string | null>(PORTFOLIO_DATA.notes[0].id);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="section-notes"
      aria-label="Notes and Research"
      className="relative overflow-x-clip border-t py-20 md:py-28"
      style={{
        backgroundColor: 'var(--theme-bg)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div
          className="mb-12 flex flex-col gap-4 border-b pb-8 md:mb-16 md:flex-row md:items-end md:justify-between"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div>
            <p
              className="font-mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: 'var(--theme-accent-alt)' }}
            >
              Notes &amp; Research
            </p>
            <h2
              className="mt-2 font-poster text-[clamp(2.5rem,5vw,4.5rem)] font-black uppercase leading-[0.9] tracking-[-0.015em]"
              style={{ color: 'var(--theme-ink)' }}
            >
              Short{' '}
              <span style={{ color: 'var(--theme-accent)' }}>Reflections</span>
            </h2>
          </div>
          <p
            className="max-w-sm text-sm leading-relaxed"
            style={{ color: 'var(--theme-muted)' }}
          >
            Brief perspectives on AI workflows, live events, and brand curiosity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PORTFOLIO_DATA.notes.map((note) => {
            const isOpen = openId === note.id;
            return (
              <motion.article
                key={note.id}
                layout={!prefersReduced}
                className="flex flex-col justify-between border p-7 transition-colors"
                style={{
                  backgroundColor: isOpen
                    ? 'var(--theme-surface-elevated)'
                    : 'var(--theme-surface)',
                  borderColor: isOpen
                    ? 'var(--theme-accent)'
                    : 'var(--theme-border)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span style={{ color: 'var(--theme-accent)' }}>
                      {note.index}
                    </span>
                    <span style={{ color: 'var(--theme-muted)' }}>
                      {note.category}
                    </span>
                  </div>

                  <h3
                    className="mt-4 font-display text-xl font-semibold leading-[1.25] tracking-[-0.02em]"
                    style={{ color: 'var(--theme-ink)' }}
                  >
                    {note.title}
                  </h3>

                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: 'var(--theme-muted)' }}
                  >
                    {note.excerpt}
                  </p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`${note.id}-body`}
                        initial={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className="mt-4 space-y-3 border-t pt-4 text-sm leading-[1.7]"
                          style={{
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-ink)',
                          }}
                        >
                          {note.body.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : note.id)}
                  aria-expanded={isOpen}
                  className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  <span>{isOpen ? 'Close Note' : 'Read Note'}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
