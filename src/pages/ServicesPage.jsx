import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, SERVICES_INTRO, SERVICES_EXTRA } from '../data/siteData';

export function ServicesPage() {
  return (
    <div className="page-enter bg-charcoal-900 pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-copper-400">
            End-to-End Turnkey Execution
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-brushed sm:text-5xl lg:text-6xl">
            Five Stages of Kitchen Engineering
          </h1>
          <p className="mt-5 text-base leading-relaxed text-steel-300">
            {SERVICES_INTRO}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-steel-400">
            {SERVICES_EXTRA}
          </p>
        </div>

        <div className="mt-16 space-y-6">
          {SERVICES.map((svc) => (
            <div
              key={svc.step}
              className="grid gap-6 rounded-3xl border border-steel-600/20 bg-charcoal-850 p-7 sm:p-9 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-copper-500/40 bg-copper-500/10 font-display text-lg font-bold text-copper-400">
                    {svc.step}
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">
                      Typical Window · {svc.duration}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-steel-100">{svc.title}</h2>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-steel-400">{svc.summary}</p>
              </div>
              <div className="flex flex-col justify-center lg:col-span-7 lg:border-l lg:border-steel-600/20 lg:pl-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper-400">
                  Key Deliverables
                </p>
                <ul className="mt-4 space-y-3">
                  {svc.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 text-sm text-steel-200">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-copper-500/15 text-copper-400">
                        <Check className="h-3 w-3" />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-copper-500 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-copper-400"
          >
            Schedule Site Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
