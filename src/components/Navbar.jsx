import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { downloadBrochure } from '../utils/brochureGenerator';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/heritage', label: 'Heritage' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/installations', label: 'Installations' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-steel-600/20 bg-charcoal-950/85 backdrop-blur-xl'
          : 'bg-gradient-to-b from-charcoal-950/85 via-charcoal-950/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-steel-100' : 'text-steel-400 hover:text-steel-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-3.5 -bottom-[2px] h-[2px] rounded-full bg-copper-500" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={downloadBrochure}
            className="hidden items-center gap-2 rounded-full border border-copper-500 bg-copper-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-200 hover:border-copper-300 hover:bg-copper-700 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Brochure</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-steel-600/30 bg-charcoal-850/90 text-steel-200 transition hover:border-copper-500/60 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-steel-600/20 bg-charcoal-950/98 px-5 pb-6 pt-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-copper-500/15 text-copper-300'
                      : 'text-steel-300 hover:bg-charcoal-800 hover:text-steel-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            onClick={downloadBrochure}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-copper-500 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-copper-700"
          >
            <Download className="h-4 w-4" />
            <span>Download PDF Brochure</span>
          </button>
        </div>
      )}
    </header>
  );
}
