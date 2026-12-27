import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';

interface QuestionCard {
  id: string;
  index: string;
  topic: string;
  question: string;
  perspective: string;
}

const QUESTION_CARDS: QuestionCard[] = [
  {
    id: 'q1',
    index: '01',
    topic: 'AI & Workflows',
    question:
      'Which everyday friction quietly wastes hours — and how can AI remove it without getting in the way?',
    perspective:
      'That curiosity drives projects like Ordexa and Clivio: solving practical bottlenecks before chasing hype.',
  },
  {
    id: 'q2',
    index: '02',
    topic: 'Brand & People',
    question:
      'Why do some ideas stick in memory instantly while others disappear after one scroll?',
    perspective:
      'Strong brands combine honest human insight with unmistakable voice, rhythm, and visual restraint.',
  },
  {
    id: 'q3',
    index: '03',
    topic: 'Research',
    question:
      'What are people actually trying to solve beneath what they first ask for?',
    perspective:
      'Good research listens past surface symptoms so creativity points directly at real impact.',
  },
  {
    id: 'q4',
    index: '04',
    topic: 'On-Ground Execution',
    question:
      'How do you keep energy calm and welcoming when a live crowd moves fast?',
    perspective:
      'Managing stalls and event zones taught me clarity, quick thinking, and reading people in real time.',
  },
  {
    id: 'q5',
    index: '05',
    topic: 'Next Chapter',
    question:
      'What happens when Computer Science & AI meet marketing curiosity and creative ambition?',
    perspective:
      'That intersection is where I am building, learning, and experimenting throughout 2026–2030.',
  },
];

export function QuestionDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const nextCard = () => {
    setActiveIndex((prev) => (prev + 1) % QUESTION_CARDS.length);
  };

  const resetDeck = () => {
    setActiveIndex(0);
  };

  const current = QUESTION_CARDS[activeIndex];

  return (
    <section
      aria-label="Interactive question deck"
      className="relative overflow-x-clip border-t py-20 md:py-28"
      style={{
        backgroundColor: 'var(--theme-bg)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left Narrative Prompt */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <p
            className="font-mono text-[11px] uppercase tracking-[0.22em]"
            style={{ color: 'var(--theme-accent)' }}
          >
            Interactive Lens
          </p>
          <h2
            className="font-poster text-[clamp(2.6rem,5.4vw,4.8rem)] font-black uppercase leading-[0.88] tracking-[-0.015em]"
            style={{ color: 'var(--theme-ink)' }}
          >
            Ask Better{' '}
            <span style={{ color: 'var(--theme-accent)' }}>Questions</span>
          </h2>
          <p
            className="max-w-md text-[15px] leading-[1.72]"
            style={{ color: 'var(--theme-muted)' }}
          >
            Good innovation starts with curiosity. Flip through the five
            questions that shape how I research, build, and think about brands.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={nextCard}
              className="group inline-flex h-12 items-center gap-2.5 px-6 text-xs font-semibold uppercase tracking-[0.14em] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--theme-accent)',
                color: 'var(--theme-accent-ink)',
              }}
            >
              <span>Next Question</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={resetDeck}
              className="inline-flex h-12 items-center gap-2 border px-5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
              style={{
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-ink)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Start Over</span>
            </button>
          </div>
        </div>

        {/* Right Interactive Stacked Card Stage */}
        <div className="relative flex min-h-[340px] items-center justify-center sm:min-h-[360px] lg:col-span-7">
          {/* Tactile stacked shadow cards underneath */}
          <div
            aria-hidden="true"
            className="absolute inset-x-4 bottom-0 top-6 border transition-transform duration-500 sm:inset-x-10"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
              transform: 'rotate(3deg) translate(10px, 8px)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-2 bottom-2 top-3 border transition-transform duration-500 sm:inset-x-6"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border)',
              transform: 'rotate(-2deg) translate(-6px, 4px)',
            }}
          />

          <AnimatePresence mode="wait">
            <motion.button
              key={current.id}
              type="button"
              onClick={nextCard}
              drag={prefersReduced ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.28}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 70) {
                  nextCard();
                }
              }}
              data-cursor-label="Swipe"
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 24, rotate: 2, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: -75, rotate: -7, scale: 0.94 }
              }
              whileDrag={{ scale: 1.02, rotate: -2 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex min-h-[300px] w-full flex-col justify-between gap-8 border p-7 text-left transition-colors sm:p-10"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-accent)',
              }}
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
                <span style={{ color: 'var(--theme-accent)' }}>
                  {current.index} / 0{QUESTION_CARDS.length}
                </span>
                <span style={{ color: 'var(--theme-muted)' }}>
                  {current.topic}
                </span>
              </div>

              <h3
                className="font-display text-[clamp(1.35rem,2.4vw,2rem)] font-semibold leading-[1.25] tracking-[-0.02em]"
                style={{ color: 'var(--theme-ink)' }}
              >
                &ldquo;{current.question}&rdquo;
              </h3>

              <div
                className="flex items-end justify-between gap-4 border-t pt-5"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <p
                  className="max-w-lg text-sm leading-relaxed"
                  style={{ color: 'var(--theme-muted)' }}
                >
                  {current.perspective}
                </p>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.18em] whitespace-nowrap shrink-0"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  Tap to flip →
                </span>
              </div>
            </motion.button>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
