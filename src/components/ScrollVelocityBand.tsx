import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export function ScrollVelocityBand() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const leftTrackX = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const rightTrackX = useTransform(scrollYProgress, [0, 1], ['-16%', '2%']);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden border-y py-8 md:py-12"
      style={{
        backgroundColor: 'var(--theme-bg)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <motion.div
        style={prefersReduced ? undefined : { x: leftTrackX }}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {[0, 1, 2].map((dup) => (
          <div key={dup} className="flex items-center">
            <span
              className="font-poster px-6 text-[clamp(2.8rem,7vw,6.4rem)] font-black uppercase leading-[0.88] tracking-[0.01em] md:px-10"
              style={{ color: 'var(--theme-ink)' }}
            >
              Curious Mind
            </span>
            <span
              className="text-2xl md:text-3xl"
              style={{ color: 'var(--theme-accent)' }}
            >
              ✦
            </span>
            <span className="font-poster text-chrome-outline px-6 text-[clamp(2.8rem,7vw,6.4rem)] font-black uppercase leading-[0.88] tracking-[0.01em] md:px-10">
              Ask Better Questions
            </span>
            <span
              className="text-2xl md:text-3xl"
              style={{ color: 'var(--theme-accent-alt)' }}
            >
              /
            </span>
          </div>
        ))}
      </motion.div>

      <motion.div
        style={prefersReduced ? undefined : { x: rightTrackX }}
        className="mt-3 flex w-max items-center whitespace-nowrap will-change-transform md:mt-4"
      >
        {[0, 1, 2].map((dup) => (
          <div key={dup} className="flex items-center">
            <span
              className="font-poster px-6 text-[clamp(2.8rem,7vw,6.4rem)] font-black uppercase leading-[0.88] tracking-[0.01em] md:px-10"
              style={{ color: 'var(--theme-accent)' }}
            >
              Real Impact
            </span>
            <span
              className="text-2xl md:text-3xl"
              style={{ color: 'var(--theme-ink)' }}
            >
              ·
            </span>
            <span
              className="font-poster px-6 text-[clamp(2.8rem,7vw,6.4rem)] font-black uppercase leading-[0.88] tracking-[0.01em] md:px-10"
              style={{ color: 'var(--theme-accent-alt)' }}
            >
              AI · Research · Brand
            </span>
            <span
              className="text-2xl md:text-3xl"
              style={{ color: 'var(--theme-accent)' }}
            >
              ✦
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
