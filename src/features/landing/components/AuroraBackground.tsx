import React, { useEffect, useRef } from 'react';

/**
 * AuroraBackground — a calm, smooth, GPU-light global backdrop for SotuvchiAI.
 *
 * Pure CSS: a few large, softly-blurred cyan light fields that drift slowly
 * and lean gently toward the cursor. No WebGL, no per-frame render loop —
 * only compositor-friendly transforms, so it stays buttery smooth everywhere.
 */
export const AuroraBackground: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;

    const apply = () => {
      raf = 0;
      el.style.setProperty('--mx', tx.toFixed(3));
      el.style.setProperty('--my', ty.toFixed(3));
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(apply); // at most one write per frame
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="aurora-bg" aria-hidden="true">
      <div className="aurora-layer aurora-layer--a">
        <div className="aurora-blob aurora-blob--1" />
      </div>
      <div className="aurora-layer aurora-layer--b">
        <div className="aurora-blob aurora-blob--2" />
      </div>
      <div className="aurora-layer aurora-layer--c">
        <div className="aurora-blob aurora-blob--3" />
      </div>
      <div className="aurora-noise" />
      <div className="aurora-vignette" />
    </div>
  );
};
