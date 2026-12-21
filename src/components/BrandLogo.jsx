import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Displays the user's exact official ARTIKEL INOX® logo artwork inside a crisp white badge
 * so every exact sampled color (#208088, #285050, #808080) renders pixel-perfect.
 */
export function BrandLogo({ to = '/', compact = false }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center focus:outline-none"
      aria-label="ARTIKEL INOX — makes everything better"
    >
      <div
        className={`flex items-center justify-center rounded-xl border border-steel-300/60 bg-white shadow-md transition-all duration-200 group-hover:border-copper-500 ${
          compact ? 'px-2 py-1' : 'px-3 py-1.5'
        }`}
      >
        <img
          src="/artikel-logo.png"
          alt="ARTIKEL INOX — makes everything better"
          className={compact ? 'h-8 w-auto object-contain' : 'h-9 w-auto object-contain sm:h-10'}
        />
      </div>
    </Link>
  );
}
