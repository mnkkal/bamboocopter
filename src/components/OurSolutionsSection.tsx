'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { sounds } from '@/utils/soundEffects';
import { getProductHref } from '@/lib/data/products';

export interface SolutionCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  droneName: string;
  pdpSlug?: string;
  isPhoto?: boolean;
  ctaLink: string;
}

const SOLUTIONS: SolutionCard[] = [
  {
    id: 'tactical',
    title: 'Tactical',
    subtitle: 'Precision engineered for decisive missions.',
    image: '/assets/vernik-pro.png',
    droneName: 'Vernik Pro',
    pdpSlug: 'vernik-pro',
    ctaLink: '#fleet',
  },
  {
    id: 'surveillance',
    title: 'Surveillance',
    subtitle: 'Extending vision beyond the visible.',
    image: '/assets/avika-pro.png',
    droneName: 'Avika Pro',
    pdpSlug: 'avika-pro',
    ctaLink: '#fleet',
  },
  {
    id: 'training',
    title: 'Training',
    subtitle: 'Built to master the skies.',
    image: '/assets/pilot-training-clean.jpg',
    droneName: 'Wings of India Academy',
    isPhoto: true,
    ctaLink: '#academy',
  },
  {
    id: 'interceptor',
    title: 'Interceptor Drone',
    subtitle: 'Built to counter hostile drones at speed.',
    image: '/assets/pramaan-10.png',
    droneName: 'Pramaan 10',
    pdpSlug: 'pramaan-10',
    ctaLink: '#fleet',
  },
];

// 3D Concave Cylindrical Wall geometry (mirrors insideFPV 16-slot concave cylinder)
const TOTAL_SLOTS = 16;
const SLOT_ANGLE = 360 / TOTAL_SLOTS; // 22.5 deg per panel
const CYLINDER_RADIUS = 700; // px
const DRIFT_DEG_PER_SEC = 1.65; // Gentle continuous drift ("halka-halka move kar raha hai")

interface OurSolutionsSectionProps {
  onOpenConfigurator?: (droneName?: string) => void;
}

// Wrap signed angle delta smoothly to [-180, 180)
const normalizeAngle = (deg: number) => {
  let a = ((deg + 180) % 360 + 360) % 360 - 180;
  return a;
};

export const OurSolutionsSection: React.FC<OurSolutionsSectionProps> = ({ onOpenConfigurator }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const raysCanvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([]);

  const angleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartAngleRef = useRef(0);
  const dragMovedRef = useRef(false);

  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [inView, setInView] = useState(true);
  const [titleLit, setTitleLit] = useState(false);
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50 });

  // Track viewport visibility to pause offscreen canvas & cylinder RAF
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Volumetric Overhead Light Rays Canvas (white + subtle #FEC44F hangar rays)
  useEffect(() => {
    const canvas = raysCanvasRef.current;
    if (!canvas || !inView) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rays = [
      { baseAngle: -0.36, spread: 0.14, speed: 0.35, phase: 0.0, alpha: 0.14, warm: false },
      { baseAngle: -0.18, spread: 0.11, speed: 0.42, phase: 1.4, alpha: 0.19, warm: true },
      { baseAngle: 0.0, spread: 0.18, speed: 0.28, phase: 2.6, alpha: 0.24, warm: false },
      { baseAngle: 0.19, spread: 0.12, speed: 0.38, phase: 4.1, alpha: 0.18, warm: true },
      { baseAngle: 0.38, spread: 0.15, speed: 0.31, phase: 5.2, alpha: 0.13, warm: false },
    ];

    let rafId = 0;

    const draw = (timeMs: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const t = reducedMotion ? 0 : timeMs * 0.001;
      const originX = w * 0.5;
      const originY = -h * 0.12;
      const length = h * 1.28;

      ctx.globalCompositeOperation = 'screen';

      for (const ray of rays) {
        const sway = Math.sin(t * ray.speed + ray.phase) * 0.055;
        const pulse = 0.78 + 0.22 * Math.sin(t * (ray.speed * 1.4) + ray.phase * 1.3);
        const angle = ray.baseAngle + sway;
        const halfSpread = ray.spread;

        const x1 = originX + Math.sin(angle - halfSpread) * length;
        const y1 = originY + Math.cos(angle - halfSpread) * length;
        const x2 = originX + Math.sin(angle + halfSpread) * length;
        const y2 = originY + Math.cos(angle + halfSpread) * length;

        const grad = ctx.createLinearGradient(originX, 0, (x1 + x2) * 0.5, h);
        if (ray.warm) {
          grad.addColorStop(0, `rgba(255, 255, 255, ${(ray.alpha * pulse).toFixed(3)})`);
          grad.addColorStop(0.38, `rgba(254, 196, 79, ${(ray.alpha * 0.55 * pulse).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(254, 196, 79, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${(ray.alpha * pulse).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(255, 255, 255, ${(ray.alpha * 0.35 * pulse).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }

        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [inView]);

  // 3D Concave Cylindrical Carousel Loop
  useEffect(() => {
    if (!inView) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTs = performance.now();
    let prevFrontCardIdx = -1;

    const updatePanels = (currentAngle: number) => {
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${CYLINDER_RADIUS}px) rotateY(${currentAngle.toFixed(3)}deg)`;
      }

      let bestSlot = 0;
      let minAbsDelta = 999;

      for (let k = 0; k < TOTAL_SLOTS; k++) {
        const panel = panelRefs.current[k];
        const shade = shadeRefs.current[k];
        if (!panel) continue;

        const baseSlotAngle = -k * SLOT_ANGLE;
        const delta = normalizeAngle(baseSlotAngle + currentAngle);
        const absDelta = Math.abs(delta);

        if (absDelta < minAbsDelta) {
          minAbsDelta = absDelta;
          bestSlot = k;
        }

        // Only display panels along the visible concave arc (-75° to +75°)
        if (absDelta > 74) {
          panel.style.opacity = '0';
          panel.style.pointerEvents = 'none';
          panel.classList.remove('is-front');
        } else {
          const edgeFade = absDelta > 48 ? Math.max(0, 1 - (absDelta - 48) / 26) : 1;
          panel.style.opacity = edgeFade.toFixed(3);
          panel.style.pointerEvents = 'auto';

          const isFront = absDelta < SLOT_ANGLE * 0.5;
          if (isFront) {
            panel.classList.add('is-front');
          } else {
            panel.classList.remove('is-front');
          }

          if (shade) {
            const shadeVal = Math.min(0.55, (absDelta / 67.5) * 0.45 + 0.04);
            shade.style.setProperty('--shade', isFront ? '0' : shadeVal.toFixed(3));
          }
        }
      }

      const modIdx = bestSlot % SOLUTIONS.length;
      if (modIdx !== prevFrontCardIdx) {
        prevFrontCardIdx = modIdx;
        setActiveCardIdx(modIdx);
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (targetAngleRef.current !== null && !isDraggingRef.current) {
        const diff = targetAngleRef.current - angleRef.current;
        if (Math.abs(diff) < 0.08) {
          angleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
        } else {
          angleRef.current += diff * 0.1;
        }
      } else if (!reducedMotion && !isPausedRef.current && !isDraggingRef.current) {
        angleRef.current += DRIFT_DEG_PER_SEC * dt;
      }

      updatePanels(angleRef.current);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [inView]);

  // Step rotate clockwise or counter-clockwise by 1 slot (22.5°)
  const stepCylinder = useCallback((dir: 1 | -1) => {
    const base = targetAngleRef.current ?? angleRef.current;
    const nearestSlot = Math.round(base / SLOT_ANGLE);
    targetAngleRef.current = (nearestSlot + dir) * SLOT_ANGLE;
  }, []);

  // Align nearest slot matching requested solution index (0..3)
  const goToSolution = useCallback((solIdx: number) => {
    const cur = targetAngleRef.current ?? angleRef.current;
    const nearestSlot = Math.round(cur / SLOT_ANGLE);
    const curMod = ((nearestSlot % SOLUTIONS.length) + SOLUTIONS.length) % SOLUTIONS.length;
    let deltaSlots = solIdx - curMod;
    if (deltaSlots > 2) deltaSlots -= SOLUTIONS.length;
    if (deltaSlots < -2) deltaSlots += SOLUTIONS.length;
    targetAngleRef.current = (nearestSlot + deltaSlots) * SLOT_ANGLE;
  }, []);

  const rotateSlotToFront = useCallback((slotIdx: number) => {
    const target = slotIdx * SLOT_ANGLE;
    const cur = angleRef.current;
    const diff = normalizeAngle(target - cur);
    targetAngleRef.current = cur + diff;
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow clicking buttons inside cards cleanly without triggering drag
    if ((e.target as HTMLElement).closest('button')) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    setIsDragging(true);
    targetAngleRef.current = null;
    dragStartXRef.current = e.clientX;
    dragStartAngleRef.current = angleRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) dragMovedRef.current = true;
    angleRef.current = dragStartAngleRef.current + dx * 0.14;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (dragMovedRef.current) {
      // Gently snap toward closest panel slot after drag release
      const nearest = Math.round(angleRef.current / SLOT_ANGLE) * SLOT_ANGLE;
      targetAngleRef.current = nearest;
    }
  };

  const handleCardExplore = (sol: SolutionCard) => {
    sounds.playLock();
    if (sol.pdpSlug && typeof window !== 'undefined') {
      window.open(getProductHref(sol.pdpSlug), '_blank', 'noopener,noreferrer');
      return;
    }
    if (onOpenConfigurator && sol.droneName) {
      onOpenConfigurator(sol.droneName);
    } else {
      const el = document.querySelector(sol.ctaLink);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTitleMouseMove = (e: React.MouseEvent<HTMLHeadingElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotPos({ x, y });
  };

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="relative bg-[#000000] text-white overflow-hidden isolation-auto py-16 sm:py-20 border-t border-white/10 select-none"
    >
      {/* 1. Background Volumetric Light Rays Canvas (insideFPV overhead beam rays) */}
      <canvas
        ref={raysCanvasRef}
        width={960}
        height={560}
        className="pointer-events-none absolute inset-0 w-full h-full object-cover z-0 opacity-80 blur-[24px]"
      />

      {/* Overhead Atmospheric Radial Glow Core */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[780px] max-w-full h-[320px] rounded-full blur-[80px] z-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 25%, rgba(255,255,255,0.22) 0%, rgba(254,196,79,0.1) 45%, transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2. Section Heading with Blur-In Reveal & Interactive Cursor Spotlight */}
        <motion.div
          initial={{ opacity: 0, filter: 'blur(10px)', y: 18 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center max-w-2xl mx-auto mb-6 sm:mb-8"
        >
          <span className="block text-[10px] font-mono font-bold tracking-[0.26em] uppercase text-[#FEC44F] mb-2">
            SOVEREIGN UAV CAPABILITIES
          </span>

          <h2
            ref={titleRef}
            onMouseEnter={() => setTitleLit(true)}
            onMouseLeave={() => setTitleLit(false)}
            onMouseMove={handleTitleMouseMove}
            className="relative inline-block text-4xl sm:text-5xl lg:text-[54px] font-semibold font-heading tracking-[-0.03em] leading-[1.06] cursor-default"
          >
            <span
              className={`transition-opacity duration-500 ${
                titleLit ? 'text-white/45' : 'text-white'
              }`}
            >
              Our Solutions
            </span>

            {/* Cursor-tracking white + #FEC44F spotlight text overlay */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-clip-text text-transparent transition-opacity duration-500 ${
                titleLit ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `radial-gradient(190px circle at ${spotPos.x}% ${spotPos.y}%, #ffffff 0%, #FEC44F 42%, rgba(255,255,255,0.18) 80%)`,
                filter: 'drop-shadow(0 0 14px rgba(255,255,255,0.35))',
              }}
            >
              Our Solutions
            </span>
          </h2>
        </motion.div>
      </div>

      {/* 3. Desktop 3D Concave Cylindrical Wall (>= 700px) */}
      <div
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`hidden md:flex relative z-10 w-screen left-1/2 -translate-x-1/2 h-[460px] items-center justify-center overflow-hidden touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          perspective: '2236px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          ref={ringRef}
          className="relative w-[252px] h-[400px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `translateZ(${CYLINDER_RADIUS}px) rotateY(0deg)`,
          }}
        >
          {Array.from({ length: TOTAL_SLOTS }).map((_, slotIdx) => {
            const sol = SOLUTIONS[slotIdx % SOLUTIONS.length];
            return (
              <div
                key={slotIdx}
                ref={(el) => {
                  panelRefs.current[slotIdx] = el;
                }}
                onClick={() => {
                  if (dragMovedRef.current) return;
                  if (panelRefs.current[slotIdx]?.classList.contains('is-front')) {
                    handleCardExplore(sol);
                  } else {
                    sounds.playBlip(700, 0.03);
                    rotateSlotToFront(slotIdx);
                  }
                }}
                className="ifs-panel group absolute inset-0 w-[252px] h-[400px] rounded-[20px] transition-shadow"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: `rotateY(${-slotIdx * SLOT_ANGLE}deg) translateZ(${-CYLINDER_RADIUS}px)`,
                }}
              >
                {/* Frosted Glassmorphic Product Card */}
                <div
                  className="relative w-full h-full rounded-[20px] p-5 flex flex-col justify-between overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(160deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0.09) 100%)',
                    backdropFilter: 'blur(20px) saturate(160%)',
                    WebkitBackdropFilter: 'blur(20px) saturate(160%)',
                    boxShadow:
                      'inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.14), 0 24px 60px rgba(0,0,0,0.48)',
                  }}
                >
                  {/* Top-left Glass Specular Sheen */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(120% 60% at 20% 0%, rgba(255,255,255,0.2), rgba(255,255,255,0) 55%)',
                    }}
                  />

                  {/* Angular Depth Shade Overlay */}
                  <div
                    ref={(el) => {
                      shadeRefs.current[slotIdx] = el;
                    }}
                    className="ifs-panel-shade pointer-events-none absolute inset-0 bg-black z-20"
                  />

                  {/* 1:1 Inset Studio Image Tile */}
                  <div className="relative z-10 w-full aspect-square rounded-[14px] overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#eef0f4] to-[#dfe2e8] shadow-[0_14px_30px_rgba(0,0,0,0.35),inset_0_0_0_1px_rgba(0,0,0,0.04)] flex items-center justify-center p-3">
                    <img
                      src={sol.image}
                      alt={sol.title}
                      draggable={false}
                      className={`w-full h-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] ${
                        sol.isPhoto ? 'object-cover rounded-lg' : 'object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.22)]'
                      }`}
                    />
                  </div>

                  {/* Card Copy & Chamfered Key CTA */}
                  <div className="relative z-10 text-center flex flex-col items-center pt-3 pb-1">
                    <h3 className="font-heading text-[20px] font-semibold text-white tracking-tight leading-tight group-hover:text-[#FEC44F] transition-colors">
                      {sol.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] text-white/70 font-sub leading-snug line-clamp-2 min-h-[34px]">
                      {sol.subtitle}
                    </p>
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCardExplore(sol);
                        }}
                        className="ifs-key"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Mobile Touch Snap Track (< 700px) */}
      <div className="md:hidden relative z-10 flex gap-3.5 overflow-x-auto snap-x snap-mandatory px-[11vw] pb-4 scrollbar-none">
        {SOLUTIONS.map((sol) => (
          <div
            key={sol.id}
            onClick={() => handleCardExplore(sol)}
            className="snap-center shrink-0 w-[78vw] max-w-[300px] h-[390px] rounded-[20px] p-5 flex flex-col justify-between relative overflow-hidden"
            style={{
              background:
                'linear-gradient(160deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0.09) 100%)',
              backdropFilter: 'blur(20px)',
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.14), 0 20px 50px rgba(0,0,0,0.45)',
            }}
          >
            <div className="w-full aspect-square rounded-[14px] overflow-hidden bg-gradient-to-b from-white to-[#dfe2e8] flex items-center justify-center p-3">
              <img
                src={sol.image}
                alt={sol.title}
                className={`w-full h-full ${sol.isPhoto ? 'object-cover rounded-lg' : 'object-contain'}`}
              />
            </div>
            <div className="text-center flex flex-col items-center pt-3">
              <h3 className="font-heading text-xl font-semibold text-white">{sol.title}</h3>
              <p className="mt-1 text-xs text-white/75 font-sub line-clamp-2">{sol.subtitle}</p>
              <button type="button" className="ifs-key mt-3">
                <span>Explore</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 5. Frosted Glass Pill Controls (< • — • • >) */}
      <div className="hidden md:flex relative z-20 justify-center mt-2">
        <div
          className="inline-flex items-center gap-[18px] p-2 rounded-full border border-white/15 shadow-xl"
          style={{
            background: 'rgba(255, 255, 255, 0.07)',
            backdropFilter: 'blur(16px) saturate(150%)',
            WebkitBackdropFilter: 'blur(16px) saturate(150%)',
          }}
        >
          <button
            type="button"
            onClick={() => {
              sounds.playBlip(650, 0.03);
              stepCylinder(-1);
            }}
            aria-label="Previous solution card"
            className="w-11 h-11 rounded-full bg-white/[0.08] border border-white/[0.18] text-white hover:bg-white/20 hover:border-[#FEC44F] hover:text-[#FEC44F] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5 px-1">
            {SOLUTIONS.map((sol, idx) => {
              const active = idx === activeCardIdx;
              return (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => {
                    sounds.playBlip(720, 0.03);
                    goToSolution(idx);
                  }}
                  aria-label={`Go to ${sol.title}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-6 bg-[#FEC44F]' : 'w-2 bg-white/30 hover:bg-white/55'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              sounds.playBlip(750, 0.03);
              stepCylinder(1);
            }}
            aria-label="Next solution card"
            className="w-11 h-11 rounded-full bg-white/[0.08] border border-white/[0.18] text-white hover:bg-white/20 hover:border-[#FEC44F] hover:text-[#FEC44F] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
