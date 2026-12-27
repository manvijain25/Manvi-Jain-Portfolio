import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'pointer' | 'project' | 'text';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateAvailability = () => {
      const shouldEnable = finePointerQuery.matches && !reducedMotionQuery.matches;
      setEnabled(shouldEnable);
      document.body.classList.toggle('has-custom-cursor', shouldEnable);
    };

    updateAvailability();
    finePointerQuery.addEventListener('change', updateAvailability);
    reducedMotionQuery.addEventListener('change', updateAvailability);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      finePointerQuery.removeEventListener('change', updateAvailability);
      reducedMotionQuery.removeEventListener('change', updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode('default');
        setLabel('');
        return;
      }

      const projectEl = target.closest('[data-cursor="project"]') as HTMLElement | null;
      if (projectEl) {
        setMode('project');
        setLabel(projectEl.dataset.cursorLabel || 'View');
        return;
      }

      const labeledEl = target.closest('[data-cursor-label]') as HTMLElement | null;
      if (labeledEl) {
        setMode('pointer');
        setLabel(labeledEl.dataset.cursorLabel || '');
        return;
      }

      if (target.closest('input, textarea')) {
        setMode('text');
        setLabel('');
        return;
      }

      if (target.closest('a, button, [role="button"], summary')) {
        setMode('pointer');
        setLabel('');
        return;
      }

      setMode('default');
      setLabel('');
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isProject = mode === 'project';
  const isPointer = mode === 'pointer';
  const isText = mode === 'text';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
    >
      {/* Crisp center dot */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? (isProject || isText ? 0 : 1) : 0,
          scale: pressed ? 0.6 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-[var(--theme-accent)]"
      />

      {/* Interactive trailing ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isProject ? 84 : isPointer ? 44 : isText ? 4 : 32,
          height: isProject ? 84 : isPointer ? 44 : isText ? 26 : 32,
          scale: pressed ? 0.88 : 1,
          backgroundColor: isProject
            ? 'var(--theme-accent)'
            : isPointer
              ? 'color-mix(in srgb, var(--theme-accent) 18%, transparent)'
              : 'rgba(244, 244, 245, 0)',
          borderColor: isProject
            ? 'var(--theme-accent)'
            : isPointer
              ? 'var(--theme-accent)'
              : isText
                ? 'var(--theme-accent)'
                : 'color-mix(in srgb, var(--theme-ink) 40%, transparent)',
          borderRadius: isText ? '2px' : '9999px',
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center border"
      >
        {isProject && (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="font-mono text-[11px] font-medium uppercase tracking-widest text-[var(--theme-accent-ink)]"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
