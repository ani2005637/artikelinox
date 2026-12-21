import React, { useMemo, useState } from 'react';
import { MapPin, Maximize2, X } from 'lucide-react';
import { INSTALLATIONS } from '../data/siteData';

export function InstallationsPage() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(INSTALLATIONS.map((i) => i.category)))],
    []
  );

  const filtered =
    category === 'All'
      ? INSTALLATIONS
      : INSTALLATIONS.filter((i) => i.category === category);

  return (
    <div className="page-enter bg-charcoal-950 pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-copper-400">
            Field Portfolio · 850+ Projects
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-brushed sm:text-5xl">
            Installations Gallery
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-steel-400 sm:text-base">
            Representative commercial kitchen deployments across luxury hotels, QSR flagships,
            seafood pavilions, and specialty coffee bars. Placeholder project cards shown below.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                category === c
                  ? 'border-copper-500 bg-copper-500/15 text-copper-300'
                  : 'border-steel-600/30 bg-charcoal-850 text-steel-400 hover:border-steel-500 hover:text-steel-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-steel-600/20 bg-charcoal-850 text-left transition hover:border-copper-500/50"
            >
              {/* Real 3D studio product render visual */}
              <div
                className={`relative h-52 w-full overflow-hidden bg-gradient-to-br ${item.gradient}`}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={`${item.title} 3D visual`}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1C1C]/90 via-[#0D1C1C]/25 to-[#0D1C1C]/45" />
                <div className="relative flex h-full flex-col justify-between p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-steel-300/30 bg-charcoal-950/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-steel-100 backdrop-blur">
                      {item.category}
                    </span>
                    <Maximize2 className="h-4 w-4 text-steel-200 opacity-85 transition group-hover:scale-110 group-hover:text-copper-300" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper-300">
                      {item.area} · {item.year}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-steel-200">
                      <MapPin className="h-3.5 w-3.5 text-copper-300" /> {item.location}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-lg font-semibold text-steel-100 group-hover:text-copper-300">
                  {item.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-steel-400">
                  {item.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.lines.map((l) => (
                    <span
                      key={l}
                      className="rounded border border-steel-600/25 bg-charcoal-900 px-2 py-0.5 font-mono text-[10px] text-steel-400"
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal-950/85 p-5 backdrop-blur-md"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-copper-500/40 bg-charcoal-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`relative h-60 overflow-hidden bg-gradient-to-br ${selected.gradient} p-6`}>
              {selected.image && (
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1C1C]/95 via-[#0D1C1C]/35 to-[#0D1C1C]/20" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-steel-400/30 bg-charcoal-950/70 text-steel-200 hover:border-copper-400"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative flex h-full flex-col justify-end">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper-300">
                  {selected.category} · {selected.year}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-steel-100">
                  {selected.title}
                </h3>
              </div>
            </div>
            <div className="p-7">
              <div className="flex flex-wrap gap-6 border-b border-steel-600/20 pb-4 font-mono text-xs text-steel-400">
                <span>Location: {selected.location}</span>
                <span>Footprint: {selected.area}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-steel-300">{selected.summary}</p>
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">
                Installed Product Lines
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selected.lines.map((l) => (
                  <span
                    key={l}
                    className="rounded-full border border-copper-500/35 bg-copper-500/10 px-3 py-1 text-xs text-copper-300"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
