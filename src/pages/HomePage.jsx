import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Cpu,
  Ruler,
  Flame,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND,
  ABOUT_CONTENT,
  HERO_METRICS,
  PRODUCT_CATEGORIES,
  SERVICES,
  SERVICES_INTRO,
  FACILITY_HIGHLIGHTS,
  PARTNERS,
  CLIENTS,
} from '../data/siteData';
import { HeroShowcase } from '../components/HeroShowcase';
import { TiltCard } from '../components/TiltCard';
import { BlueprintGraphic } from '../components/BlueprintGraphic';
import { downloadBrochure } from '../utils/brochureGenerator';

const FACILITY_ICONS = [Cpu, Ruler, Flame, ShieldCheck];

export function HomePage({ onSceneReady }) {
  return (
    <div className="w-full">
      {/* 1. Pinned 3D Scroll-Morphing Hero & 4-Equipment Showcase */}
      <HeroShowcase onSceneReady={onSceneReady} />

      {/* 2. About / Power Tech Laser Group */}
      <section className="relative border-t border-steel-600/20 bg-charcoal-900 py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-steel-grid bg-[size:64px_64px] opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper-400">
                {BRAND.group} · {BRAND.certification}
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-brushed sm:text-4xl lg:text-5xl">
                {BRAND.origin}
              </h2>
              <blockquote className="mt-6 max-w-2xl border-l-2 border-copper-500/60 pl-4 text-sm italic leading-relaxed text-steel-300">
                {BRAND.quote}
                <footer className="mt-1.5 font-mono text-[10px] not-italic uppercase tracking-[0.2em] text-copper-400">
                  — {BRAND.quoteAuthor}
                </footer>
              </blockquote>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-steel-300 sm:text-base">
                {ABOUT_CONTENT.paragraphs[1]}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-steel-400">
                {ABOUT_CONTENT.paragraphs[3]}
              </p>
              <Link
                to="/heritage"
                className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-copper-400 transition hover:text-copper-300"
              >
                Explore Our Heritage
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-steel-600/20 bg-steel-600/20 lg:grid-cols-4">
            {HERO_METRICS.map((m) => (
              <div key={m.label} className="bg-charcoal-850 p-7 sm:p-8">
                <p className="font-display text-3xl font-bold text-steel-100 sm:text-4xl">
                  {m.value}
                  {m.suffix && (
                    <span className="ml-1.5 font-mono text-xs font-normal text-copper-400">
                      {m.suffix}
                    </span>
                  )}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-steel-500">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 11 Product Categories Grid (with 3D tilt hover cards) */}
      <section className="relative border-t border-steel-600/20 bg-charcoal-950 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper-400">
                Complete Portfolio · 11 Lines
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-brushed sm:text-4xl lg:text-5xl">
                Modular Kitchen Architecture
              </h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 rounded-full border border-steel-600/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-steel-200 transition hover:border-copper-500 hover:text-copper-300"
            >
              <span>Browse Full Catalog</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((cat) => (
              <TiltCard
                key={cat.slug}
                maxTilt={7}
                className="group rounded-2xl border border-steel-600/20 bg-charcoal-850/90 transition-colors hover:border-copper-500/45"
              >
                <Link
                  to={`/products/${cat.slug}`}
                  className="flex h-full flex-col overflow-hidden rounded-2xl"
                >
                  <BlueprintGraphic
                    type={cat.blueprintType}
                    accent={cat.accent}
                    image={cat.image}
                    alt={`${cat.name} 3D studio render`}
                    className="h-48 border-b border-steel-600/20"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-copper-400">{cat.code}</span>
                      <span className="text-steel-500">{cat.steelGrade}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-semibold text-steel-100 transition-colors group-hover:text-copper-300">
                      {cat.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-steel-400">
                      {cat.tagline}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-steel-600/15 pt-4 text-xs font-medium text-steel-300">
                      <span>{cat.subProducts.length} Core Sub-Lines</span>
                      <span className="inline-flex items-center gap-1 text-copper-400 transition-transform group-hover:translate-x-1">
                        Specs <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services 5-Stage Timeline */}
      <section className="relative border-t border-steel-600/20 bg-charcoal-900 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper-400">
              Turnkey Delivery Workflow
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-brushed sm:text-4xl lg:text-5xl">
              From First Blueprint to First Flame
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-steel-400 sm:text-base">
              {SERVICES_INTRO}
            </p>
          </div>

          <div className="relative mt-14 grid gap-5 md:grid-cols-5">
            {/* Horizontal connecting steel spine on desktop */}
            <div className="pointer-events-none absolute left-8 right-8 top-9 hidden h-px bg-gradient-to-r from-steel-600/40 via-copper-500/60 to-steel-600/40 md:block" />

            {SERVICES.map((svc) => (
              <div
                key={svc.step}
                className="relative flex flex-col rounded-2xl border border-steel-600/20 bg-charcoal-850 p-6 transition hover:border-copper-500/40"
              >
                <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-copper-500/60 bg-charcoal-950 font-mono text-xs font-semibold text-copper-400">
                  {svc.step}
                </div>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-steel-500">
                  {svc.duration}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-steel-100">
                  {svc.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-steel-400">{svc.summary}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-copper-400 hover:text-copper-300"
            >
              View Service Deliverables & SLA
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Manufacturing Facility Showcase */}
      <section className="relative border-t border-steel-600/20 bg-charcoal-950 py-24 lg:py-28">
        <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-copper-500/5 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper-400">
                Power Tech Laser Infrastructure
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-brushed sm:text-4xl lg:text-5xl">
                Built Inside Our Own CNC Foundry
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-steel-400 sm:text-base">
                Every sheet of AISI 304 steel is cut, bent, welded, brushed, and thermally tested
                under one roof — guaranteeing repeatable tolerances and rapid custom turnaround.
              </p>

              {/* Fast Lightweight Facility Highlight Visual (zero duplicate WebGL context lag!) */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-copper-500/35 bg-charcoal-850">
                <div className="flex items-center justify-between border-b border-steel-600/20 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-steel-200">CNC Precision Showcase</span>
                  <span className="text-copper-200">Power Tech Laser</span>
                </div>
                <div className="relative h-52 w-full overflow-hidden bg-[#0D1C1C]">
                  <img
                    src="/products/static-preparation.jpg"
                    alt="CNC precision stainless steel fabrication"
                    decoding="async"
                    className="h-full w-full object-cover object-center opacity-85"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1C1C] via-transparent to-[#0D1C1C]/40" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-copper-200">
                    <span>Computerized Nesting</span>
                    <span>ISO 9001:2015</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {FACILITY_HIGHLIGHTS.map((item, idx) => {
                const Icon = FACILITY_ICONS[idx % FACILITY_ICONS.length];
                return (
                  <div
                    key={item.code}
                    className="flex flex-col rounded-2xl border border-steel-600/20 bg-charcoal-850/90 p-6 transition hover:border-copper-500/45"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-copper-500/30 bg-copper-500/10 text-copper-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">
                        {item.code}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-steel-100">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-steel-400">
                      {item.description}
                    </p>
                    <div className="mt-5 border-t border-steel-600/15 pt-3.5">
                      <p className="font-display text-xl font-bold text-copper-400">{item.metric}</p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel-500">
                        {item.metricLabel}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Partners & Clients Logo Marquee */}
      <section className="relative overflow-hidden border-t border-steel-600/20 bg-charcoal-900 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.26em] text-steel-500">
            Technology Partners & Hospitality Clients
          </p>
        </div>

        {/* Row 1: Partners */}
        <div className="relative mt-10 flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
            {[...PARTNERS, ...PARTNERS].map((p, i) => (
              <div
                key={`p1-${i}`}
                className="flex min-w-[230px] flex-col items-center justify-center rounded-xl border border-steel-600/20 bg-charcoal-850 px-6 py-4"
              >
                <span className="font-display text-sm font-bold tracking-[0.16em] text-steel-200">
                  {p.name}
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-copper-400">
                  {p.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Clients */}
        <div className="relative mt-4 flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee-reverse items-center gap-6 pr-6">
            {[...CLIENTS, ...CLIENTS].map((client, i) => (
              <div
                key={`c1-${i}`}
                className="flex min-w-[190px] items-center justify-center rounded-lg border border-steel-600/15 bg-charcoal-950/70 px-5 py-3.5"
              >
                <span className="font-mono text-xs font-medium tracking-[0.18em] text-steel-400">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. High-Impact CTA Band */}
      <section className="relative border-t border-steel-600/20 bg-charcoal-950 py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-copper-500/35 bg-gradient-to-br from-charcoal-850 via-charcoal-900 to-[#113136] p-10 text-center sm:p-14">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-copper-500/20 blur-[90px]" />
            <p className="relative font-mono text-[11px] uppercase tracking-[0.26em] text-copper-400">
              Start Your Kitchen Project
            </p>
            <h2 className="relative mt-4 font-display text-3xl font-bold text-brushed sm:text-5xl">
              Engineer Your Next Commercial Kitchen With Us
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-steel-300 sm:text-base">
              Share your floor plan or menu goals for a tailored CAD layout, bill of quantities,
              and turnkey manufacturing quote.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-copper-500 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-lg transition hover:bg-copper-400"
              >
                Request Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={downloadBrochure}
                className="inline-flex items-center gap-2 rounded-full border border-steel-500/40 bg-charcoal-900/70 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-steel-100 transition hover:border-copper-500"
              >
                <Download className="h-4 w-4 text-copper-400" />
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
