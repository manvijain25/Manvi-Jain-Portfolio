import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export type PaletteId = 'editorial' | 'vermilion' | 'cobalt';

const PALETTES: {
  id: PaletteId;
  label: string;
  swatch: string;
  bgPreview: string;
}[] = [
  {
    id: 'editorial',
    label: 'Warm Editorial',
    swatch: '#B84A39',
    bgPreview: '#FAF7F2',
  },
  {
    id: 'vermilion',
    label: 'Coral Noir',
    swatch: '#FF5238',
    bgPreview: '#0A090B',
  },
  {
    id: 'cobalt',
    label: 'Cobalt Gallery',
    swatch: '#0E22FF',
    bgPreview: '#D9DBD7',
  },
];

const STORAGE_KEY = 'manvi-palette-v2';

export function ThemeSwitcher() {
  const [palette, setPalette] = useState<PaletteId>('editorial');

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as PaletteId | null;
    if (saved && ['editorial', 'vermilion', 'cobalt'].includes(saved)) {
      setPalette(saved);
      document.documentElement.setAttribute('data-palette', saved);
    } else {
      document.documentElement.setAttribute('data-palette', 'editorial');
    }
  }, []);

  const handleSelect = (id: PaletteId) => {
    setPalette(id);
    document.documentElement.setAttribute('data-palette', id);
    window.localStorage.setItem(STORAGE_KEY, id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      role="group"
      aria-label="Color mood switcher"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 border p-1.5 backdrop-blur-xl xl:flex"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--theme-surface) 90%, transparent)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <span
        className="px-1 pt-0.5 text-center font-mono text-[8px] tracking-[0.2em]"
        style={{ color: 'var(--theme-muted)' }}
      >
        MOOD
      </span>
      {PALETTES.map((item) => {
        const active = palette === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelect(item.id)}
            title={item.label}
            aria-label={`Switch to ${item.label} theme`}
            aria-pressed={active}
            className="group relative flex h-8 w-8 items-center justify-center border transition-transform duration-200 hover:scale-105"
            style={{
              backgroundColor: item.bgPreview,
              borderColor: active ? item.swatch : 'var(--theme-border)',
            }}
          >
            <span
              className="block h-3 w-3 transition-transform duration-200 group-hover:scale-110"
              style={{ backgroundColor: item.swatch }}
            />
          </button>
        );
      })}
    </motion.div>
  );
}
