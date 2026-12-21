import React, { useEffect, useState } from 'react';
import { BRAND } from '../data/siteData';

export function LoadingScreen({ ready = false }) {
  const [progress, setProgress] = useState(12);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (ready) return 100;
        if (prev >= 90) return prev;
        return prev + Math.max(4, Math.round((92 - prev) * 0.2));
      });
    }, 80);

    return () => clearInterval(interval);
  }, [ready]);

  useEffect(() => {
    if (ready) {
      setProgress(100);
      const t = setTimeout(() => setHidden(true), 420);
      return () => clearTimeout(t);
    }
    const failsafe = setTimeout(() => setHidden(true), 1200);
    return () => clearTimeout(failsafe);
  }, [ready]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal-950 transition-opacity duration-500 ${
        progress === 100 && ready ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading ARTIKEL INOX experience"
    >
      <div className="pointer-events-none absolute inset-0 bg-steel-grid bg-[size:48px_48px] opacity-40" />
      <div className="relative flex w-full max-w-xs flex-col items-center px-6 text-center">
        <div className="mb-6 rounded-2xl border border-copper-500/40 bg-white px-6 py-4 shadow-[0_0_50px_rgba(32,128,136,0.35)]">
          <img
            src="/artikel-logo.png"
            alt="ARTIKEL INOX"
            className="h-14 w-auto object-contain"
          />
        </div>

        <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-charcoal-700">
          <div
            className="h-full bg-gradient-to-r from-charcoal-700 via-steel-300 to-copper-500 transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-3 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-widest text-steel-400">
          <span>{BRAND.group}</span>
          <span className="font-semibold text-copper-300">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
