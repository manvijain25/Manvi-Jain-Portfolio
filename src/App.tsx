import { useCallback, useEffect, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { PORTFOLIO_DATA, type SectionId } from './data/portfolioData';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { FloatingNav } from './components/FloatingNav';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { HeroSection } from './components/HeroSection';
import { ScrollVelocityBand } from './components/ScrollVelocityBand';
import { AboutSection } from './components/AboutSection';
import { QuestionDeck } from './components/QuestionDeck';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { InterestsSection } from './components/InterestsSection';
import { EducationSection } from './components/EducationSection';
import { CurrentlySection } from './components/CurrentlySection';
import { NotesSection } from './components/NotesSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeChapter, setActiveChapter] = useState<SectionId | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const openChapter = useCallback((id: SectionId) => {
    setActiveChapter(id);
  }, []);

  const closeChapter = useCallback(() => {
    setActiveChapter(null);
  }, []);

  const currentNavIndex = activeChapter
    ? PORTFOLIO_DATA.navItems.findIndex((item) => item.id === activeChapter)
    : -1;

  const currentNavMeta =
    currentNavIndex >= 0 ? PORTFOLIO_DATA.navItems[currentNavIndex] : null;

  const goPrevChapter = useCallback(() => {
    if (currentNavIndex < 0) return;
    const prevIdx =
      (currentNavIndex - 1 + PORTFOLIO_DATA.navItems.length) %
      PORTFOLIO_DATA.navItems.length;
    setActiveChapter(PORTFOLIO_DATA.navItems[prevIdx].id);
  }, [currentNavIndex]);

  const goNextChapter = useCallback(() => {
    if (currentNavIndex < 0) return;
    const nextIdx = (currentNavIndex + 1) % PORTFOLIO_DATA.navItems.length;
    setActiveChapter(PORTFOLIO_DATA.navItems[nextIdx].id);
  }, [currentNavIndex]);

  useEffect(() => {
    if (!activeChapter) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeChapter();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeChapter, closeChapter]);

  const renderChapterContent = (id: SectionId) => {
    switch (id) {
      case 'about':
        return (
          <>
            <AboutSection standalone onNavigate={openChapter} />
            <QuestionDeck />
          </>
        );
      case 'projects':
        return <ProjectsSection standalone />;
      case 'experience':
        return <ExperienceSection standalone />;
      case 'skills':
        return (
          <>
            <SkillsSection standalone />
            <InterestsSection />
          </>
        );
      case 'education':
        return <EducationSection standalone />;
      case 'contact':
        return <ContactSection standalone />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-screen transition-colors duration-500"
        style={{
          backgroundColor: 'var(--theme-bg)',
          color: 'var(--theme-ink)',
        }}
      >
        {/* Subtle Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: smoothProgress,
            transformOrigin: '0% 50%',
            backgroundColor: 'var(--theme-accent)',
          }}
          className="fixed left-0 right-0 top-0 z-[110] h-[2px]"
        />

        {/* Tactile Analog Grain Texture Overlay */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[100] opacity-[0.04]"
        />

        {/* Desktop Interactive Custom Cursor */}
        <CustomCursor />

        {/* Fast Cinematic Opening Preloader */}
        {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

        {/* Navigation Chrome */}
        <FloatingNav
          activeSection={activeChapter}
          onSelectSection={openChapter}
          onGoHome={closeChapter}
        />

        {/* Live 3-Mode Studio Mood Switcher */}
        <ThemeSwitcher />

        {/* Primary Continuous Scroll Experience */}
        <motion.main
          animate={
            activeChapter && !prefersReduced
              ? {
                  scale: 0.94,
                  opacity: 0.25,
                  filter: 'blur(8px)',
                }
              : {
                  scale: 1,
                  opacity: 1,
                  filter: 'blur(0px)',
                }
          }
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden={Boolean(activeChapter)}
          className="origin-center will-change-transform"
        >
          <HeroSection onNavigate={openChapter} />
          <ScrollVelocityBand />
          <AboutSection onNavigate={openChapter} />
          <QuestionDeck />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <CurrentlySection />
          <SkillsSection />
          <NotesSection />
          <InterestsSection />
          <ContactSection />
        </motion.main>

        {/* Full-Screen Zoomed Chapter Overlay */}
        <AnimatePresence mode="wait">
          {activeChapter && currentNavMeta && (
            <motion.div
              key={activeChapter}
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.07, y: 28, filter: 'blur(10px)' }
              }
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95, y: 20, filter: 'blur(10px)' }
              }
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-[55] overflow-y-auto"
              style={{ backgroundColor: 'var(--theme-bg)' }}
              role="dialog"
              aria-modal="true"
              aria-label={`${currentNavMeta.index} ${currentNavMeta.label}`}
            >
              {/* Sticky Chapter Return Bar */}
              <div
                className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b px-5 backdrop-blur-xl md:h-16 md:px-10"
                style={{
                  backgroundColor:
                    'color-mix(in srgb, var(--theme-bg) 92%, transparent)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <button
                  type="button"
                  onClick={closeChapter}
                  data-cursor-label="Home"
                  className="inline-flex h-10 items-center gap-2 font-mono text-[11px] tracking-[0.16em] transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>BACK TO HOME</span>
                </button>

                <span
                  className="hidden font-mono text-[11px] tracking-[0.2em] sm:inline"
                  style={{ color: 'var(--theme-muted)' }}
                >
                  {currentNavMeta.index} — {currentNavMeta.label}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={goPrevChapter}
                    aria-label="Previous chapter"
                    className="inline-flex h-10 w-10 items-center justify-center border transition-colors"
                    style={{
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-ink)',
                    }}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNextChapter}
                    aria-label="Next chapter"
                    className="inline-flex h-10 w-10 items-center justify-center border transition-colors"
                    style={{
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-ink)',
                    }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="min-h-[calc(100vh-4rem)] pb-20">
                {renderChapterContent(activeChapter)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
