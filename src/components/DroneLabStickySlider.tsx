'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface StickyLabSlide {
  id: string;
  anchorTitle: string;
  anchorDesc: string;
  anchorImage: string;
  kicker: string;
  heading: string;
  body: string;
  bgImage: string;
  overlayGradient: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

const LAB_SLIDES: StickyLabSlide[] = [
  {
    id: 'slider-workbenches',
    anchorTitle: 'ESD Workbenches',
    anchorDesc: 'Precision soldering desks, avionics bays & modular carbon build stations.',
    anchorImage: '/assets/labs/drone-lab-workbench.jpg',
    kicker: '01 // HARDWARE & AVIONICS BAYS',
    heading: 'Precision fabrication benches.',
    body: 'Anti-static ESD workstations equipped with temperature-controlled soldering rigs, STM32 flight controller debuggers, ExpressLRS telemetry radios, and modular Toray 3K carbon airframe kits.',
    bgImage: '/assets/labs/drone-lab-workbench.jpg',
    overlayGradient:
      'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.58) 48%, rgba(0,0,0,0.18) 100%)',
    ctaLabel: 'Request Lab Quotation',
    ctaHref: '/contact#drone-lab-quotation',
    secondaryCtaLabel: 'View Equipment List',
    secondaryCtaHref: '#lab-equipment',
  },
  {
    id: 'slider-arena',
    anchorTitle: 'Safety Flight Arena',
    anchorDesc: 'Enclosed nylon safety cage with H-pad floor and illuminated racing gates.',
    anchorImage: '/assets/labs/drone-lab-hero.jpg',
    kicker: '02 // ENCLOSED INDOOR FLIGHT ZONE',
    heading: 'Zero-risk indoor flight testing.',
    body: 'Turnkey room-fitted heavy-gauge nylon netting with printed H-pad markers, illuminated FPV agility gates, and smart LiPo charging lockers for safe maiden sorties indoors.',
    bgImage: '/assets/labs/drone-lab-hero.jpg',
    overlayGradient:
      'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.52) 46%, rgba(0,0,0,0.15) 100%)',
    ctaLabel: 'Plan Your Lab Area',
    ctaHref: '/contact#drone-lab-quotation',
  },
  {
    id: 'slider-simulators',
    anchorTitle: 'CAD & Simulators',
    anchorDesc: 'Dual-display PC flight sims, aerodynamic CAD desks & 3D prototyping printers.',
    anchorImage: '/assets/labs/drone-lab-studio.jpg',
    kicker: '03 // SIMULATION & PROTOTYPING',
    heading: 'Rehearse every mission before takeoff.',
    body: 'Dual-monitor workstations preloaded with high-rate FPV flight simulators, aerodynamic CAD/CFD suites, 3D rapid prototyping printers, and Betaflight/ArduPilot PID blackbox analysis.',
    bgImage: '/assets/labs/drone-lab-studio.jpg',
    overlayGradient:
      'linear-gradient(90deg, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.54) 48%, rgba(0,0,0,0.18) 100%)',
    ctaLabel: 'Explore Pilot Training',
    ctaHref: '/fpv-training',
  },
  {
    id: 'slider-fleet',
    anchorTitle: 'STEM & UAV Fleet',
    anchorDesc: 'Scaled from sub-250g Nano STEM kits to tactical FPV & heavy-lift rigs.',
    anchorImage: '/assets/missions/sar-logistics.jpg',
    kicker: '04 // READY-TO-FLY & DIY PLATFORMS',
    heading: 'Scaled from K-12 ATLs to defence R&D.',
    body: 'Equip schools with guarded Nano Bee micro drones and Devika STEM build kits, or outfit university Centres of Excellence and NCC/defence units with Vernik Pro, Avika Pro ISR, and Pramaan 10.',
    bgImage: '/assets/missions/sar-logistics.jpg',
    overlayGradient:
      'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.52) 48%, rgba(0,0,0,0.16) 100%)',
    ctaLabel: 'Explore Full Fleet',
    ctaHref: '/products',
    secondaryCtaLabel: 'Compare Kits',
    secondaryCtaHref: '#lab-verticals',
  },
  {
    id: 'slider-curriculum',
    anchorTitle: 'NEP 2020 & Faculty',
    anchorDesc: 'Annual student syllabus, workbooks, spares inventory & instructor bootcamps.',
    anchorImage: '/assets/missions/training-capability.jpg',
    kicker: '05 // SYLLABUS & ENABLEMENT',
    heading: 'Turnkey curriculum & faculty training.',
    body: 'Annual NEP 2020, Atal Tinkering Lab (ATL), and AICTE-aligned practical curriculum backed by organized aerospace tool pegboards, carbon spare parts, and certified train-the-trainer workshops.',
    bgImage: '/assets/missions/training-capability.jpg',
    overlayGradient:
      'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.52) 48%, rgba(0,0,0,0.16) 100%)',
    ctaLabel: 'Get Turnkey Proposal',
    ctaHref: '/contact#drone-lab-quotation',
  },
];

export const DroneLabStickySlider: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const textItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Per-slide scroll-driven opacity values matching Skydio's crossfade & text resting floor (0.2 -> 1.0)
  const [bgOpacities, setBgOpacities] = useState<number[]>(() =>
    LAB_SLIDES.map((_, i) => (i === 0 ? 1 : 0))
  );
  const [textOpacities, setTextOpacities] = useState<number[]>(() =>
    LAB_SLIDES.map((_, i) => (i === 0 ? 1 : 0.2))
  );

  useEffect(() => {
    let rafId = 0;

    const computeScrollStates = () => {
      const vh = window.innerHeight || 800;
      const centerY = vh * 0.5;

      const nextBg = new Array(LAB_SLIDES.length).fill(0);
      nextBg[0] = 1; // Base slide always 1 behind incoming crossfades
      const nextText = new Array(LAB_SLIDES.length).fill(0.2);

      LAB_SLIDES.forEach((_, idx) => {
        const el = textItemRefs.current[idx];
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const itemCenter = rect.top + rect.height * 0.5;

        // Text fade: crisp 1.0 in active window, smoothly dimming outside center
        const distRatio = Math.min(1, Math.abs(itemCenter - centerY) / (vh * 0.42));
        nextText[idx] = Number((1 - distRatio * 0.85).toFixed(3));

        // Background crossfade: tight transition window (vh*0.62 -> vh*0.24) prevents premature ghosting
        if (idx > 0) {
          const triggerStart = vh * 0.62;
          const triggerEnd = vh * 0.24;
          const progress = (triggerStart - rect.top) / Math.max(1, triggerStart - triggerEnd);
          nextBg[idx] = Number(Math.min(1, Math.max(0, progress)).toFixed(3));
        }
      });

      setBgOpacities(nextBg);
      setTextOpacities(nextText);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeScrollStates);
    };

    computeScrollStates();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToSlide = (e: React.MouseEvent<HTMLAnchorElement>, id: string, idx: number) => {
    e.preventDefault();
    const target = textItemRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <>
      {/* MODULE 1: Skydio Light Overview + 5-Column Anchor Pillar Grid */}
      <section className="py-20 sm:py-24 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-sub font-medium uppercase tracking-[0.2em] text-[#be8420]">
              END-TO-END ECOSYSTEM
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-[-0.02em] text-slate-900 mt-2">
              Every zone inside a single turnkey lab
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 font-sub">
              Click any pillar below to glide straight to that lab station in the interactive showcase.
            </p>
          </div>

          {/* 5-Column Caption-Above-Media Anchor Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 max-w-5xl mx-auto">
            {LAB_SLIDES.map((slide, idx) => (
              <a
                key={slide.id}
                href={`#${slide.id}`}
                onClick={(e) => scrollToSlide(e, slide.id, idx)}
                className="group relative flex flex-col justify-between rounded-xl bg-slate-50 border border-slate-200 hover:border-[#FEC44F] p-3.5 transition-all hover:shadow-lg"
              >
                <div className="mb-3.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <h3 className="font-heading text-sm font-bold text-slate-900 group-hover:text-[#be8420] transition-colors">
                      {slide.anchorTitle}
                    </h3>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#be8420] shrink-0" />
                  </div>
                  <p className="mt-1 text-xs text-slate-600 font-sub leading-snug line-clamp-3">
                    {slide.anchorDesc}
                  </p>
                </div>

                {/* Portrait 4:6 on Desktop, Landscape 6:4 on Mobile (matches Skydio proportions) */}
                <div className="relative aspect-[6/4] md:aspect-[4/6] w-full rounded-lg overflow-hidden bg-black">
                  <img
                    src={slide.anchorImage}
                    alt={slide.anchorTitle}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-200 ease-in-out"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* MODULE 2: Exact Skydio Sticky-Slider (480vh pinned viewport + crossfading layers + scrolling left-copy) */}
      <section
        ref={sliderRef}
        aria-label="Drone Lab Architecture Interactive Sticky Slider"
        className="relative w-full bg-black text-white border-b border-neutral-800"
        style={{ height: '480vh', overflowX: 'clip' }}
      >
        {/* Sticky Pinned Background Viewport (100dvh, top: 0) */}
        <div
          className="sticky top-0 w-full overflow-hidden bg-black"
          style={{ height: '100dvh' }}
        >
          {LAB_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className="absolute inset-0 w-full h-full will-change-[opacity]"
              style={{
                opacity: bgOpacities[idx] ?? (idx === 0 ? 1 : 0),
                zIndex: idx,
                pointerEvents: (bgOpacities[idx] ?? 0) > 0.5 ? 'auto' : 'none',
              }}
            >
              <img
                src={slide.bgImage}
                alt={slide.heading}
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: slide.overlayGradient }}
              />
            </div>
          ))}
        </div>

        {/* Scrolling Left-Aligned Text Track Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {LAB_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              id={slide.id}
              ref={(el) => {
                textItemRefs.current[idx] = el;
              }}
              className="relative w-full flex items-center pointer-events-auto"
              style={{ height: idx === 0 ? '100dvh' : '88dvh' }}
            >
              <div
                className="max-w-[580px] px-6 sm:px-8 md:ml-[10%] space-y-4 transition-transform duration-300"
                style={{
                  opacity: textOpacities[idx] ?? (idx === 0 ? 1 : 0.2),
                }}
              >
                <span className="inline-block text-xs font-sub font-medium uppercase tracking-[0.2em] text-[#FEC44F]">
                  {slide.kicker}
                </span>

                <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-[-0.02em] text-white leading-[1.08]">
                  {slide.heading}
                </h2>

                <p className="text-sm sm:text-base text-neutral-200 font-sub leading-relaxed">
                  {slide.body}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href={slide.ctaHref}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl font-btn text-xs bg-white/10 backdrop-blur-md border border-white/25 text-white hover:border-[#FEC44F] hover:text-[#FEC44F] transition-colors"
                  >
                    <span>{slide.ctaLabel}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>

                  {slide.secondaryCtaLabel && slide.secondaryCtaHref && (
                    <Link
                      href={slide.secondaryCtaHref}
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl font-btn text-xs bg-white/10 backdrop-blur-md border border-white/25 text-white hover:border-[#FEC44F] hover:text-[#FEC44F] transition-colors"
                    >
                      <span>{slide.secondaryCtaLabel}</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Trailing 30vh Spacer matching Skydio's unstick clearance */}
          <div style={{ height: '30vh' }} />
        </div>
      </section>
    </>
  );
};
