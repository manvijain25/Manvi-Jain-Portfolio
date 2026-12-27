import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  standalone?: boolean;
}

function ProjectPreviewVisual({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--theme-surface)]">
      {!imgError ? (
        <motion.img
          src={project.image}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center p-8 text-center"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${project.accentColor}28, transparent 60%), var(--theme-surface)`,
          }}
        >
          <span className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--theme-ink)]">
            {project.title}
          </span>
        </div>
      )}

      {/* Subtle contrast scrim for top-corner legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30"
      />

      {/* Kinetic bespoke motion overlay unique to each project */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          {project.id === 'ordexa' && (
            <motion.div
              animate={{ y: ['-100%', '140%'] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'linear' }}
              className="h-[1px] w-full bg-[var(--theme-accent)]/85 shadow-[0_0_24px_var(--theme-accent)]"
            />
          )}
          {project.id === 'clivio' && (
            <div className="flex h-full w-full items-end justify-center gap-1.5 pb-6">
              {[0.3, 0.7, 0.45, 0.9, 0.6, 0.35, 0.8].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ scaleY: [0.3, 1, 0.45] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.1 + i * 0.12,
                    ease: 'easeInOut',
                  }}
                  style={{ height: `${h * 46}px`, transformOrigin: 'bottom' }}
                  className="w-[3px] bg-[var(--theme-accent-alt)]/90"
                />
              ))}
            </div>
          )}
          {project.id === 'jain-real-estate' && (
            <motion.div
              animate={{ x: ['-40%', '140%'] }}
              transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
              className="h-full w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
            />
          )}
        </div>
      )}

      {/* Corner editorial index */}
      <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#F6F2EA]">
        <span>{project.index}</span>
        <span aria-hidden="true" className="opacity-60">
          /
        </span>
        <span>{project.status}</span>
      </div>
    </div>
  );
}

export function ProjectsSection({ standalone = false }: ProjectsSectionProps) {
  const prefersReduced = useReducedMotion();

  const scrollToProject = (id: string) => {
    const el = document.getElementById(`project-${id}`);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <section
      id="section-projects"
      className={`relative overflow-x-clip bg-[var(--theme-bg)] ${
        standalone
          ? 'min-h-screen pb-24 pt-24 md:pt-28'
          : 'border-t border-[var(--theme-border)] py-24 md:py-36'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Section Heading & Quick Jump Index */}
        <div className="mb-14 flex flex-col gap-6 border-b border-[var(--theme-border)] pb-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[var(--theme-accent)]">
              02. PROJECTS
            </p>
            <h2 className="mt-3 font-poster text-[clamp(2.8rem,5.8vw,5.2rem)] font-black uppercase leading-[0.9] tracking-[-0.015em] text-[var(--theme-ink)]">
              Selected{' '}
              <span className="text-[var(--theme-accent)]">Experiments</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {PORTFOLIO_DATA.projects.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToProject(p.id)}
                className="group inline-flex items-baseline gap-1.5 font-mono text-[11px] tracking-[0.14em] text-[var(--theme-muted)] transition-colors hover:text-[var(--theme-accent)] whitespace-nowrap shrink-0"
              >
                <span className="text-[var(--theme-accent)]">{p.index}</span>
                <span>{p.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Project Showcase (direct overview — no case study button) */}
        <div className="flex flex-col gap-20 md:gap-28">
          {PORTFOLIO_DATA.projects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const accentText =
              project.statusTone === 'lime'
                ? 'text-[var(--theme-accent)]'
                : project.statusTone === 'ember'
                  ? 'text-[var(--theme-accent-alt)]'
                  : 'text-[var(--theme-ink)]';

            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="group grid grid-cols-1 items-stretch gap-8 border-b border-[var(--theme-border)] pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                {/* Animated Visual Plate (links directly to live site when available) */}
                <div
                  className={`overflow-hidden border border-[var(--theme-border)] transition-colors group-hover:border-[var(--theme-accent)]/60 lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="project"
                      data-cursor-label="Visit"
                      aria-label={`Visit live website for ${project.title}`}
                      className="block w-full"
                    >
                      <ProjectPreviewVisual project={project} />
                    </a>
                  ) : (
                    <ProjectPreviewVisual project={project} />
                  )}
                </div>

                {/* Full Project Narrative Column */}
                <div
                  className={`flex flex-col justify-between gap-8 lg:col-span-5 ${
                    isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em]">
                      <span className={accentText}>{project.status}</span>
                      {project.technologies && project.technologies.length > 0 && (
                        <>
                          <span aria-hidden="true" className="text-[var(--theme-muted)]">
                            ·
                          </span>
                          <span className="text-[var(--theme-muted)]">
                            {project.technologies.join(' / ')}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-poster text-[clamp(2.4rem,4.4vw,4rem)] font-black uppercase leading-[0.9] tracking-[-0.015em] text-[var(--theme-ink)]">
                      {project.title}
                    </h3>

                    <p className="text-base font-medium text-[var(--theme-accent-alt)]">
                      {project.tagline}
                    </p>

                    <p className="text-[15px] leading-[1.72] text-[var(--theme-ink)]/90">
                      {project.description}
                    </p>

                    <div className="mt-2 border-t border-[var(--theme-border)] pt-4">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--theme-muted)]">
                        PROBLEM TO SOLVE
                      </span>
                      <p className="mt-1.5 text-sm leading-[1.68] text-[var(--theme-muted)]">
                        {project.problem}
                      </p>
                    </div>

                    {project.highlights && (
                      <ul className="mt-1 space-y-2 text-sm text-[var(--theme-ink)]/85">
                        {project.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--theme-accent)]"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {project.note && (
                      <p className="pt-1 text-xs leading-relaxed text-[var(--theme-muted)]">
                        {project.note}
                      </p>
                    )}
                  </div>

                  {/* Direct Live Link & Optional GitHub Link */}
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="flex flex-wrap items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center gap-2 bg-[var(--theme-accent)] px-6 text-xs font-semibold text-[var(--theme-accent-ink)] transition-colors hover:bg-[var(--theme-accent-hover)] whitespace-nowrap shrink-0"
                        >
                          <span>Live Website</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center gap-2 border border-[var(--theme-border)] px-5 text-xs font-medium text-[var(--theme-ink)] transition-colors hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] whitespace-nowrap shrink-0"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
