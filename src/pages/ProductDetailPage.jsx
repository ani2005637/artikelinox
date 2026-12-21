import React, { useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Download, Shield, Box, Image as ImageIcon } from 'lucide-react';
import { PRODUCT_CATEGORIES, SHOWCASE_STAGES } from '../data/siteData';
import { EquipmentStage, StaticEquipmentFallback } from '../three/EquipmentStage';
import { detect3DCapability } from '../utils/deviceCapability';
import { downloadBrochure } from '../utils/brochureGenerator';

export function ProductDetailPage() {
  const { slug } = useParams();
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const [viewMode, setViewMode] = useState('photo');

  const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  const currentIdx = PRODUCT_CATEGORIES.findIndex((c) => c.slug === slug);
  const prevCat = PRODUCT_CATEGORIES[(currentIdx - 1 + PRODUCT_CATEGORIES.length) % PRODUCT_CATEGORIES.length];
  const nextCat = PRODUCT_CATEGORIES[(currentIdx + 1) % PRODUCT_CATEGORIES.length];

  const capability = useMemo(() => detect3DCapability(), []);

  if (!category) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-28 text-center">
        <h1 className="font-display text-3xl font-bold text-steel-100">Category Not Found</h1>
        <Link to="/products" className="mt-5 text-sm text-copper-400 hover:underline">
          ← Back to Products
        </Link>
      </div>
    );
  }

  const stageIdx = Math.max(
    0,
    SHOWCASE_STAGES.findIndex((s) => s.id === category.modelStage)
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  return (
    <div className="page-enter bg-charcoal-950 pb-24 pt-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-steel-400 transition hover:text-copper-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All 11 Lines
        </Link>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          {/* Info */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="rounded-full border border-copper-500/40 bg-copper-500/10 px-3 py-1 text-copper-300">
                {category.code}
              </span>
              <span className="text-steel-400">{category.group}</span>
              <span className="text-steel-500">· {category.steelGrade}</span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold text-brushed sm:text-5xl">
              {category.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-steel-300">{category.description}</p>

            <ul className="mt-6 space-y-2.5">
              {category.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-steel-400">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-copper-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-copper-400"
              >
                Request Custom Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={downloadBrochure}
                className="inline-flex items-center gap-2 rounded-full border border-steel-600/40 bg-charcoal-850 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-steel-200 transition hover:border-copper-500"
              >
                <Download className="h-3.5 w-3.5 text-copper-400" /> Spec Sheet PDF
              </button>
            </div>
          </div>

          {/* Toggleable 3D Studio Render & Live Interactive 3D Model */}
          <div
            onMouseMove={handleMouseMove}
            className="relative h-[380px] overflow-hidden rounded-3xl border border-steel-600/30 bg-charcoal-900 sm:h-[430px] lg:col-span-6"
          >
            <div className="absolute right-4 top-4 z-20 flex items-center gap-1 rounded-full border border-steel-500/35 bg-charcoal-950/85 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition ${
                  viewMode === 'photo'
                    ? 'bg-copper-500 text-white'
                    : 'text-steel-300 hover:text-white'
                }`}
              >
                <ImageIcon className="h-3 w-3" /> 3D Render
              </button>
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition ${
                  viewMode === 'interactive'
                    ? 'bg-copper-500 text-white'
                    : 'text-steel-300 hover:text-white'
                }`}
              >
                <Box className="h-3 w-3" /> Interactive
              </button>
            </div>

            {viewMode === 'photo' && category.image ? (
              <img
                src={category.image}
                alt={`${category.name} 3D studio render`}
                className="h-full w-full object-cover object-center"
              />
            ) : capability.supported ? (
              <EquipmentStage
                scrollProgressRef={scrollProgressRef}
                mouseRef={mouseRef}
                forcedStage={stageIdx}
              />
            ) : (
              <StaticEquipmentFallback stageLabel={category.name} />
            )}
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-steel-300">
              <span>{viewMode === 'photo' ? '3D Studio Product Render' : 'Interactive 3D Stage'}</span>
              <span className="text-copper-300">
                {viewMode === 'photo' ? 'AISI 304 · 18/10' : 'Move cursor to inspect'}
              </span>
            </div>
          </div>
        </div>

        {/* Sub-products Table */}
        <div className="mt-20">
          <h2 className="font-display text-2xl font-bold text-steel-100 sm:text-3xl">
            Core Sub-Lines & Configurations
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {category.subProducts.map((sub, idx) => (
              <div
                key={sub.name}
                className="flex items-start justify-between gap-4 rounded-2xl border border-steel-600/20 bg-charcoal-850 p-6 transition hover:border-copper-500/40"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper-400">
                    {category.code}.{String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-steel-100">
                    {sub.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-steel-400">{sub.spec}</p>
                </div>
                <span className="shrink-0 rounded-full border border-steel-600/30 bg-charcoal-900 px-3 py-1 font-mono text-[10px] text-steel-300">
                  {sub.finish}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Specification Matrix */}
        <div className="mt-16 rounded-2xl border border-steel-600/20 bg-charcoal-850 p-7 sm:p-9">
          <div className="flex items-center gap-2.5 text-copper-400">
            <Shield className="h-5 w-5" />
            <h2 className="font-display text-xl font-semibold text-steel-100">
              Engineering Specification Baseline
            </h2>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(category.specs).map(([k, v]) => (
              <div key={k} className="border-l border-copper-500/40 pl-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel-500">
                  {k}
                </p>
                <p className="mt-1 text-sm font-medium text-steel-100">{v}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Prev / Next navigation */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-steel-600/20 pt-8 sm:flex-row">
          <Link
            to={`/products/${prevCat.slug}`}
            className="group flex items-center gap-3 text-sm text-steel-300 transition hover:text-copper-400"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-steel-500">Previous</p>
              <p className="font-display font-semibold">{prevCat.name}</p>
            </div>
          </Link>
          <Link
            to={`/products/${nextCat.slug}`}
            className="group flex items-center gap-3 text-right text-sm text-steel-300 transition hover:text-copper-400 sm:self-end"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-steel-500">Next Line</p>
              <p className="font-display font-semibold">{nextCat.name}</p>
            </div>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
