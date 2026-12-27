import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA, type SectionId } from '../data/portfolioData';

interface FloatingNavProps {
  activeSection: SectionId | null;
  onSelectSection: (id: SectionId) => void;
  onGoHome: () => void;
}

export function FloatingNav({
  activeSection,
  onSelectSection,
  onGoHome,
}: FloatingNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleSelect = (id: SectionId) => {
    setMobileOpen(false);
    onSelectSection(id);
  };

  return (
    <>
      {/* Minimal Top Bar Contract (single row, 3 zones, ultra-clean) */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-[var(--theme-border)] bg-[var(--theme-bg)]/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-8 px-5 md:h-16 md:px-10">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onGoHome();
            }}
            className="font-display text-sm font-bold tracking-[0.18em] text-[var(--theme-ink)] transition-colors hover:text-[var(--theme-accent)] whitespace-nowrap shrink-0 md:text-[15px]"
          >
            MANVI JAIN
          </button>

          {/* Zone 2: Clean typographic chapter navigation (desktop) */}
          <nav
            aria-label="Primary chapters"
            className="hidden items-center gap-6 lg:flex"
          >
            {PORTFOLIO_DATA.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`group relative py-1 font-mono text-[11px] tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[var(--theme-accent)]'
                      : 'text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
                  }`}
                >
                  <span className="mr-1.5 opacity-60">{item.index}</span>
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-[var(--theme-accent)] transition-transform duration-300 ${
                      isActive
                        ? 'w-full scale-x-100'
                        : 'w-full origin-left scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action / Mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelect('contact')}
              className="hidden items-center gap-1.5 bg-[var(--theme-accent)] px-4 py-2 text-xs font-semibold text-[var(--theme-accent-ink)] transition-transform duration-200 hover:scale-[1.03] hover:bg-[var(--theme-accent-hover)] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 items-center gap-2 border border-[var(--theme-border)] bg-[var(--theme-surface)] px-3.5 font-mono text-[11px] tracking-[0.14em] text-[var(--theme-ink)] transition-colors hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] whitespace-nowrap shrink-0 lg:hidden"
            >
              <span>{mobileOpen ? 'CLOSE' : 'INDEX'}</span>
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Unconventional Desktop Floating Chapter Dock (triggers zoom-forward full-screen chapters) */}
      <motion.nav
        aria-label="Floating section switcher"
        initial={prefersReduced ? false : { y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 border border-[var(--theme-border)] bg-[var(--theme-surface)]/92 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl lg:flex"
      >
        {PORTFOLIO_DATA.navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              data-cursor-label="Open"
              className={`group relative flex items-center gap-2 px-3.5 py-2 font-mono text-[10px] tracking-[0.15em] transition-all duration-200 whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[var(--theme-accent)] font-medium text-[var(--theme-accent-ink)]'
                  : 'text-[var(--theme-ink)]/85 hover:bg-[var(--theme-surface-elevated)] hover:text-[var(--theme-ink)]'
              }`}
            >
              <span className={isActive ? 'text-[var(--theme-accent-ink)]/70' : 'text-[var(--theme-muted)]'}>
                {item.index}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </motion.nav>

      {/* Dedicated Mobile & Tablet Full-Screen Navigation Experience */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[var(--theme-bg)]/98 px-6 pb-8 pt-6 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b border-[var(--theme-border)] pb-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onGoHome();
                }}
                className="font-display text-sm font-bold tracking-[0.18em] text-[var(--theme-ink)]"
              >
                MANVI JAIN
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[var(--theme-border)] text-[var(--theme-ink)] transition-colors hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-auto flex flex-col divide-y divide-[var(--theme-border)] py-4">
              {PORTFOLIO_DATA.navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={prefersReduced ? false : { x: -24, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      delay: 0.05 + idx * 0.045,
                      duration: 0.35,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => handleSelect(item.id)}
                    className="group flex min-h-[60px] items-center justify-between py-3 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-muted)]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <div>
                        <span
                          className={`block font-display text-2xl font-semibold tracking-[-0.02em] transition-colors sm:text-3xl ${
                            isActive
                              ? 'text-[var(--theme-accent)]'
                              : 'text-[var(--theme-ink)] group-hover:text-[var(--theme-accent)]'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-[var(--theme-muted)]">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[var(--theme-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--theme-accent)]" />
                  </motion.button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--theme-border)] pt-5 text-xs text-[var(--theme-muted)]">
              <span>{PORTFOLIO_DATA.personal.location}</span>
              <a
                href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                className="font-mono text-[11px] text-[var(--theme-accent)] underline-offset-4 hover:underline"
              >
                {PORTFOLIO_DATA.contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
