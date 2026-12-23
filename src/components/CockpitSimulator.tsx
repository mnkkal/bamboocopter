import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Power, Compass } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { ScrollReveal } from './common/ScrollReveal';

export const CockpitSimulator: React.FC = () => {
  const [isArmed, setIsArmed] = useState(false);
  const [flightMode, setFlightMode] = useState<'STAB' | 'SPORT' | 'ACRO'>('SPORT');
  const [throttle, setThrottle] = useState(48);
  const [pitch, setPitch] = useState(0);
  const [roll, setRoll] = useState(0);
  const [heading, setHeading] = useState(142);
  const [targetLocked] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tilt tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !isArmed) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const multiplier = flightMode === 'ACRO' ? 0.08 : flightMode === 'SPORT' ? 0.05 : 0.03;
    setRoll(x * multiplier);
    setPitch(-y * multiplier);
    setHeading((prev) => (prev + x * 0.005 + 360) % 360);
  };

  const toggleArm = () => {
    if (!isArmed) {
      sounds.playThrottle();
    } else {
      sounds.playBlip(400, 0.08);
    }
    setIsArmed(!isArmed);
  };

  const changeMode = (mode: 'STAB' | 'SPORT' | 'ACRO') => {
    sounds.playLock();
    setFlightMode(mode);
  };

  const speed = isArmed ? Math.round(throttle * 1.6 + Math.abs(pitch) * 1.5) : 0;
  const altitude = isArmed ? Math.round(throttle * 2.8 + 45) : 0;
  const currentDraw = isArmed ? (throttle * 0.85 + 4.2).toFixed(1) : '0.4';

  return (
    <section id="simulator" className="py-24 relative bg-white dark:bg-[#000000] border-y border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
      <div className="pointer-events-none absolute inset-0 bg-cyber-dots opacity-15" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title & Cockpit HUD Brief */}
        <ScrollReveal variant="fade-up" duration={0.65}>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase bg-cyan-100 dark:bg-cyan-950/60 border border-cyan-300 dark:border-cyan-800 text-cyan-800 dark:text-cyan-300 font-bold mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 animate-ping" />
              <span>INTERACTIVE FPV TACTICAL TELEMETRY</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
              HOW WE TRAIN{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FEC44F] to-amber-500">
                OUR TRAINEES
              </span>
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 font-sub text-base">
              Experience the real-time OSD (On-Screen Display) telemetry of our high-speed FPV tactical drones.
              Arm motors, modulate throttle, and feel high-G aerobatic stabilization.
            </p>
          </div>
        </ScrollReveal>

        {/* Cockpit HUD Main Frame */}
        <ScrollReveal variant="scale-up" delay={0.12} duration={0.75}>
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative w-full h-[540px] sm:h-[620px] rounded-3xl overflow-hidden bg-black border border-slate-300 dark:border-slate-800 shadow-xl select-none cursor-crosshair"
          >
          {/* Background Live Flight Simulation Video Layer */}
          <video
            src="/assets/office-visit.mp4"
            poster="/assets/office-visit-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 pointer-events-none ${
              isArmed ? 'opacity-85 contrast-110' : 'opacity-45 grayscale-[30%]'
            }`}
            style={{
              transform: isArmed
                ? `scale(${1.05 + throttle * 0.0012}) rotate(${roll * 0.35}deg)`
                : 'scale(1.03)',
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/70" />

          {/* Animated Ground Horizon Grid */}
          <div
            className="absolute inset-0 transition-transform duration-100 ease-out flex items-center justify-center pointer-events-none"
            style={{
              transform: `perspective(600px) rotateX(${pitch}deg) rotateZ(${roll}deg)`,
            }}
          >
            {/* Ground grid */}
            <div
              className={`w-[200%] h-[200%] absolute top-1/2 -translate-y-1/2 bg-tactical-grid transition-opacity duration-500 ${
                isArmed ? 'opacity-25' : 'opacity-10'
              }`}
              style={{
                backgroundSize: '60px 60px',
                animation: isArmed ? 'hud-scan 4s linear infinite' : 'none',
              }}
            />

            {/* Artificial Horizon Pitch Ladder */}
            <div className="relative w-72 h-72 border border-[#FEC44F]/50 rounded-full flex flex-col items-center justify-center">
              <div className="w-48 h-0.5 bg-[#FEC44F]/90 flex justify-between items-center shadow-xs">
                <span className="text-[10px] font-mono text-[#FEC44F] font-bold -translate-y-4 drop-shadow">PITCH {pitch.toFixed(1)}°</span>
                <span className="text-[10px] font-mono text-[#FEC44F] font-bold -translate-y-4 drop-shadow">ROLL {roll.toFixed(1)}°</span>
              </div>
              <div className="w-24 h-0.5 bg-white/50 my-3" />
              <div className="w-36 h-0.5 bg-white/75 my-3" />
              <div className="w-24 h-0.5 bg-white/50 my-3" />
            </div>
          </div>

          {/* FPV Crosshair Reticle & Targeting Lock */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {/* Reticle */}
            <div className="relative">
              <div className="w-16 h-16 border-2 border-white/70 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-[#FEC44F] rounded-full animate-ping" />
              </div>
              <div className="absolute top-1/2 left-0 w-3 h-0.5 bg-white/80 -translate-x-full -translate-y-1/2" />
              <div className="absolute top-1/2 right-0 w-3 h-0.5 bg-white/80 translate-x-full -translate-y-1/2" />
              <div className="absolute top-0 left-1/2 w-0.5 h-3 bg-white/80 -translate-y-full -translate-x-1/2" />
              <div className="absolute bottom-0 left-1/2 w-0.5 h-3 bg-white/80 translate-y-full -translate-x-1/2" />
            </div>

            {/* Simulated Target Tracking Box */}
            {isArmed && targetLocked && (
              <motion.div
                animate={{
                  x: [40, 60, 30, 40],
                  y: [-30, -50, -20, -30],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-28 h-28 border-2 border-red-600/80 border-dashed rounded-lg p-1.5 flex flex-col justify-between font-mono text-[9px] text-red-700 bg-red-50/20"
              >
                <div className="flex justify-between items-center bg-red-100/80 px-1 rounded">
                  <span className="font-bold">TARGET LOCK</span>
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping" />
                </div>
                <div className="text-right text-[8px] text-slate-800 font-bold">
                  DIST: 380m // ELEV: +14m
                </div>
              </motion.div>
            )}
          </div>

          {/* TOP OSD BAR */}
          <div className="absolute top-5 inset-x-6 flex items-center justify-between font-mono text-xs text-slate-800 z-20">
            {/* Left OSD: Call Sign & Craft Name */}
            <div className="flex items-center gap-3 bg-black/90 backdrop-blur-md px-3 py-1 rounded-xl border border-slate-800 shadow-xs">
              <img
                src="/assets/bamboo-logo.png"
                alt="Bamboo Copter"
                height={24}
                style={{ maxHeight: '24px', width: 'auto', display: 'block' }}
                className="h-6 w-auto object-contain"
              />
              <span className="text-slate-500">|</span>
              <span className="text-amber-400 font-bold">{flightMode} MODE</span>
            </div>

            {/* Center OSD: Compass Tape */}
            <div className="hidden sm:flex items-center gap-3 bg-white/90 backdrop-blur-md px-6 py-1.5 rounded-lg border border-slate-200 shadow-xs">
              <Compass className="w-3.5 h-3.5 text-cyan-700" />
              <span className="tracking-widest font-bold text-slate-900">HDG {Math.round(heading)}° [NW]</span>
            </div>

            {/* Right OSD: Power, Latency & Recording */}
            <div className="flex items-center gap-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-slate-200 shadow-xs">
              <div className="flex items-center gap-1.5 text-red-600 font-bold">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                <span>REC 04:22</span>
              </div>
              <span className="text-slate-300">|</span>
              <span className="text-emerald-700 font-bold">23.4V 6S</span>
              <span className="text-slate-300">|</span>
              <span className="text-cyan-800 font-bold">{currentDraw}A</span>
            </div>
          </div>

          {/* LEFT OSD: Airspeed Tape (Vertical) */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-3 font-mono z-20">
            <div className="flex flex-col items-center bg-white/90 backdrop-blur-md px-3 py-4 rounded-xl border border-slate-200 shadow-sm text-center">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1 font-semibold">SPEED</span>
              <span className="text-2xl font-extrabold text-amber-600">{speed}</span>
              <span className="text-[10px] text-slate-500 uppercase font-semibold">KM/H</span>

              <div className="h-28 w-1.5 bg-slate-200 rounded-full my-3 overflow-hidden">
                <div
                  className="w-full bg-amber-500 transition-all duration-200"
                  style={{ height: `${Math.min(100, (speed / 160) * 100)}%` }}
                />
              </div>

              <span className="text-[9px] text-slate-400 font-semibold">PITOT 1</span>
            </div>
          </div>

          {/* RIGHT OSD: Altitude Ladder (Vertical) */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-3 font-mono z-20">
            <div className="flex flex-col items-center bg-white/90 backdrop-blur-md px-3 py-4 rounded-xl border border-slate-200 shadow-sm text-center">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1 font-semibold">ALTITUDE</span>
              <span className="text-2xl font-extrabold text-cyan-800">{altitude}</span>
              <span className="text-[10px] text-slate-500 uppercase font-semibold">METERS</span>

              <div className="h-28 w-1.5 bg-slate-200 rounded-full my-3 overflow-hidden">
                <div
                  className="w-full bg-cyan-600 transition-all duration-200"
                  style={{ height: `${Math.min(100, (altitude / 200) * 100)}%` }}
                />
              </div>

              <span className="text-[9px] text-slate-400 font-semibold">BARO RTK</span>
            </div>
          </div>

          {/* BOTTOM CONTROLS & THROTTLE SLIDER */}
          <div className="absolute bottom-6 inset-x-6 z-20 flex flex-wrap items-center justify-between gap-4 bg-white/95 backdrop-blur-xl p-4 rounded-2xl border border-slate-200 shadow-lg">
            {/* Arm Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleArm}
                className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  isArmed
                    ? 'bg-red-600 text-white shadow-md shadow-red-500/40 animate-pulse'
                    : 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 hover:bg-emerald-700'
                }`}
              >
                <Power className="w-4 h-4" />
                <span>{isArmed ? 'DISARM MOTORS' : 'ARM MOTORS'}</span>
              </button>

              <span className="text-xs font-mono text-slate-600 font-semibold hidden sm:inline">
                {isArmed ? 'STATUS: FLIGHT READY [ACTIVE GYRO]' : 'STATUS: MOTORS DISARMED'}
              </span>
            </div>

            {/* Throttle Modulator */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-slate-600 uppercase font-semibold">THROTTLE:</span>
              <input
                type="range"
                min="0"
                max="100"
                value={throttle}
                disabled={!isArmed}
                onChange={(e) => setThrottle(Number(e.target.value))}
                className="w-32 sm:w-44 accent-amber-500 cursor-pointer disabled:opacity-40"
              />
              <span className="text-sm font-mono font-bold text-amber-600 w-12">{throttle}%</span>
            </div>

            {/* Flight Mode Switcher */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
              {(['STAB', 'SPORT', 'ACRO'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => changeMode(mode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors ${
                    flightMode === mode
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
