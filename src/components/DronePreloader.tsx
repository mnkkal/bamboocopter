'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const ASSEMBLY_PHASES = [
  'SYS_INIT // WIREFRAME BLUEPRINT SCHEMATIC',
  'ARMING TORAY 3K CARBON CHASSIS TRUSSES',
  'LOCKING 2500KV STATORS & PROPELLER GUARDS',
  'ALIGNING STM32 H7 FLIGHT STACK & GIMBAL',
  'MISSION SYSTEMS READY // BAMBOO COPTER',
];

export const DronePreloader: React.FC = () => {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  const isAdmin = pathname?.startsWith('/admin');

  useEffect(() => {
    if (isAdmin) {
      setVisible(false);
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setVisible(false);
      return;
    }

    let frameId = 0;
    const start = performance.now();
    const minDuration = 2200; // Smooth 0 -> 100% golden wireframe-to-carbon sweep
    const hardCap = 2900;

    const tick = (now: number) => {
      const elapsed = now - start;
      const docReady = document.readyState === 'complete';
      const rawPct = Math.min(100, (elapsed / minDuration) * 100);
      // Ease out slightly near 100%
      const eased = 100 * (1 - Math.pow(1 - rawPct / 100, 1.35));
      setProgress(Math.min(100, Math.round(eased)));

      if ((rawPct >= 100 && docReady) || elapsed >= hardCap) {
        setProgress(100);
        setTimeout(() => setVisible(false), 240);
        return;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isAdmin]);

  if (isAdmin) return null;

  const phaseIndex = Math.min(
    ASSEMBLY_PHASES.length - 1,
    Math.floor((progress / 100) * ASSEMBLY_PHASES.length)
  );

  // Split-beam reveals assembled carbon quadcopter on the LEFT of the sweeping laser,
  // while golden CAD wireframe schematic stays ahead on the RIGHT (0% -> 100%)
  const beamPct = Math.min(100, Math.max(0, progress));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="drone-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#000000] text-white select-none overflow-hidden px-5 sm:px-10 py-6 sm:py-8"
          aria-label="Loading Bamboo Copter Drone Systems"
        >
          {/* Workbench Schematic Perspective Grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(254, 196, 79, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(254, 196, 79, 0.08) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 48%, rgba(254, 196, 79, 0.14) 0%, rgba(0, 0, 0, 0) 62%)',
            }}
          />

          {/* Top Left Telemetry HUD (Matches reference schematic aesthetic) */}
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="font-mono text-[10px] sm:text-xs tracking-[0.16em] uppercase space-y-1">
              <div className="text-[#FEC44F] font-bold">
                SOVEREIGN AEROSPACE &amp; FPV // BAMBOO COPTER
              </div>
              <div className="text-neutral-300">{ASSEMBLY_PHASES[phaseIndex]}</div>
              <div className="text-[#FEC44F] font-bold">
                SYS_PRE_FLIGHT_{progress}%
              </div>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-neutral-500 hover:text-[#FEC44F] transition-colors cursor-pointer px-3 py-1.5 rounded-lg border border-neutral-800 hover:border-[#FEC44F]/50 bg-black/60"
            >
              Skip &rarr;
            </button>
          </div>

          {/* Centerpiece: Sweeping Golden CAD Wireframe -> Solid Matte-Carbon Quadcopter */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-2">
            <div className="relative w-full max-w-[540px] aspect-[16/10] flex items-center justify-center">
              {/* Isometric / Precision Schematic Coordinate Floor Ring */}
              <div className="pointer-events-none absolute inset-x-10 bottom-4 h-16 rounded-[100%] border border-[#FEC44F]/20 bg-[#FEC44F]/[0.03]" />

              {/* LAYER A (Base): Golden Exploded CAD Wireframe Schematic */}
              <svg
                viewBox="0 0 640 380"
                className="w-full h-full drop-shadow-[0_0_16px_rgba(254,196,79,0.28)]"
              >
                {/* Technical Callout Dimension Lines */}
                <g stroke="#FEC44F" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 4" fill="none">
                  <line x1="90" y1="86" x2="550" y2="86" />
                  <line x1="90" y1="294" x2="550" y2="294" />
                  <line x1="150" y1="54" x2="150" y2="326" />
                  <line x1="490" y1="54" x2="490" y2="326" />
                  <line x1="175" y1="115" x2="175" y2="68" />
                  <line x1="465" y1="115" x2="465" y2="68" />
                </g>

                {/* X-Frame Wireframe Trusses */}
                <g stroke="#FEC44F" strokeWidth="1.6" fill="none" opacity="0.9">
                  <path d="M168 118 L280 176 L360 176 L472 118 L484 134 L374 192 L484 252 L472 268 L360 208 L280 208 L168 268 L156 252 L266 192 L156 134 Z" />
                  {/* Wireframe Prop Guards */}
                  <circle cx="152" cy="122" r="56" strokeDasharray="6 4" />
                  <circle cx="488" cy="122" r="56" strokeDasharray="6 4" />
                  <circle cx="152" cy="264" r="56" strokeDasharray="6 4" />
                  <circle cx="488" cy="264" r="56" strokeDasharray="6 4" />
                  {/* Brushless Stator Wireframes */}
                  {[
                    [152, 122],
                    [488, 122],
                    [152, 264],
                    [488, 264],
                  ].map(([cx, cy], idx) => (
                    <g key={idx}>
                      <circle cx={cx} cy={cy} r="22" />
                      <circle cx={cx} cy={cy} r="10" strokeDasharray="3 2" />
                      <ellipse cx={cx} cy={cy} rx="46" ry="8" transform={`rotate(${idx % 2 === 0 ? 22 : -22} ${cx} ${cy})`} />
                      <ellipse cx={cx} cy={cy} rx="46" ry="8" transform={`rotate(${idx % 2 === 0 ? -38 : 38} ${cx} ${cy})`} />
                    </g>
                  ))}
                  {/* Central Stack & Top Canopy Blueprint */}
                  <rect x="262" y="156" width="116" height="68" rx="14" />
                  <rect x="278" y="170" width="84" height="40" rx="8" strokeDasharray="4 3" />
                  {/* Micro Bolts Floating in Wireframe */}
                  <rect x="274" y="128" width="6" height="10" rx="1" />
                  <rect x="360" y="128" width="6" height="10" rx="1" />
                  <circle cx="320" cy="190" r="14" />
                </g>
              </svg>

              {/* LAYER B (Revealed by Scan Beam 0% -> 100%): Solid Matte-Carbon Assembled Drone */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  clipPath: `inset(0 ${100 - beamPct}% 0 0)`,
                }}
              >
                <svg viewBox="0 0 640 380" className="w-full h-full">
                  <defs>
                    <linearGradient id="carbonGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#262626" />
                      <stop offset="50%" stopColor="#141414" />
                      <stop offset="100%" stopColor="#090909" />
                    </linearGradient>
                  </defs>

                  {/* Ducted Carbon Prop Shrouds */}
                  {[
                    [152, 122],
                    [488, 122],
                    [152, 264],
                    [488, 264],
                  ].map(([cx, cy], idx) => (
                    <circle
                      key={`shroud-${idx}`}
                      cx={cx}
                      cy={cy}
                      r="56"
                      fill="none"
                      stroke="#1f1f1f"
                      strokeWidth="8"
                    />
                  ))}

                  {/* Solid X-Frame Carbon Plates */}
                  <path
                    d="M168 118 L280 176 L360 176 L472 118 L484 134 L374 192 L484 252 L472 268 L360 208 L280 208 L168 268 L156 252 L266 192 L156 134 Z"
                    fill="url(#carbonGrad)"
                    stroke="#333333"
                    strokeWidth="2"
                  />

                  {/* Glowing Copper/Amber Brushless Stators & Spinning Blades */}
                  {[
                    [152, 122],
                    [488, 122],
                    [152, 264],
                    [488, 264],
                  ].map(([cx, cy], idx) => (
                    <g key={`motor-${idx}`}>
                      <circle cx={cx} cy={cy} r="22" fill="#181818" stroke="#FEC44F" strokeWidth="2.5" />
                      <circle cx={cx} cy={cy} r="13" fill="#b47b16" opacity="0.85" />
                      <g
                        style={{
                          transformOrigin: `${cx}px ${cy}px`,
                          animation: 'spin 0.45s linear infinite',
                        }}
                      >
                        <ellipse cx={cx} cy={cy} rx="48" ry="6" fill="#2b2b2b" stroke="#FEC44F" strokeOpacity="0.6" strokeWidth="1" />
                        <ellipse cx={cx} cy={cy} rx="6" ry="48" fill="#2b2b2b" stroke="#FEC44F" strokeOpacity="0.6" strokeWidth="1" />
                      </g>
                      <circle cx={cx} cy={cy} r="5.5" fill="#FEC44F" />
                    </g>
                  ))}

                  {/* Center Top Canopy with Amber Edge Seam */}
                  <rect
                    x="258"
                    y="152"
                    width="124"
                    height="76"
                    rx="16"
                    fill="url(#carbonGrad)"
                    stroke="#FEC44F"
                    strokeWidth="2.2"
                  />
                  {/* Forward Thermal / FPV Gimbal Pod */}
                  <rect x="302" y="138" width="36" height="18" rx="6" fill="#FEC44F" />
                  <circle cx="320" cy="147" r="5" fill="#050505" />
                  {/* Brand Top Plate */}
                  <text
                    x="320"
                    y="194"
                    textAnchor="middle"
                    fill="#FEC44F"
                    fontFamily="monospace"
                    fontSize="11"
                    fontWeight="bold"
                    letterSpacing="2"
                  >
                    BAMBOO COPTER
                  </text>
                </svg>
              </div>

              {/* Vertical Golden Assembly Scan Laser Beam */}
              <div
                className="pointer-events-none absolute inset-y-4 w-[2px] bg-[#FEC44F] shadow-[0_0_24px_6px_rgba(254,196,79,0.75)] z-20"
                style={{ left: `${beamPct}%` }}
              >
                <div className="absolute -top-2 -left-[3px] w-2 h-2 rounded-full bg-[#FEC44F]" />
                <div className="absolute -bottom-2 -left-[3px] w-2 h-2 rounded-full bg-[#FEC44F]" />
              </div>
            </div>
          </div>

          {/* Bottom Techkriti-Style 0% —————————— 100% Horizontal Telemetry Loader Track */}
          <div className="relative z-10 max-w-4xl w-full mx-auto pb-2">
            <div className="flex items-center gap-4 sm:gap-6 font-mono">
              <span className="text-xs sm:text-sm font-bold text-[#FEC44F] shrink-0">
                0%
              </span>

              <div className="relative flex-1 h-[3px] bg-neutral-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#b9831a] via-[#FEC44F] to-[#ffe6a3] rounded-full shadow-[0_0_16px_rgba(254,196,79,0.85)]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <span className="text-xs sm:text-sm font-bold text-white min-w-[46px] text-right shrink-0">
                {progress}%
              </span>
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
              <span>BAMBOO COPTER // INDIGENOUS UAV ASSEMBLY</span>
              <span>TARGET // 100%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
