import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface PortraitFrameProps {
  compact?: boolean;
  onExploreClick?: () => void;
}

export function PortraitFrame({ compact = false, onExploreClick }: PortraitFrameProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 22 });

  const innerX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const innerY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1100,
            }
      }
      className={`group relative w-full ${compact ? 'aspect-[4/5]' : 'aspect-[4/5] lg:aspect-[5/6]'} overflow-hidden border border-[#26262E] bg-[#151110]`}
    >
      {/* Subtle ambient light washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(255, 59, 47,0.16),transparent_48%),radial-gradient(circle_at_15%_82%,rgba(223, 185, 117,0.14),transparent_46%)]"
      />

      {/* Editorial fine hairline frame ticks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-white/[0.08]" />
      <span aria-hidden="true" className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-[#FF3B2F]" />
      <span aria-hidden="true" className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-[#FF3B2F]" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-[#FF3B2F]" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-[#FF3B2F]" />

      {/* Actual portrait image */}
      {!imageFailed && (
        <>
          <motion.img
            src={PORTFOLIO_DATA.personal.portraitPath}
            alt="Editorial portrait of Manvi Jain"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            style={prefersReduced ? undefined : { x: innerX, y: innerY, scale: 1.07 }}
            className="relative z-10 h-full w-full object-cover object-[50%_18%] contrast-[1.04] saturate-[0.94] transition-all duration-700 group-hover:saturate-[1.06]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0D0A0A]/80 via-transparent to-[#0D0A0A]/15"
          />
          <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between p-6 md:p-7">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#FF3B2F]">
                {PORTFOLIO_DATA.personal.location}
              </p>
              <p className="mt-1 font-serif text-lg italic text-[#F4EEE5]">
                Manvi Jain
              </p>
            </div>
            {onExploreClick && (
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-100 transition-colors hover:text-[#FF3B2F] whitespace-nowrap shrink-0"
              >
                <span>About</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </>
      )}

      {/* Museum-grade typographic portrait placeholder (shown when /images/manvi-portrait.png is not yet added) */}
      {imageFailed && (
        <motion.div
          style={prefersReduced ? undefined : { x: innerX, y: innerY }}
          className="relative z-10 flex h-full w-full flex-col justify-between p-7 md:p-9"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400">
              PORTRAIT PLATE
            </span>
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#FF3B2F]">
              00 / MJ
            </span>
          </div>

          <div className="relative flex flex-1 flex-col items-center justify-center py-6">
            {/* Sculptural SVG geometric monogram artwork */}
            <svg
              viewBox="0 0 280 280"
              className="h-44 w-44 text-white/20 transition-transform duration-700 group-hover:scale-105 md:h-56 md:w-56"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="140" cy="140" r="118" stroke="currentColor" strokeWidth="0.8" />
              <circle
                cx="140"
                cy="140"
                r="92"
                stroke="#FF3B2F"
                strokeOpacity="0.55"
                strokeWidth="0.9"
                strokeDasharray="4 8"
              />
              <ellipse
                cx="140"
                cy="140"
                rx="118"
                ry="44"
                stroke="currentColor"
                strokeOpacity="0.6"
                strokeWidth="0.8"
                transform="rotate(-24 140 140)"
              />
              <line x1="140" y1="10" x2="140" y2="270" stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.7" />
              <line x1="10" y1="140" x2="270" y2="140" stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.7" />
              <circle cx="222" cy="96" r="4" fill="#DFB975" />
              <circle cx="58" cy="184" r="3" fill="#FF3B2F" />
            </svg>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-serif text-6xl font-light italic tracking-[-0.04em] text-chrome md:text-7xl">
                MJ
              </span>
              <span className="mt-2 font-mono text-[10px] tracking-[0.26em] text-zinc-400">
                EDITORIAL FRAME
              </span>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-zinc-100">Manvi Jain</p>
                <p className="mt-1 font-mono text-[11px] text-zinc-400">
                  Awaiting asset: <span className="text-[#FF3B2F]">/images/manvi-portrait.png</span>
                </p>
              </div>
              {onExploreClick && (
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 transition-colors hover:text-[#FF3B2F] whitespace-nowrap shrink-0"
                >
                  <span>About</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
