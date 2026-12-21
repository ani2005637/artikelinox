import React, { useState } from 'react';
import { Briefcase, MapPin, CheckCircle2, X } from 'lucide-react';
import { CAREERS } from '../data/siteData';

export function CareersPage() {
  const [applyingFor, setApplyingFor] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-enter bg-charcoal-900 pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-copper-400">
            Careers · Power Tech Laser Group
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-brushed sm:text-5xl">
            Build Industrial Equipment That Lasts Decades
          </h1>
          <p className="mt-4 text-base leading-relaxed text-steel-400">
            We hire mechanical engineers, thermal specialists, master TIG welders, and field
            project leaders who care deeply about millimeter precision.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {CAREERS.map((role) => (
            <div
              key={role.id}
              className="flex flex-col justify-between gap-6 rounded-2xl border border-steel-600/20 bg-charcoal-850 p-7 transition hover:border-copper-500/45 lg:flex-row lg:items-center"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-copper-400">{role.department}</span>
                  <span className="text-steel-500">· {role.type}</span>
                  <span className="text-steel-500">· {role.experience}</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-semibold text-steel-100">
                  {role.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-steel-400">{role.description}</p>
                {role.requirements && (
                  <ul className="mt-3 space-y-1 text-xs text-steel-400">
                    {role.requirements.map((req) => (
                      <li key={req}>• {req}</li>
                    ))}
                  </ul>
                )}
                <p className="mt-3 flex items-center gap-1.5 text-xs text-steel-500">
                  <MapPin className="h-3.5 w-3.5 text-copper-400" /> {role.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setApplyingFor(role);
                  setSubmitted(false);
                }}
                className="shrink-0 rounded-full border border-copper-500 bg-copper-500 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-copper-400"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {applyingFor && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal-950/85 p-5 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-steel-600/30 bg-charcoal-900 p-7 sm:p-8">
            <button
              type="button"
              onClick={() => setApplyingFor(null)}
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-steel-600/30 text-steel-400 hover:text-steel-100"
              aria-label="Close application form"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-copper-400" />
                <h3 className="mt-4 font-display text-2xl font-bold text-steel-100">
                  Application Received
                </h3>
                <p className="mt-2 text-sm text-steel-400">
                  Demo submission confirmed for <strong className="text-steel-200">{applyingFor.title}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setApplyingFor(null)}
                  className="mt-6 rounded-full bg-copper-500 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-copper-400"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-copper-400">
                  <Briefcase className="h-4 w-4" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                    Role Application
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-steel-100">
                  {applyingFor.title}
                </h3>
                <div>
                  <label className="block text-xs font-medium text-steel-300">Full Name</label>
                  <input
                    required
                    type="text"
                    className="mt-1.5 w-full rounded-lg border border-steel-600/35 bg-charcoal-850 px-3.5 py-2.5 text-sm text-steel-100 focus:border-copper-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-steel-300">Email Address</label>
                  <input
                    required
                    type="email"
                    className="mt-1.5 w-full rounded-lg border border-steel-600/35 bg-charcoal-850 px-3.5 py-2.5 text-sm text-steel-100 focus:border-copper-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-steel-300">
                    Brief Experience Note
                  </label>
                  <textarea
                    required
                    rows={3}
                    className="mt-1.5 w-full rounded-lg border border-steel-600/35 bg-charcoal-850 px-3.5 py-2.5 text-sm text-steel-100 focus:border-copper-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-copper-500 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-copper-400"
                >
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
