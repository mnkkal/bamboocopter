'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';
import { sounds } from '../utils/soundEffects';

const SECTIONS = [
  { id: 'hero', name: 'WP 01: TAKEOFF', alt: '120m', target: '#' },
  { id: 'transitions-3d', name: 'WP 02: DRONE LAB TOUR', alt: '100m', target: '#transitions-3d' },
  { id: 'fleet', name: 'WP 03: FLEET', alt: '85m', target: '#fleet' },
  { id: 'simulator', name: 'WP 04: COCKPIT', alt: '50m', target: '#simulator' },
  { id: 'roadmap', name: 'WP 05: ROADMAP', alt: '30m', target: '#roadmap' },
  { id: 'academy', name: 'WP 06: ACADEMY', alt: '18m', target: '#academy' },
  { id: 'contact', name: 'WP 07: BASE', alt: '0m', target: '#contact' },
];

export const ScrollFlightDrone: React.FC = () => {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const { scrollYProgress, scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const [activeWp, setActiveWp] = useState(0);
  const [isScrollingFast, setIsScrollingFast] = useState(false);

  // Smooth out velocity for drone tilt/banking
  const smoothVelocity = useSpring(scrollVelocity, { damping: 25, stiffness: 120 });
  
  // Drone pitch (noses down when scrolling down, up when scrolling up)
  const pitch = useTransform(smoothVelocity, [-1500, 0, 1500], [-25, 0, 25]);
  // Drone roll/banking
  const roll = useTransform(smoothVelocity, [-1500, 0, 1500], [15, 0, -15]);

  // Position along the vertical height of viewport
  const yPosition = useTransform(scrollYProgress, [0, 1], ['12%', '84%']);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      const idx = Math.min(Math.floor(v * SECTIONS.length), SECTIONS.length - 1);
      setActiveWp(idx);
    });

    const velUnsub = scrollVelocity.on('change', (vel) => {
      setIsScrollingFast(Math.abs(vel) > 600);
    });

    return () => {
      unsubscribe();
      velUnsub();
    };
  }, [scrollYProgress, scrollVelocity]);

  const handleWaypointClick = (target: string, idx: number) => {
    sounds.playBlip(600 + idx * 60, 0.04);
    if (target === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-3 sm:right-6 top-0 bottom-0 z-40 pointer-events-none flex items-center justify-end">
      {/* Flight Path Vertical Rail */}
      <div className="relative h-[65vh] w-12 flex flex-col items-center justify-between pointer-events-auto">
        {/* Glowing Trajectory Line */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-slate-200/80 dark:bg-slate-800/80 rounded-full overflow-hidden">
          <motion.div
            style={{ height: useTransform(scrollYProgress, [0, 1], ['0%', '100%']) }}
            className="w-full bg-gradient-to-b from-amber-500 via-amber-400 to-amber-600 shadow-[0_0_8px_#FEC44F]"
          />
        </div>

        {/* Waypoint Dots */}
        {SECTIONS.map((sec, idx) => {
          const isActive = idx === activeWp;
          return (
            <button
              key={sec.id}
              onClick={() => handleWaypointClick(sec.target, idx)}
              className="relative z-20 group flex items-center justify-center cursor-pointer my-1.5 focus:outline-none"
              title={`Fly to ${sec.name}`}
            >
              <div
                className={`w-3.5 h-3.5 rounded-full transition-all duration-300 flex items-center justify-center ${
                  isActive
                    ? 'bg-amber-500 ring-4 ring-amber-200 dark:ring-amber-950 shadow-md scale-125'
                    : 'bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 group-hover:border-amber-400'
                }`}
              >
                {isActive && <div className="w-1.5 h-1.5 bg-black rounded-full" />}
              </div>

              {/* Waypoint Tooltip on Hover */}
              <div className="absolute right-7 px-2.5 py-1 rounded-lg bg-slate-900/90 text-white font-mono text-[9px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg border border-slate-700 pointer-events-none flex items-center gap-1.5">
                <span className="text-amber-400 font-bold">{sec.name}</span>
                <span className="text-slate-400">[{sec.alt}]</span>
              </div>
            </button>
          );
        })}

        {/* The Flying Drone Vehicle that follows scroll */}
        <motion.div
          style={{
            top: yPosition,
            rotateZ: roll,
            rotateX: pitch,
          }}
          className="absolute right-[-14px] z-30 transition-transform duration-75 flex flex-col items-center pointer-events-auto cursor-pointer"
          onClick={() => {
            sounds.playThrottle();
            const nextIdx = (activeWp + 1) % SECTIONS.length;
            handleWaypointClick(SECTIONS[nextIdx].target, nextIdx);
          }}
        >
          {/* Miniature Tactical Drone SVG with Spinning Rotors */}
          <div className="relative w-12 h-12 flex items-center justify-center drop-shadow-[0_6px_10px_rgba(0,0,0,0.15)] group">
            {/* Pulsing Radar Ring */}
            <div className="absolute inset-0 rounded-full border border-amber-500/40 animate-ping opacity-30" />

            {/* Rotors (Spinning faster when scrolling) */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: isScrollingFast ? 0.08 : 0.25, ease: 'linear' }}
              className="absolute -top-1 -left-1 w-5 h-5 rounded-full border border-amber-500/50 border-dashed"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: isScrollingFast ? 0.08 : 0.25, ease: 'linear' }}
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full border border-amber-500/50 border-dashed"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: isScrollingFast ? 0.08 : 0.25, ease: 'linear' }}
              className="absolute -bottom-1 -left-1 w-5 h-5 rounded-full border border-amber-500/50 border-dashed"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: isScrollingFast ? 0.08 : 0.25, ease: 'linear' }}
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border border-amber-500/50 border-dashed"
            />

            {/* Drone Fuselage */}
            <svg viewBox="0 0 48 48" className="w-10 h-10 text-slate-900 fill-current">
              {/* Carbon Arms */}
              <line x1="8" y1="8" x2="40" y2="40" stroke="#0a0a0a" strokeWidth="4" strokeLinecap="round" />
              <line x1="40" y1="8" x2="8" y2="40" stroke="#0a0a0a" strokeWidth="4" strokeLinecap="round" />
              {/* Motors */}
              <circle cx="8" cy="8" r="4.5" fill="#FEC44F" />
              <circle cx="40" cy="8" r="4.5" fill="#FEC44F" />
              <circle cx="8" cy="40" r="4.5" fill="#FEC44F" />
              <circle cx="40" cy="40" r="4.5" fill="#FEC44F" />
              {/* Central Stealth Canopy */}
              <polygon points="24,10 33,24 24,38 15,24" fill="#1a1a1a" stroke="#FEC44F" strokeWidth="1.5" />
              {/* Front Optic Sensor LED */}
              <circle cx="24" cy="14" r="2.5" fill="#0284c7" />
            </svg>

            {/* Telemetry Badge floating cleanly on hover so it never overlaps hero cards */}
            <div className="pointer-events-none absolute right-14 whitespace-nowrap bg-white/95 dark:bg-[#111111]/95 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-200 dark:border-neutral-800 shadow-md font-mono text-[9px] text-slate-800 dark:text-neutral-200 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold text-[#be8420] dark:text-[#FEC44F]">{SECTIONS[activeWp].name}</span>
              <span className="text-slate-400">|</span>
              <span className="text-slate-600 dark:text-neutral-400">{SECTIONS[activeWp].alt}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
