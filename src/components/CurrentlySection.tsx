import { PORTFOLIO_DATA } from '../data/portfolioData';

export function CurrentlySection() {
  return (
    <section
      aria-label="Currently Exploring"
      className="border-t py-14 md:py-16"
      style={{
        backgroundColor: 'var(--theme-surface)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-8 flex items-center justify-between gap-4">
          <p
            className="font-mono text-[11px] uppercase tracking-[0.22em]"
            style={{ color: 'var(--theme-accent)' }}
          >
            Currently Exploring
          </p>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.18em]"
            style={{ color: 'var(--theme-muted)' }}
          >
            2026 Snapshot
          </span>
        </div>

        <div
          className="grid grid-cols-1 gap-0 border-t sm:grid-cols-2 lg:grid-cols-4"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          {PORTFOLIO_DATA.currentlyExploring.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-2 border-b py-6 sm:pr-6 lg:border-b-0 lg:px-6 lg:first:pl-0 lg:last:pr-0 lg:[&:not(:last-child)]:border-r"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <span
                className="font-mono text-[10px] uppercase tracking-[0.2em]"
                style={{ color: 'var(--theme-accent-alt)' }}
              >
                {item.label}
              </span>
              <p
                className="text-sm font-medium leading-relaxed"
                style={{ color: 'var(--theme-ink)' }}
              >
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
