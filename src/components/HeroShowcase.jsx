import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Download, ChevronDown, Box, Layers, Expand, Rotate3d } from 'lucide-react';
import { BRAND, SHOWCASE_STAGES, HERO_METRICS } from '../data/siteData';
import { EquipmentStage, StaticEquipmentFallback } from '../three/EquipmentStage';
import { detect3DCapability } from '../utils/deviceCapability';
import { downloadBrochure } from '../utils/brochureGenerator';

gsap.registerPlugin(ScrollTrigger);

export function HeroShowcase({ onSceneReady }) {
  const containerRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const dragOffsetRef = useRef({ yaw: 0, pitch: 0 });
  const dragStateRef = useRef({ active: false, startX: 0, startY: 0, startYaw: 0, startPitch: 0 });

  const [activeStage, setActiveStage] = useState(0);
  const [exploded, setExploded] = useState(false);
  const [capability, setCapability] = useState({ supported: true, tier: 'high' });
  const [manual2D, setManual2D] = useState(false);

  useEffect(() => {
    const cap = detect3DCapability();
    setCapability(cap);
    if (!cap.supported && onSceneReady) onSceneReady();
  }, [onSceneReady]);

  // GSAP ScrollTrigger drives continuous 0..4 progress across all 5 animated 3D stages
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.65,
      onUpdate: (self) => {
        const p = self.progress * (SHOWCASE_STAGES.length - 1);
        scrollProgressRef.current = p;
        const idx = Math.round(p);
        setActiveStage((prev) => (prev !== idx ? idx : prev));
        if (idx !== 0) setExploded(false);
      },
    });

    return () => trigger.kill();
  }, []);

  // Mouse parallax + drag-to-orbit 360°
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

    if (dragStateRef.current.active) {
      const dx = e.clientX - dragStateRef.current.startX;
      const dy = e.clientY - dragStateRef.current.startY;
      dragOffsetRef.current.yaw = dragStateRef.current.startYaw + dx * 0.008;
      dragOffsetRef.current.pitch = Math.max(
        -0.25,
        Math.min(0.32, dragStateRef.current.startPitch + dy * 0.004)
      );
    }
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('a, button')) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startYaw: dragOffsetRef.current.yaw,
      startPitch: dragOffsetRef.current.pitch,
    };
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const jumpToStage = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = el.offsetTop + (idx / (SHOWCASE_STAGES.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const stage = SHOWCASE_STAGES[activeStage];
  const use3D = capability.supported && !manual2D;

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="relative h-[440vh] w-full select-none bg-[#0B171A]"
      aria-label="Interactive 3D Commercial Kitchen Equipment Showcase"
    >
      <div className="sticky top-0 h-screen w-full cursor-grab overflow-hidden active:cursor-grabbing">
        {/* Full-viewport Reflective 3D Stage */}
        <div className="absolute inset-0">
          {use3D ? (
            <EquipmentStage
              scrollProgressRef={scrollProgressRef}
              mouseRef={mouseRef}
              dragOffsetRef={dragOffsetRef}
              exploded={exploded}
              heroLayout
              onReady={onSceneReady}
            />
          ) : (
            <StaticEquipmentFallback stageLabel={stage.subtitle} />
          )}
        </div>

        {/* Crisp dark left scrim so EVERY headline, subtitle & spec pops with high contrast! */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#071113]/96 via-[#0A181B]/82 to-transparent lg:w-[62%]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#071113]/90 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#071113]/96 via-[#0B171A]/55 to-transparent" />

        {/* Subtle Right-Side Interactive Hint */}
        {use3D && (
          <div className="pointer-events-none absolute right-6 top-24 hidden flex-col items-end gap-1.5 text-right font-mono text-[10px] uppercase tracking-[0.2em] lg:flex">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-steel-400/25 bg-charcoal-950/60 px-3 py-1 text-steel-300 backdrop-blur-md">
              <Rotate3d className="h-3.5 w-3.5 text-copper-400" />
              Drag to orbit 360°
            </span>
            <span className="text-copper-400/90">
              Stage {stage.index} / 05 · {stage.shortLabel}
            </span>
          </div>
        )}

        {/* Foreground Editorial Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pb-7 pt-24 lg:px-8 lg:pb-9 lg:pt-28">
          <div className="my-auto max-w-lg xl:max-w-xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-copper-400/60 bg-[#071113]/90 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-copper-200" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-copper-200">
                {stage.index} · {stage.kicker}
              </span>
            </div>

            <div key={stage.id} className="page-enter">
              {activeStage === 0 ? (
                <h1 className="mt-5 font-display text-4xl font-bold leading-[1.03] tracking-tight text-brushed sm:text-5xl lg:text-[58px]">
                  {BRAND.tagline}
                </h1>
              ) : (
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-brushed sm:text-5xl lg:text-[50px]">
                  {stage.title}
                </h2>
              )}

              <p className="mt-3 font-display text-lg font-semibold text-white drop-shadow-[0_2px_10px_rgba(7,17,19,0.9)] sm:text-xl">
                <span className="border-b-2 border-copper-400 pb-0.5">{stage.subtitle}</span>
              </p>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-steel-100/90 drop-shadow-[0_1px_6px_rgba(7,17,19,0.85)] sm:text-[15px]">
                {stage.description}
              </p>

              <div className="mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-3 border-l-2 border-copper-400 pl-4">
                {stage.specs.map((sp) => (
                  <div key={sp.label}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-copper-200">
                      {sp.label}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-white sm:text-sm">
                      {sp.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons + Interactive Explode Engineering View on Stage 01 */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={stage.ctaTo}
                className="group inline-flex items-center gap-2 rounded-full bg-copper-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-charcoal-950/50 transition hover:bg-copper-400"
              >
                <span>{stage.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              {activeStage === 0 && use3D && (
                <button
                  type="button"
                  onClick={() => setExploded((v) => !v)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-xs font-semibold uppercase tracking-[0.13em] backdrop-blur-md transition ${
                    exploded
                      ? 'border-copper-400 bg-copper-500/20 text-copper-200'
                      : 'border-steel-400/40 bg-charcoal-950/65 text-steel-100 hover:border-copper-400'
                  }`}
                >
                  <Expand className="h-3.5 w-3.5 text-copper-400" />
                  <span>{exploded ? 'Assemble 3D' : 'Explode View'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={downloadBrochure}
                className="inline-flex items-center gap-2 rounded-full border border-steel-500/40 bg-charcoal-950/60 px-4 py-3 text-xs font-semibold uppercase tracking-[0.13em] text-steel-200 backdrop-blur-md transition hover:border-copper-500/70"
              >
                <Download className="h-3.5 w-3.5 text-copper-400" />
                <span>Brochure</span>
              </button>

              {capability.supported && (
                <button
                  type="button"
                  onClick={() => setManual2D((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-steel-600/35 bg-charcoal-950/60 px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-steel-400 backdrop-blur-md transition hover:text-steel-100"
                >
                  {manual2D ? <Box className="h-3.5 w-3.5" /> : <Layers className="h-3.5 w-3.5" />}
                  <span>{manual2D ? '3D' : '2D'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Bottom 5-Stage Interactive Switcher */}
          <div className="flex flex-col gap-3 border-t border-steel-600/25 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="3D equipment stages">
              {SHOWCASE_STAGES.map((st, idx) => {
                const isActive = idx === activeStage;
                return (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpToStage(idx)}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-left backdrop-blur-md transition-all ${
                      isActive
                        ? 'border-copper-500 bg-copper-500/20 text-steel-100'
                        : 'border-steel-600/30 bg-charcoal-950/60 text-steel-400 hover:border-steel-400 hover:text-steel-100'
                    }`}
                  >
                    <span className={`font-mono text-[10px] ${isActive ? 'text-copper-400' : 'text-steel-500'}`}>
                      {st.index}
                    </span>
                    <span className="hidden text-xs font-medium sm:inline">{st.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden items-center gap-5 md:flex">
              {HERO_METRICS.slice(0, 2).map((metric) => (
                <div key={metric.label} className="text-right">
                  <p className="font-display text-sm font-bold text-steel-100">
                    {metric.value}{' '}
                    <span className="font-mono text-[10px] font-normal text-copper-400">
                      {metric.suffix}
                    </span>
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-steel-500">
                    {metric.label}
                  </p>
                </div>
              ))}
              <div className="flex items-center gap-1.5 pl-1 font-mono text-[10px] uppercase tracking-[0.16em] text-steel-300">
                <span>Scroll</span>
                <ChevronDown className="h-3.5 w-3.5 animate-bounce text-copper-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
