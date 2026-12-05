import { useEffect, useState } from 'react';

/**
 * Renders subtle ambient radial glows, an architectural fading grid, and a
 * GPU-friendly desktop pointer spotlight respecting reduced-motion preferences.
 */
export function SpotlightBackground() {
  const [coords, setCoords] = useState({ x: -1000, y: -1000 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    setEnabled(true);
    let rafId = null;

    const handleMove = (event) => {
      const { clientX, clientY } = event;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setCoords({ x: clientX, y: clientY });
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark bg-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_55%,transparent_100%)]" />

      {/* Ambient electric blue & indigo glows */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[540px] w-[820px] rounded-full bg-electric-500/12 dark:bg-electric-500/15 blur-[130px]" />
      <div className="absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full bg-indigoGlow-500/10 dark:bg-indigoGlow-500/12 blur-[120px]" />
      <div className="absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-blue-500/10 dark:bg-blue-500/10 blur-[120px]" />

      {/* Desktop pointer spotlight */}
      {enabled ? (
        <div
          className="fixed inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${coords.x}px ${coords.y}px, rgba(59, 130, 246, 0.08), transparent 65%)`
          }}
        />
      ) : null}
    </div>
  );
}
