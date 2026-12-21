import React, { useState } from 'react';

/**
 * Renders the photorealistic 3D studio product image for each of the 11 categories,
 * with a clean SVG blueprint fallback if an image ever fails to load.
 */
export function BlueprintGraphic({
  type = 'static',
  accent = '#208088',
  image = '',
  alt = 'ARTIKEL INOX commercial kitchen equipment',
  className = '',
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0D1C1C] ${className}`}>
        <img
          src={image}
          alt={alt}
          decoding="async"
          fetchPriority="auto"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Subtle bottom brand vignette & teal top rim glow */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#193333] via-[#193333]/35 to-transparent" />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: accent }}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#0D1C1C] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(32,128,136,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(32,128,136,0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <svg viewBox="0 0 220 128" className="relative h-full w-full p-4" fill="none">
        <rect x="26" y="42" width="168" height="12" rx="2" stroke="#C8C8C8" strokeWidth="1.6" />
        <rect x="28" y="30" width="164" height="12" stroke="#808080" strokeWidth="1.2" />
        <line x1="36" y1="54" x2="36" y2="112" stroke="#C8C8C8" strokeWidth="2.2" />
        <line x1="184" y1="54" x2="184" y2="112" stroke="#C8C8C8" strokeWidth="2.2" />
        <rect x="132" y="54" width="42" height="22" rx="2" stroke={accent} strokeWidth="1.6" />
        <text x="110" y="122" textAnchor="middle" fill="#808080" fontSize="9" fontFamily="monospace">
          {type.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}
