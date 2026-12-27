import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 1650);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(completeTimer);
    };
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[var(--theme-bg)] px-6 py-8 md:px-12 md:py-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[var(--theme-muted)]">
            <span>PORTFOLIO</span>
            <span>INDIA</span>
          </div>

          <div className="overflow-hidden py-2">
            <motion.div
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-baseline justify-center gap-x-5 text-center"
            >
              <span className="font-display text-[clamp(3rem,10vw,8.5rem)] font-extrabold leading-none tracking-[-0.04em] text-chrome">
                MANVI
              </span>
              <span className="font-serif text-[clamp(3rem,10vw,8.5rem)] font-light italic leading-none tracking-[-0.02em] text-[var(--theme-accent)]">
                Jain
              </span>
            </motion.div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="h-[1px] w-full overflow-hidden bg-zinc-800">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[var(--theme-accent)]"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[var(--theme-muted)]">
              <span>AI · Research · Marketing · Branding</span>
              <span className="font-mono tabular-nums text-[var(--theme-ink)]">2026</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
