import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_DATA, type SkillGroup } from '../data/portfolioData';

interface SkillsSectionProps {
  standalone?: boolean;
}

type SkillFilter = 'all' | SkillGroup['id'];

const FILTER_OPTIONS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'technical', label: 'Technical' },
  { id: 'professional', label: 'Professional' },
  { id: 'tools', label: 'Tools' },
];

export function SkillsSection({ standalone = false }: SkillsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const visibleGroups =
    activeFilter === 'all'
      ? PORTFOLIO_DATA.skillGroups
      : PORTFOLIO_DATA.skillGroups.filter((g) => g.id === activeFilter);

  const getAccentHex = (accent: SkillGroup['accent']) =>
    accent === 'lime'
      ? 'var(--theme-accent)'
      : accent === 'ember'
        ? 'var(--theme-accent-alt)'
        : 'var(--theme-ink)';

  return (
    <section
      id="section-skills"
      className={`relative overflow-x-clip bg-[var(--theme-bg)] ${
        standalone
          ? 'min-h-screen pb-24 pt-24 md:pt-28'
          : 'border-t border-[var(--theme-border)] py-20 md:py-28'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header & Interactive Category Filter */}
        <div className="mb-12 flex flex-col gap-8 border-b border-[var(--theme-border)] pb-8 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--theme-accent)]">
              04. Skills
            </p>
            <h2 className="mt-2 font-poster text-[clamp(2.8rem,5.8vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.015em] text-[var(--theme-ink)]">
              Toolkit &amp;{' '}
              <span className="text-[var(--theme-accent)]">Capabilities</span>
            </h2>
          </div>

          {/* Functional Segmented Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 border border-[var(--theme-border)] bg-[var(--theme-surface)] p-1"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(opt.id)}
                  className={`relative px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[var(--theme-accent)] text-[var(--theme-accent-ink)]'
                      : 'text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rich Tactile Editorial Skill Matrix */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-6"
          >
            {visibleGroups.map((group, groupIdx) => {
              const accent = getAccentHex(group.accent);
              return (
                <div
                  key={group.id}
                  className="grid grid-cols-1 border border-[var(--theme-border)] bg-[var(--theme-surface)] lg:grid-cols-12"
                >
                  {/* Group Identity Column */}
                  <div className="flex flex-col justify-between gap-6 border-b border-[var(--theme-border)] p-7 lg:col-span-4 lg:border-b-0 lg:border-r lg:p-9">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="font-mono text-[11px] font-medium tabular-nums tracking-[0.18em]"
                          style={{ color: accent }}
                        >
                          0{groupIdx + 1}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5"
                          style={{ backgroundColor: accent }}
                        />
                      </div>

                      <h3 className="mt-4 font-poster text-[clamp(2rem,3vw,2.75rem)] font-black uppercase leading-none tracking-[0.01em] text-[var(--theme-ink)]">
                        {group.label}
                      </h3>
                      <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--theme-muted)]">
                        {group.description}
                      </p>
                    </div>

                    <div className="border-t border-[var(--theme-border)] pt-4 font-mono text-[11px] tabular-nums text-[var(--theme-muted)]">
                      <span>{group.items.length} listed</span>
                    </div>
                  </div>

                  {/* Structured Balanced Tile Grid (zero empty slots, zero fake percentages) */}
                  <div
                    className={`grid grid-cols-1 gap-[1px] bg-[var(--theme-border)] sm:grid-cols-2 lg:col-span-8 ${
                      group.id === 'tools' ? 'xl:grid-cols-2' : 'xl:grid-cols-3'
                    }`}
                  >
                    {group.items.map((skill, sIdx) => {
                      const isHovered = hoveredSkill === `${group.id}-${skill.name}`;
                      const spanWide =
                        (group.id === 'technical' && sIdx === 0);
                      return (
                        <motion.button
                          key={skill.name}
                          type="button"
                          onMouseEnter={() => setHoveredSkill(`${group.id}-${skill.name}`)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          onFocus={() => setHoveredSkill(`${group.id}-${skill.name}`)}
                          onBlur={() => setHoveredSkill(null)}
                          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.28,
                            delay: sIdx * 0.03,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={`group relative flex min-h-[120px] flex-col justify-between p-6 text-left transition-colors duration-200 ${
                            spanWide ? 'sm:col-span-2 xl:col-span-2' : ''
                          }`}
                          style={{
                            backgroundColor: isHovered
                              ? 'var(--theme-accent)'
                              : 'var(--theme-surface-elevated)',
                            color: isHovered
                              ? 'var(--theme-accent-ink)'
                              : 'var(--theme-ink)',
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className="font-mono text-[10px] tabular-nums tracking-[0.18em]"
                              style={{
                                color: isHovered
                                  ? 'var(--theme-accent-ink)'
                                  : 'var(--theme-muted)',
                                opacity: isHovered ? 0.85 : 1,
                              }}
                            >
                              0{sIdx + 1}
                            </span>
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 transition-transform duration-200 group-hover:scale-125"
                              style={{
                                backgroundColor: isHovered
                                  ? 'var(--theme-accent-ink)'
                                  : accent,
                              }}
                            />
                          </div>

                          <div className="pt-4">
                            <span className="block font-display text-lg font-semibold leading-tight tracking-[-0.015em] md:text-xl">
                              {skill.name}
                            </span>
                            {skill.qualifier && (
                              <span
                                className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em]"
                                style={{
                                  color: isHovered
                                    ? 'var(--theme-accent-ink)'
                                    : 'var(--theme-muted)',
                                  opacity: isHovered ? 0.9 : 1,
                                }}
                              >
                                {skill.qualifier}
                              </span>
                            )}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
