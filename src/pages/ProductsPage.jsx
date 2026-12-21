import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/siteData';
import { TiltCard } from '../components/TiltCard';
import { BlueprintGraphic } from '../components/BlueprintGraphic';

export function ProductsPage() {
  const [activeGroup, setActiveGroup] = useState('All');
  const [query, setQuery] = useState('');

  const groups = useMemo(
    () => ['All', ...Array.from(new Set(PRODUCT_CATEGORIES.map((c) => c.group)))],
    []
  );

  const filtered = useMemo(() => {
    return PRODUCT_CATEGORIES.filter((cat) => {
      const matchesGroup = activeGroup === 'All' || cat.group === activeGroup;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        cat.name.toLowerCase().includes(q) ||
        cat.tagline.toLowerCase().includes(q) ||
        cat.subProducts.some((p) => p.name.toLowerCase().includes(q));
      return matchesGroup && matchesQuery;
    });
  }, [activeGroup, query]);

  return (
    <div className="page-enter bg-charcoal-950 pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-copper-400">
              Product Catalog · 11 Lines
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold text-brushed sm:text-5xl">
              Commercial Equipment Systems
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-steel-400 sm:text-base">
              Hover any card for interactive 3D tilt inspection, or click through for sub-products,
              metallurgy specs, and interactive 3D equipment previews.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search equipment..."
              className="w-full rounded-full border border-steel-600/35 bg-charcoal-850 py-2.5 pl-10 pr-4 text-sm text-steel-100 placeholder:text-steel-500 focus:border-copper-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Category group pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {groups.map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setActiveGroup(grp)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                activeGroup === grp
                  ? 'border-copper-500 bg-copper-500/15 text-copper-300'
                  : 'border-steel-600/30 bg-charcoal-850 text-steel-400 hover:border-steel-500 hover:text-steel-100'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>

        {/* Filtered cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cat) => (
            <TiltCard
              key={cat.slug}
              maxTilt={8}
              className="group rounded-2xl border border-steel-600/20 bg-charcoal-850 transition-colors hover:border-copper-500/45"
            >
              <Link to={`/products/${cat.slug}`} className="flex h-full flex-col overflow-hidden rounded-2xl">
                <BlueprintGraphic
                  type={cat.blueprintType}
                  accent={cat.accent}
                  image={cat.image}
                  alt={`${cat.name} 3D studio render`}
                  className="h-52 border-b border-steel-600/20"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-copper-400">{cat.code}</span>
                    <span className="text-steel-500">{cat.group}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-steel-100 group-hover:text-copper-300">
                    {cat.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-steel-400">
                    {cat.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cat.subProducts.slice(0, 3).map((sub) => (
                      <span
                        key={sub.name}
                        className="rounded-md border border-steel-600/25 bg-charcoal-900 px-2 py-0.5 text-[11px] text-steel-400"
                      >
                        {sub.name}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-steel-600/15 pt-4 text-xs font-medium">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-steel-500">
                      {cat.steelGrade}
                    </span>
                    <span className="inline-flex items-center gap-1 text-copper-400 transition-transform group-hover:translate-x-1">
                      Inspect Line <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </TiltCard>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 rounded-2xl border border-steel-600/20 bg-charcoal-850 p-12 text-center">
            <p className="text-steel-300">No product lines matched “{query}”.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveGroup('All');
              }}
              className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-copper-400 hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
