import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { BRAND, ABOUT_CONTENT, HERITAGE_MILESTONES, FACILITY_HIGHLIGHTS } from '../data/siteData';

export function HeritagePage() {
  return (
    <div className="page-enter bg-charcoal-900 pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-4xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-copper-400">
            Our Heritage · Know Us More
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-brushed sm:text-5xl">
            Leading the Way in Innovative Commercial Kitchen Equipment
          </h1>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.06em] text-steel-200 sm:text-base">
            {ABOUT_CONTENT.lead}
          </p>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-steel-400 sm:text-base">
            {ABOUT_CONTENT.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.aims.map((aim) => (
              <div
                key={aim}
                className="flex items-center gap-2.5 rounded-xl border border-copper-500/30 bg-copper-500/10 px-4 py-3 text-xs font-medium text-copper-200"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-copper-400" />
                <span>{aim}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us (exact 5 sections from artikelinox.com/about-us/) */}
        <div className="mt-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper-400">
            {BRAND.certification}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-steel-100">Why Choose Us?</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_CONTENT.whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-steel-600/20 bg-charcoal-850 p-6 transition hover:border-copper-500/45"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-copper-500/10 text-copper-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-steel-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Facilities */}
        <div className="mt-20">
          <h2 className="font-display text-3xl font-bold text-steel-100">Our Manufacturing Facility</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {FACILITY_HIGHLIGHTS.map((fac) => (
              <div
                key={fac.code}
                className="rounded-2xl border border-steel-600/20 bg-charcoal-850 p-7"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-copper-400">{fac.code}</span>
                  <span className="text-steel-500">
                    {fac.metric} · {fac.metricLabel}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-steel-100">
                  {fac.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel-400">{fac.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-20">
          <h2 className="font-display text-3xl font-bold text-steel-100">Our Journey</h2>
          <div className="mt-8 space-y-5 border-l border-steel-600/30 pl-6 sm:pl-10">
            {HERITAGE_MILESTONES.map((ms) => (
              <div
                key={ms.year}
                className="relative rounded-2xl border border-steel-600/20 bg-charcoal-850 p-6 sm:p-7"
              >
                <span className="absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-charcoal-900 bg-copper-500 sm:-left-[47px]" />
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-copper-400">
                  {ms.year}
                </span>
                <h3 className="mt-1 font-display text-xl font-semibold text-steel-100">
                  {ms.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-steel-400">
                  {ms.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-copper-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-copper-400"
          >
            Explore Product Lines <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-steel-600/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-steel-200 transition hover:border-copper-500"
          >
            Our Services
          </Link>
        </div>
      </div>
    </div>
  );
}
