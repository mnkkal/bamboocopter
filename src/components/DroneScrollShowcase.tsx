'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useScroll, motion } from 'framer-motion';
import {
  DoorOpen,
  Cpu,
  Monitor,
  Wrench,
  ShieldCheck,
  Play,
  Layers,
  Sliders,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { sounds } from '@/utils/soundEffects';

interface ShowcaseProps {
  onOpenConfigurator?: (droneName?: string) => void;
}

interface LabStage {
  id: number;
  label: string;
  shortTag: string;
  title: string;
  subtitle: string;
  chips: string[];
  progressTarget: number;
  icon: React.ElementType;
}

const TOTAL_FRAMES = 160;

const LAB_STAGES: LabStage[] = [
  {
    id: 0,
    label: '01 GATE ENTRY',
    shortTag: 'ZONE 01 // LAB ENTRANCE',
    title: 'STEP INSIDE OUR DRONE LAB',
    subtitle: 'Walk straight through the bay doors into a turnkey aerospace facility built for universities and defence.',
    chips: ['TURNKEY LAB SETUP', 'AEROSPACE TOOL WALL', 'CLASSROOM + R&D'],
    progressTarget: 0.04,
    icon: DoorOpen,
  },
  {
    id: 1,
    label: '02 FLEET BAY',
    shortTag: 'ZONE 02 // CUSTOM UAV BENCH',
    title: 'CUSTOM DRONES & AVIONICS',
    subtitle: 'Hands-on tactical FPV rigs, digital goggles, multi-chemistry chargers & diagnostic benches.',
    chips: ['CUSTOM BUILT DRONES', 'FPV GOGGLES & RADIOS', 'POWER TELEMETRY'],
    progressTarget: 0.28,
    icon: Cpu,
  },
  {
    id: 2,
    label: '03 SIMULATOR',
    shortTag: 'ZONE 03 // FLIGHT & CAD DESK',
    title: 'PRE-FLIGHT SIM & CONFIG',
    subtitle: 'Dual-monitor workstation for aerodynamic CAD, PID tuning & realistic mission rehearsal.',
    chips: ['FLIGHT SIMULATOR', 'BETAFLIGHT / ARDUPILOT', 'TELEMETRY CALIBRATION'],
    progressTarget: 0.48,
    icon: Monitor,
  },
  {
    id: 3,
    label: '04 ASSEMBLY',
    shortTag: 'ZONE 04 // PRODUCTION LINE',
    title: 'ESD ASSEMBLY WORKSTATIONS',
    subtitle: 'Anti-static soldering stations, carbon airframe assembly desks & heavy-lift payload integration.',
    chips: ['ESD SOLDERING BAYS', 'MICRO-OPTIC INSPECTION', 'PRAMAAN RIG BAY'],
    progressTarget: 0.67,
    icon: Wrench,
  },
  {
    id: 4,
    label: '05 FLIGHT CAGE',
    shortTag: 'ZONE 05 // SAFETY NET ARENA',
    title: 'INDOOR TEST & SAFETY NET',
    subtitle: 'Dedicated enclosed test flight zone with H-pad markers for hover calibration & safe maiden sorties.',
    chips: ['ENCLOSED SAFETY NET', 'H-PAD FLIGHT ZONE', 'ZERO-RISK TESTING'],
    progressTarget: 0.88,
    icon: ShieldCheck,
  },
];

const padFrame = (num: number) => String(Math.min(Math.max(num, 1), TOTAL_FRAMES)).padStart(3, '0');

export const DroneScrollShowcase: React.FC<ShowcaseProps> = ({ onOpenConfigurator }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [mode, setMode] = useState<'scroll' | 'video'>('scroll');
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [framesLoaded, setFramesLoaded] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(-1);
  const currentFloatFrameRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Preload WebP frames progressively (prioritizing keyframes first, then filling in)
  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;

    const loadFrame = (idx: number) => {
      if (cancelled || imagesRef.current[idx]) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = `/assets/lab-frames/frame-${padFrame(idx + 1)}.webp`;
      img.onload = () => {
        if (cancelled) return;
        loadedCount += 1;
        setFramesLoaded(loadedCount);
        // Paint immediately if canvas hasn't drawn initial frame yet
        if (idx === 0 && renderedFrameRef.current === -1 && canvasRef.current) {
          const ctx = canvasRef.current.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvasRef.current.width, canvasRef.current.height);
            renderedFrameRef.current = 0;
          }
        }
      };
      imagesRef.current[idx] = img;
    };

    // Pass 1: Keyframes every 8 frames for instant scrub readiness
    for (let i = 0; i < TOTAL_FRAMES; i += 8) {
      loadFrame(i);
    }

    // Pass 2: Remaining intermediate frames staggered slightly to avoid blocking main thread
    const timer = setTimeout(() => {
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (i % 8 !== 0) loadFrame(i);
      }
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  // Track scroll progress -> target frame & active lab zone
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      const clamped = Math.min(Math.max(v, 0), 1);
      setScrollPercent(Math.round(clamped * 100));
      targetFrameRef.current = clamped * (TOTAL_FRAMES - 1);

      let stageIdx = 0;
      if (clamped >= 0.78) stageIdx = 4;
      else if (clamped >= 0.58) stageIdx = 3;
      else if (clamped >= 0.42) stageIdx = 2;
      else if (clamped >= 0.18) stageIdx = 1;
      else stageIdx = 0;

      setActiveStageIdx(stageIdx);
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  // Smooth RAF canvas rendering loop (interpolates frame transitions when scrolling fast)
  useEffect(() => {
    if (mode !== 'scroll') return;

    let rafId = 0;

    const findNearestReadyImage = (targetIdx: number): HTMLImageElement | null => {
      const exact = imagesRef.current[targetIdx];
      if (exact && exact.complete && exact.naturalWidth > 0) return exact;

      // Nearest fallback frame if exact frame hasn't finished decoding yet
      for (let offset = 1; offset < 20; offset++) {
        const prev = targetIdx - offset;
        if (prev >= 0) {
          const pImg = imagesRef.current[prev];
          if (pImg && pImg.complete && pImg.naturalWidth > 0) return pImg;
        }
        const next = targetIdx + offset;
        if (next < TOTAL_FRAMES) {
          const nImg = imagesRef.current[next];
          if (nImg && nImg.complete && nImg.naturalWidth > 0) return nImg;
        }
      }
      return null;
    };

    const renderLoop = () => {
      const target = targetFrameRef.current;
      const diff = target - currentFloatFrameRef.current;
      currentFloatFrameRef.current += diff * 0.22;

      const desiredIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentFloatFrameRef.current))
      );

      if (desiredIdx !== renderedFrameRef.current) {
        const canvas = canvasRef.current;
        if (canvas) {
          const img = findNearestReadyImage(desiredIdx);
          if (img) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              renderedFrameRef.current = desiredIdx;
              setCurrentFrame(desiredIdx + 1);
            }
          }
        }
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(rafId);
  }, [mode]);

  const jumpToStage = (stage: LabStage) => {
    sounds.playLock();
    if (mode !== 'scroll') setMode('scroll');
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: docTop + scrollable * stage.progressTarget,
      behavior: 'smooth',
    });
  };

  const activeStage = LAB_STAGES[activeStageIdx];
  const ActiveIcon = activeStage.icon;

  return (
    <section
      id="transitions-3d"
      ref={containerRef}
      className="relative h-[440vh] w-full bg-[#000000] text-white border-t border-slate-800/80"
    >
      <div id="drone-lab-tour" className="absolute top-0" />

      {/* Sticky Fullscreen Viewport Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Background Media Layer: Scroll-Scrubbed Canvas OR Full Video Tour */}
        <div className="absolute inset-0 bg-black">
          {mode === 'scroll' ? (
            <>
              <canvas
                ref={canvasRef}
                width={1280}
                height={714}
                className="w-full h-full object-cover"
              />
              {/* Initial fast poster behind canvas before first frame paints */}
              {renderedFrameRef.current === -1 && (
                <img
                  src="/assets/lab-frames/frame-001.webp"
                  alt="Bamboo Copter Drone Lab Entrance"
                  className="absolute inset-0 w-full h-full object-cover -z-0"
                />
              )}
            </>
          ) : (
            <video
              ref={videoRef}
              src="/assets/office-visit.mp4"
              poster="/assets/office-visit-poster.jpg"
              autoPlay
              controls
              muted={isMuted}
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          )}

          {/* Subtle Top & Bottom Cinematic Vignettes for HUD Legibility */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#000000]/90 via-[#000000]/45 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[#000000]/95 via-[#000000]/60 to-transparent" />
        </div>

        {/* Top HUD Mode Bar (Tag pills removed for unobstructed animation) */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 flex flex-wrap items-center justify-end gap-3">
          {/* Mode Toggle: Scroll Walkthrough vs Full Video Player */}
          <div className="flex items-center gap-2">
            <div className="flex items-center p-1 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 text-[11px] font-mono">
              <button
                onClick={() => {
                  sounds.playBlip(720, 0.04);
                  setMode('scroll');
                }}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                  mode === 'scroll'
                    ? 'bg-[#FEC44F] text-black font-bold shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Scroll Walkthrough</span>
              </button>
              <button
                onClick={() => {
                  sounds.playBlip(760, 0.04);
                  setMode('video');
                }}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                  mode === 'video'
                    ? 'bg-[#FEC44F] text-black font-bold shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                <span>Full Video</span>
              </button>
            </div>

            {mode === 'video' && (
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 text-slate-200 hover:border-[#FEC44F] cursor-pointer"
                title={isMuted ? 'Unmute audio' : 'Mute audio'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#FEC44F]" />}
              </button>
            )}
          </div>
        </div>

        {/* Bottom Interactive Stage Telemetry & Jump Bar */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            {/* Compact Floating Telemetry Card (keeps center room view unobstructed) */}
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-xl rounded-2xl bg-[#0a0a0a]/85 backdrop-blur-xl border border-white/15 p-4 sm:p-5 shadow-2xl"
            >
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {activeStage.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 font-sub leading-relaxed">
                {activeStage.subtitle}
              </p>
            </motion.div>

            {/* Quick Action CTA */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  sounds.playLock();
                  if (onOpenConfigurator) {
                    onOpenConfigurator('Turnkey Drone Lab Setup');
                  } else {
                    const el = document.querySelector('#contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-[#FEC44F] text-black hover:bg-[#fed060] transition-all shadow-lg cursor-pointer"
              >
                <Sliders className="w-4 h-4" />
                <span>Setup Drone Lab At Your Campus</span>
              </button>
            </div>
          </div>

          {/* Interactive Stage Jump Pills & Scroll Progress Bar */}
          <div className="rounded-2xl bg-[#0a0a0a]/85 backdrop-blur-xl border border-white/15 p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none flex-1">
              {LAB_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    onClick={() => jumpToStage(stage)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] sm:text-[11px] font-mono whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#FEC44F] text-black font-bold shadow-xs'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {stage.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 sm:min-w-[200px]">
              <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-[#FEC44F] transition-all duration-100 rounded-full"
                  style={{ width: `${scrollPercent}%` }}
                />
              </div>
              <span className="text-[11px] font-mono font-bold text-[#FEC44F] min-w-[42px] text-right">
                {scrollPercent}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
