import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA, type SectionId } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

const NAME_REPEATS = [
  { text: 'MANVI JAIN', style: 'accent' },
  { text: 'MANVI JAIN', style: 'outline' },
  { text: 'MANVI JAIN', style: 'ink' },
  { text: 'MANVI JAIN', style: 'alt' },
] as const;

const HERO_WORDS = [
  { text: 'AI &', accent: true },
  { text: 'BRAND', accent: false },
  { text: 'CREATOR', accent: true },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(42);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22 });
  const smoothSpotX = useSpring(spotX, { stiffness: 90, damping: 26 });
  const smoothSpotY = useSpring(spotY, { stiffness: 90, damping: 26 });

  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const portraitShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const spotlightBg = useTransform(
    [smoothSpotX, smoothSpotY],
    ([x, y]) =>
      `radial-gradient(620px circle at ${x}% ${y}%, color-mix(in srgb, var(--theme-accent) 18%, transparent), transparent 65%)`
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const typeLiftY = useTransform(scrollYProgress, [0, 1], [0, -48]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mouseX.set(nx - 0.5);
    mouseY.set(ny - 0.5);
    spotX.set(nx * 100);
    spotY.set(ny * 100);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    spotX.set(50);
    spotY.set(42);
  };

  const scrollToAbout = () => {
    const el = document.getElementById('section-about');
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="section-hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip pt-14 md:pt-16"
      style={{
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-ink)',
      }}
    >
      {/* Editorial Full-Bleed Stage with Cursor-Reactive Spotlight */}
      <div className="relative mx-auto flex min-h-[calc(100vh-10.5rem)] w-full max-w-[1600px] flex-1 flex-col justify-between overflow-hidden px-5 pb-6 pt-5 md:px-10 md:pb-8 md:pt-7">
        {/* Live cursor-tracked subtle ambient spotlight */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 z-0"
          />
        )}

        {/* Fine architectural corner ticks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 z-0 editorial-grid opacity-35 md:inset-6"
        />

        {/* Top Poster Corner Metadata */}
        <div className="relative z-30 flex items-start justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <span
              className="font-poster text-xl font-black uppercase leading-none tracking-[0.04em] md:text-2xl"
              style={{ color: 'var(--theme-ink)' }}
            >
              MANVI JAIN
            </span>
            <span
              className="font-mono text-[10px] font-medium uppercase tracking-[0.2em]"
              style={{ color: 'var(--theme-accent)' }}
            >
              {PORTFOLIO_DATA.personal.location} · 2026
            </span>
          </div>

          <div className="hidden flex-col items-end text-right sm:flex">
            <span
              className="font-poster text-sm font-bold uppercase tracking-[0.1em] md:text-base"
              style={{ color: 'var(--theme-ink)' }}
            >
              {PORTFOLIO_DATA.personal.identity}
            </span>
            <span
              className="font-mono text-[10px] uppercase tracking-[0.16em]"
              style={{ color: 'var(--theme-muted)' }}
            >
              {PORTFOLIO_DATA.personal.availabilityLabel}
            </span>
          </div>
        </div>

        {/* Center 3-Column Editorial Stage */}
        <div className="relative z-20 my-auto grid grid-cols-1 items-center gap-8 py-6 md:grid-cols-12 md:gap-6">
          {/* Left Column — Clip-Mask Kinetic Word Stack */}
          <motion.div
            style={prefersReduced ? undefined : { y: typeLiftY }}
            className="order-2 flex flex-col items-start md:order-1 md:col-span-4"
          >
            {HERO_WORDS.map((word, idx) => (
              <div key={word.text} className="overflow-hidden">
                <motion.span
                  initial={prefersReduced ? false : { y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.78,
                    delay: 0.14 + idx * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-poster block text-[clamp(4.2rem,10vw,9.4rem)] font-black uppercase leading-[0.82] tracking-[-0.02em]"
                  style={{
                    color: word.accent ? 'var(--theme-accent)' : 'var(--theme-ink)',
                  }}
                >
                  {word.text}
                </motion.span>
              </div>
            ))}
          </motion.div>

          {/* Center Column — 3D Tilt Standing Side-Glance Portrait of Manvi Jain */}
          <motion.div
            style={
              prefersReduced
                ? undefined
                : {
                    x: portraitShiftX,
                    y: portraitShiftY,
                    rotateX: tiltRotateX,
                    rotateY: tiltRotateY,
                    scale: scrollScale,
                    transformPerspective: 1200,
                  }
            }
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-1 md:order-2 md:col-span-4 lg:col-span-5"
          >
            {/* Subtle rotating editorial accent star anchored off frame corner */}
            {!prefersReduced && (
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
                className="pointer-events-none absolute -right-5 -top-5 z-30 hidden h-12 w-12 md:block"
                style={{ color: 'var(--theme-accent)' }}
              >
                <path
                  d="M32 2L35 29L62 32L35 35L32 62L29 35L2 32L29 29L32 2Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </motion.svg>
            )}

            <div
              className="group relative mx-auto aspect-[3/4] w-full max-w-[440px] overflow-hidden border lg:max-w-[500px]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              {!imgError ? (
                <img
                  src={PORTFOLIO_DATA.personal.portraitPath}
                  alt="Side-glance editorial portrait of Manvi Jain in golden suit"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-[44%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center"
                  style={{ backgroundColor: 'var(--theme-surface)' }}
                >
                  <span className="font-poster text-4xl font-black uppercase">
                    Manvi Jain
                  </span>
                </div>
              )}

              {/* Subtle animated specular light sweep on hover */}
              {!prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ['-140%', '220%'] }}
                  transition={{
                    repeat: Infinity,
                    repeatDelay: 4.2,
                    duration: 1.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                />
              )}

              {/* Crisp minimal bottom caption strip (zero obstruction over face) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4EEE5]">
                <span>01 / Manvi Jain</span>
                <span>India</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Crisp Statement & Underlined Bold CTA */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="order-3 flex flex-col items-start gap-6 md:col-span-4 md:items-end md:text-right lg:col-span-3"
          >
            <p
              className="max-w-[290px] font-poster text-[clamp(1.45rem,2.3vw,2.15rem)] font-extrabold uppercase leading-[0.98] tracking-[0.02em] md:text-right"
              style={{ color: 'var(--theme-ink)' }}
            >
              I explore AI, research &amp; bold brand ideas that stand out and create real impact.
            </p>

            <MagneticButton
              onClick={() => onNavigate('projects')}
              cursorLabel="Explore"
              className="group relative inline-flex items-center gap-2 border-b-[4px] border-[var(--theme-accent)] pb-1 font-poster text-[clamp(1.6rem,2.8vw,2.4rem)] font-black uppercase leading-none tracking-[0.02em] text-[var(--theme-accent)] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </MagneticButton>

            <button
              type="button"
              onClick={scrollToAbout}
              aria-label="Scroll to About section"
              className="mt-2 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-opacity hover:opacity-75"
              style={{ color: 'var(--theme-muted)' }}
            >
              <span>Scroll Down</span>
              <motion.span
                animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                className="inline-flex"
                style={{ color: 'var(--theme-accent)' }}
              >
                <ArrowDown strokeWidth={2.2} className="h-4 w-4" />
              </motion.span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Continuous Infinite MANVI JAIN Marquee */}
      <div
        className="relative z-30 w-full"
        style={{ backgroundColor: 'var(--theme-surface)' }}
      >
        <div
          className="marquee-wrapper w-full overflow-hidden border-y py-4 md:py-5"
          style={{ borderColor: 'var(--theme-border)' }}
          aria-label="Manvi Jain"
        >
          <div className="flex w-max animate-marquee-slow items-center whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center">
                {NAME_REPEATS.map((item, idx) => (
                  <div key={`${dup}-${idx}`} className="flex items-center">
                    <span
                      className={`font-poster px-6 text-[clamp(2.4rem,5.4vw,4.8rem)] font-black uppercase leading-none tracking-[0.03em] md:px-10 ${
                        item.style === 'outline' ? 'text-chrome-outline' : ''
                      }`}
                      style={
                        item.style === 'accent'
                          ? { color: 'var(--theme-accent)' }
                          : item.style === 'ink'
                            ? { color: 'var(--theme-ink)' }
                            : item.style === 'alt'
                              ? { color: 'var(--theme-accent-alt)' }
                              : undefined
                      }
                    >
                      {item.text}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xl"
                      style={{ color: 'var(--theme-accent-alt)' }}
                    >
                      ✦
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Secondary Reverse Discipline Ticker */}
        <div
          className="marquee-wrapper w-full overflow-hidden border-b py-2.5"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div className="flex w-max animate-marquee-reverse items-center whitespace-nowrap">
            {[0, 1, 2, 3].map((dup) => (
              <div key={dup} className="flex items-center">
                {PORTFOLIO_DATA.personal.heroTickerWords.map((word, idx) => (
                  <div key={`${dup}-${idx}`} className="flex items-center">
                    <span
                      className="px-4 font-mono text-[11px] tracking-[0.26em] md:px-7"
                      style={{ color: 'var(--theme-muted)' }}
                    >
                      {word}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs"
                      style={{ color: 'var(--theme-accent)' }}
                    >
                      /
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
