'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  DoorOpen,
  Cpu,
  Monitor,
  Wrench,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { sounds } from '@/utils/soundEffects';

interface ShowcaseProps {
  onOpenConfigurator?: (droneName?: string) => void;
}

interface LabStage {
  id: number;
  label: string;
  title: string;
  subtitle: string;
  progressRatio: number;
  icon: React.ElementType;
}

const LAB_STAGES: LabStage[] = [
  {
    id: 0,
    label: '01 GATE ENTRY',
    title: 'STEP INSIDE OUR DRONE LAB',
    subtitle: 'Walk straight through the bay doors into a turnkey aerospace facility built for universities and defence.',
    progressRatio: 0.0,
    icon: DoorOpen,
  },
  {
    id: 1,
    label: '02 FLEET BAY',
    title: 'CUSTOM DRONES & AVIONICS',
    subtitle: 'Hands-on tactical FPV rigs, digital goggles, multi-chemistry chargers & diagnostic benches.',
    progressRatio: 0.22,
    icon: Cpu,
  },
  {
    id: 2,
    label: '03 SIMULATOR',
    title: 'PRE-FLIGHT SIM & CONFIG',
    subtitle: 'Dual-monitor workstation for aerodynamic CAD, PID tuning & realistic mission rehearsal.',
    progressRatio: 0.44,
    icon: Monitor,
  },
  {
    id: 3,
    label: '04 ASSEMBLY',
    title: 'ESD ASSEMBLY WORKSTATIONS',
    subtitle: 'Anti-static soldering stations, carbon airframe assembly desks & heavy-lift payload integration.',
    progressRatio: 0.66,
    icon: Wrench,
  },
  {
    id: 4,
    label: '05 FLIGHT CAGE',
    title: 'INDOOR TEST & SAFETY NET',
    subtitle: 'Dedicated enclosed test flight zone with H-pad markers for hover calibration & safe maiden sorties.',
    progressRatio: 0.84,
    icon: ShieldCheck,
  },
];

export const DroneScrollShowcase: React.FC<ShowcaseProps> = ({ onOpenConfigurator }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  // Continuous lag-free native video playback synced cleanly to lab stage indicators
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    vid.play().catch(() => {});

    const onTimeUpdate = () => {
      if (!vid.duration || Number.isNaN(vid.duration)) return;
      const ratio = vid.currentTime / vid.duration;
      let nextIdx = 0;
      for (let i = LAB_STAGES.length - 1; i >= 0; i--) {
        if (ratio >= LAB_STAGES[i].progressRatio) {
          nextIdx = i;
          break;
        }
      }
      setActiveStageIdx(nextIdx);
    };

    vid.addEventListener('timeupdate', onTimeUpdate);
    return () => vid.removeEventListener('timeupdate', onTimeUpdate);
  }, []);

  const jumpToStage = (stage: LabStage) => {
    sounds.playLock();
    setActiveStageIdx(stage.id);
    const vid = videoRef.current;
    if (vid && vid.duration && !Number.isNaN(vid.duration)) {
      vid.currentTime = vid.duration * stage.progressRatio;
      vid.play().catch(() => {});
    }
  };

  const activeStage = LAB_STAGES[activeStageIdx];

  return (
    <section
      id="transitions-3d"
      className="relative w-full bg-[#000000] text-white border-t border-slate-800/80 overflow-hidden"
    >
      <div id="drone-lab-tour" className="absolute top-0" />

      {/* Smooth Continuous Hardware-Accelerated Video Walkthrough Viewport */}
      <div className="relative h-[82vh] min-h-[540px] max-h-[820px] w-full overflow-hidden flex flex-col justify-end">
        <div className="absolute inset-0 bg-black">
          <video
            ref={videoRef}
            src="/assets/office-visit.mp4"
            poster="/assets/office-visit-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#000000]/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#000000]/95 via-[#000000]/65 to-transparent" />
        </div>

        {/* Bottom Floating Walkthrough Stage Card & Quick Zone Tabs */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="max-w-xl rounded-2xl bg-[#0a0a0a]/85 backdrop-blur-xl border border-white/15 p-4 sm:p-5 shadow-2xl"
            >
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-[-0.02em]">
                {activeStage.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 font-sub leading-relaxed">
                {activeStage.subtitle}
              </p>
            </motion.div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  sounds.playLock();
                  if (onOpenConfigurator) {
                    onOpenConfigurator('Turnkey Drone Lab Setup');
                  } else {
                    const el = document.querySelector('#contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-btn text-xs bg-[#FEC44F] text-black hover:bg-[#fed060] transition-all shadow-lg cursor-pointer"
              >
                <Sliders className="w-4 h-4" />
                <span>Setup Drone Lab At Your Campus</span>
              </button>
            </div>
          </div>

          {/* Clickable Lab Zone Switcher Pills */}
          <div className="rounded-2xl bg-[#0a0a0a]/85 backdrop-blur-xl border border-white/15 p-2.5 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {LAB_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              const StageIcon = stage.icon;
              return (
                <button
                  type="button"
                  key={stage.id}
                  onClick={() => jumpToStage(stage)}
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-btn whitespace-nowrap inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#FEC44F] text-black shadow-xs'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <StageIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{stage.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
