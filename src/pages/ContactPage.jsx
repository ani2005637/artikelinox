import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Download, CheckCircle2, Send } from 'lucide-react';
import { CONTACT_INFO, PRODUCT_CATEGORIES } from '../data/siteData';
import { downloadBrochure } from '../utils/brochureGenerator';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    line: PRODUCT_CATEGORIES[0].name,
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="page-enter bg-charcoal-950 pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-copper-400">
            Contact & RFQ
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-brushed sm:text-5xl">
            Start a Technical Inquiry
          </h1>
          <p className="mt-3 text-base leading-relaxed text-steel-300">
            {CONTACT_INFO.tagline}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-steel-400">
            {CONTACT_INFO.formSubtitle}
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="rounded-3xl border border-steel-600/20 bg-charcoal-850 p-7 sm:p-9 lg:col-span-7">
            {sent ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-copper-400" />
                <h2 className="mt-4 font-display text-2xl font-bold text-steel-100">
                  Inquiry Sent
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-steel-400">
                  Thank you, <strong className="text-steel-200">{form.name}</strong>. Your demo RFQ
                  for <strong className="text-steel-200">{form.line}</strong> has been logged.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-full border border-steel-600/40 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-steel-200 hover:border-copper-500"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-steel-300">Your Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-steel-600/35 bg-charcoal-900 px-4 py-3 text-sm text-steel-100 placeholder:text-steel-600 focus:border-copper-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-steel-300">
                      Company / Hospitality Group
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Brand or hotel name"
                      className="mt-1.5 w-full rounded-xl border border-steel-600/35 bg-charcoal-900 px-4 py-3 text-sm text-steel-100 placeholder:text-steel-600 focus:border-copper-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-steel-300">Work Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-xl border border-steel-600/35 bg-charcoal-900 px-4 py-3 text-sm text-steel-100 placeholder:text-steel-600 focus:border-copper-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-steel-300">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 ..."
                      className="mt-1.5 w-full rounded-xl border border-steel-600/35 bg-charcoal-900 px-4 py-3 text-sm text-steel-100 placeholder:text-steel-600 focus:border-copper-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-steel-300">
                    Primary Product Line
                  </label>
                  <select
                    value={form.line}
                    onChange={(e) => setForm({ ...form, line: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-steel-600/35 bg-charcoal-900 px-4 py-3 text-sm text-steel-100 focus:border-copper-500 focus:outline-none"
                  >
                    {PRODUCT_CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-steel-300">
                    Project Scope & Dimensions *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Kitchen area, target opening timeline, equipment list, or custom sizing notes..."
                    className="mt-1.5 w-full rounded-xl border border-steel-600/35 bg-charcoal-900 px-4 py-3 text-sm text-steel-100 placeholder:text-steel-600 focus:border-copper-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-copper-500 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-copper-400"
                >
                  <Send className="h-3.5 w-3.5" />
                  Submit Project Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Info & Map Card */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-steel-600/20 bg-charcoal-850 p-7">
              <h2 className="font-display text-xl font-semibold text-steel-100">
                Manufacturing Campus
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-steel-300">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" />
                  <span>{CONTACT_INFO.headOffice}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" />
                  <div className="space-y-1">
                    {CONTACT_INFO.phones.map((ph) => (
                      <p key={ph}>{ph}</p>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" />
                  <div className="space-y-1">
                    <p>{CONTACT_INFO.generalEmail}</p>
                    <p>{CONTACT_INFO.email}</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-copper-400" />
                  <span>{CONTACT_INFO.hours}</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={downloadBrochure}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-copper-500 bg-charcoal-800 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-copper-500"
              >
                <Download className="h-3.5 w-3.5" />
                Download Product Brochure (PDF)
              </button>
            </div>

            {/* Interactive Vector Location Map (zero external API keys, crisp offline fallback) */}
            <div className="relative flex-1 overflow-hidden rounded-3xl border border-steel-600/20 bg-charcoal-900 p-6">
              <div className="absolute inset-0 bg-steel-grid bg-[size:28px_28px] opacity-45" />
              <svg viewBox="0 0 360 220" className="relative h-full min-h-[200px] w-full" fill="none">
                {/* Road grid */}
                <path d="M0 140 Q120 120 200 150 T360 110" stroke="#1D373D" strokeWidth="6" />
                <path d="M90 0 L130 220" stroke="#152A2F" strokeWidth="4" />
                <path d="M240 0 L215 220" stroke="#152A2F" strokeWidth="4" />
                {/* Highway accent */}
                <path d="M0 78 L360 64" stroke="#495256" strokeWidth="2" strokeDasharray="6 6" />
                {/* Industrial zone blocks */}
                <rect x="148" y="88" width="52" height="36" rx="4" fill="#102024" stroke="#2FA1A6" strokeOpacity="0.6" />
                {/* Animated radar pulse */}
                <circle cx="174" cy="106" r="24" fill="#2FA1A6" fillOpacity="0.18" className="animate-pulse" />
                <circle cx="174" cy="106" r="7" fill="#2FA1A6" />
                <circle cx="174" cy="106" r="3" fill="#0B171A" />
                <text x="174" y="160" textAnchor="middle" fill="#E2E7E8" fontSize="11" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
                  JIGANI INDUSTRIAL ESTATE
                </text>
                <text x="174" y="176" textAnchor="middle" fill="#949A9D" fontSize="9" fontFamily="monospace">
                  12.7852° N, 77.6382° E · BENGALURU, IN
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
