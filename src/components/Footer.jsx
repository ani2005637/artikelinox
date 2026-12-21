import React from 'react';
import { Link } from 'react-router-dom';
import { Download, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND, CONTACT_INFO, PRODUCT_CATEGORIES, OFFICIAL_BROCHURES } from '../data/siteData';
import { downloadBrochure } from '../utils/brochureGenerator';

export function Footer() {
  return (
    <footer className="relative border-t border-steel-600/20 bg-charcoal-950">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel-400">
              {BRAND.subTagline}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-copper-400">
              {BRAND.origin}
            </p>
            <div className="mt-6 flex flex-col items-start gap-2.5">
              <button
                type="button"
                onClick={downloadBrochure}
                className="inline-flex items-center gap-2 rounded-full border border-copper-500 bg-copper-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-copper-400"
              >
                <Download className="h-3.5 w-3.5" />
                Download Quick Brochure
              </button>
              <div className="flex flex-wrap gap-2">
                {OFFICIAL_BROCHURES.map((b) => (
                  <a
                    key={b.file}
                    href={b.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-steel-600/35 bg-charcoal-850 px-3 py-1 font-mono text-[10px] text-steel-300 transition hover:border-copper-400 hover:text-copper-300"
                  >
                    {b.badge} <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Product Lines */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-400">
              Product Lines
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm">
              {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/products/${cat.slug}`}
                    className="text-steel-300 transition hover:text-copper-400"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1 text-copper-400 transition hover:text-copper-300"
                >
                  View all 11 lines <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-400">
              Company
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {[
                { label: 'Our Heritage', to: '/heritage' },
                { label: 'Services', to: '/services' },
                { label: 'Installations', to: '/installations' },
                { label: 'Careers', to: '/careers' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-steel-300 transition hover:text-copper-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-400">
              Head Office & Plant
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-steel-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" />
                <span className="leading-relaxed text-steel-400">{CONTACT_INFO.headOffice}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-copper-400" />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-copper-400" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="transition hover:text-copper-400"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-steel-600/20 pt-6 text-xs text-steel-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. {BRAND.group}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em]">
            {BRAND.certification}
          </p>
        </div>
      </div>
    </footer>
  );
}
