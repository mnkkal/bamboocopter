import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sliders, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { DroneCanvas3D } from './DroneCanvas3D';
import { sounds } from '../utils/soundEffects';

interface HeroProps {
  onOpenConfigurator: () => void;
}

interface SlideData {
  id: number;
  badge: string;
  badgeColor: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  description: string;
  slogan: string;
  primaryCtaText: string;
  primaryCtaAction: () => void;
  stats: Array<{ value: string; unit: string; label: string; color: string }>;
  type: '3d-drone' | 'pramaan' | 'academy';
}

export const HeroSection = ({ onOpenConfigurator }: HeroProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const scrollToCadTeardown = () => {
    sounds.playLock();
    const cadEl = document.querySelector('#cad-teardown');
    if (cadEl) cadEl.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFleet = () => {
    sounds.playBlip(800, 0.05);
    const fleetEl = document.querySelector('#fleet');
    if (fleetEl) fleetEl.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSim = () => {
    sounds.playLock();
    const simEl = document.querySelector('#simulator');
    if (simEl) simEl.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAcademy = () => {
    sounds.playBlip(750, 0.05);
    const academyEl = document.querySelector('#academy');
    if (academyEl) academyEl.scrollIntoView({ behavior: 'smooth' });
  };

  const SLIDES: SlideData[] = [
    {
      id: 0,
      badge: "INDIA'S PREMIER INDIGENOUS DRONE ECOSYSTEM",
      badgeColor: 'bg-amber-100/80 border-amber-300 text-amber-800',
      titlePrefix: 'EDUCATE. ',
      titleHighlight: 'INNOVATE. ',
      titleSuffix: 'ELEVATE.',
      description:
        'Engineering India’s sovereign tactical FPV platforms, high-speed interceptors, and DGCA certified pilot training ecosystems with mil-spec reliability.',
      slogan: 'We will give you Wings for your Dream — A New Flight to Innovation.',
      primaryCtaText: 'Explore Tactical Fleet',
      primaryCtaAction: scrollToFleet,
      stats: [
        { value: '160', unit: 'km/h', label: 'Top Intercept Speed', color: 'text-amber-600' },
        { value: '12+', unit: 'km', label: 'Tactical HD Range', color: 'text-slate-900' },
        { value: '<18', unit: 'ms', label: 'Glass-to-Glass Latency', color: 'text-cyan-600' },
      ],
      type: '3d-drone',
    },
    {
      id: 1,
      badge: 'HEAVY-LIFT AUTONOMOUS RIG // FLAGSHIP DEFENSE & CARGO',
      badgeColor: 'bg-amber-100/80 border-amber-300 text-amber-900',
      titlePrefix: 'PRAMAAN 10. ',
      titleHighlight: 'POWER. ',
      titleSuffix: 'ENDURANCE.',
      description:
        'Engineered for 10.0 kg tactical payloads, long-range emergency logistics, and high-altitude defense surveillance in demanding Himalayan conditions.',
      slogan: 'Precision heavy-lift engineering designed and manufactured 100% in India.',
      primaryCtaText: 'Configure Pramaan 10',
      primaryCtaAction: () => onOpenConfigurator(),
      stats: [
        { value: '10.0', unit: 'kg', label: 'Payload Capacity', color: 'text-amber-600' },
        { value: '45', unit: 'mins', label: 'Hover Endurance', color: 'text-slate-900' },
        { value: '15', unit: 'km', label: 'Autonomous Waypoints', color: 'text-emerald-600' },
      ],
      type: 'pramaan',
    },
    {
      id: 2,
      badge: 'DGCA COMPLIANT UAV PILOT CERTIFICATION & CAMPUS LABS',
      badgeColor: 'bg-emerald-100/80 border-emerald-300 text-emerald-800',
      titlePrefix: 'WINGS OF INDIA. ',
      titleHighlight: 'PILOT. ',
      titleSuffix: 'ACADEMY.',
      description:
        'Empowering over 500+ certified drone pilots and installing turnkey aerospace Drone Labs across 50+ leading engineering colleges and institutions.',
      slogan: 'From aerodynamic theory to commercial flight licensing and hands-on assembly.',
      primaryCtaText: 'Apply for Pilot License',
      primaryCtaAction: scrollToAcademy,
      stats: [
        { value: '500+', unit: 'Pilots', label: 'Licensed by DGCA', color: 'text-emerald-700' },
        { value: '50+', unit: 'Labs', label: 'Installed in Universities', color: 'text-amber-600' },
        { value: '100%', unit: 'Hands-on', label: 'Flight & Simulator Hours', color: 'text-slate-900' },
      ],
      type: 'academy',
    },
  ];

  // Auto-play timer for slider
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPaused, SLIDES.length]);

  const active = SLIDES[currentSlide];

  const handleNext = () => {
    sounds.playBlip(750, 0.04);
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrev = () => {
    sounds.playBlip(600, 0.04);
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  return (
    <section
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[92vh] flex flex-col justify-center pt-6 pb-16 overflow-hidden bg-white dark:bg-[#000000] bg-tactical-grid transition-colors"
    >
      {/* Background Ambience */}
      <motion.div
        style={{ y: yBg }}
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-amber-400/10 blur-[130px] rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        {/* Slider Navigation Pills (Top Controls) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            {SLIDES.map((s, idx) => {
              const isCurrent = idx === currentSlide;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    sounds.playBlip(700, 0.04);
                    setCurrentSlide(idx);
                  }}
                  className={`px-3 sm:px-4 py-1.5 rounded-xl font-mono text-[11px] font-bold uppercase transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    isCurrent
                      ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-black shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isCurrent ? 'bg-amber-400 dark:bg-black' : 'bg-slate-400'}`} />
                  <span>
                    {idx === 0 ? '01 // TACTICAL FPV' : idx === 1 ? '02 // PRAMAAN 10' : '03 // PILOT ACADEMY'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Slider Prev / Next Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-400 hover:text-slate-900 dark:hover:text-white transition-colors shadow-xs cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-400 hover:text-slate-900 dark:hover:text-white transition-colors shadow-xs cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Slide Content Presentation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            {/* Left Column: Heading & Content */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              {/* Badge */}
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase border shadow-xs ${active.badgeColor}`}
                >
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  <span>{active.badge}</span>
                </span>
              </div>

              {/* Display Headline */}
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white font-heading">
                {active.titlePrefix}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500">
                  {active.titleHighlight}
                </span>
                {active.titleSuffix}
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 font-sub leading-relaxed max-w-xl">
                {active.description}
              </p>

              {/* Slogan */}
              <div className="mt-4 flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 italic">
                <span className="text-amber-500 font-bold text-sm">“</span>
                <span>{active.slogan}</span>
                <span className="text-amber-500 font-bold text-sm">”</span>
              </div>

              {/* CTAs (Clean, InsideFPV-aligned tactical hierarchy) */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={active.primaryCtaAction}
                  className="group relative px-6 sm:px-7 py-3.5 rounded-xl font-heading text-xs sm:text-sm font-bold tracking-wide uppercase bg-slate-900 dark:bg-amber-500 text-white dark:text-black shadow-lg shadow-slate-900/20 hover:bg-amber-500 hover:text-black dark:hover:bg-amber-400 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span>{active.primaryCtaText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>

                {/* CAD Teardown Button (LinkedIn Fusion 360 Feature) */}
                <button
                  onClick={scrollToCadTeardown}
                  className="group flex items-center gap-2.5 px-5 py-3.5 rounded-xl font-mono text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-300 bg-amber-100/90 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-600/50 hover:border-amber-500 hover:bg-amber-200/80 dark:hover:bg-amber-900/50 transition-all duration-200 shadow-xs cursor-pointer"
                >
                  <div className="w-6 h-6 rounded-lg bg-amber-500 text-black flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </div>
                  <span>Watch CAD Teardown</span>
                </button>

                <button
                  onClick={scrollToSim}
                  className="flex items-center gap-2 px-4 py-3.5 rounded-xl font-mono text-xs sm:text-sm font-semibold text-cyan-800 dark:text-cyan-300 glass-panel border border-cyan-300 dark:border-cyan-800 hover:border-cyan-500 hover:bg-cyan-50 dark:hover:bg-cyan-950/40 transition-all duration-200 cursor-pointer"
                >
                  <div className="w-2 h-2 rounded-full bg-cyan-500 animate-radar-ping" />
                  <span>Cockpit HUD</span>
                </button>

                <button
                  onClick={() => {
                    sounds.playLock();
                    onOpenConfigurator();
                  }}
                  className="flex items-center gap-2 px-4 py-3.5 rounded-xl font-mono text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 glass-panel border border-slate-200 dark:border-slate-700 hover:border-amber-400 hover:text-amber-600 transition-all duration-200 cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5 text-amber-500" />
                  <span>Configure</span>
                </button>
              </div>

              {/* Stats Bar */}
              <div className="mt-10 grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800 max-w-lg">
                {active.stats.map((st, i) => (
                  <div key={i}>
                    <div className={`font-heading text-2xl sm:text-3xl font-extrabold ${st.color}`}>
                      {st.value}
                      <span className="text-base font-normal ml-0.5">{st.unit}</span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase mt-0.5 font-semibold">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Dynamic Slider Visual */}
            <div className="lg:col-span-6 relative">
              {active.type === '3d-drone' && (
                <div className="relative">
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-amber-500 z-30" />
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-amber-500 z-30" />
                  {/* Interactive 3D Drone Canvas perfectly centered */}
                  <DroneCanvas3D />
                </div>
              )}

              {active.type === 'pramaan' && (
                <div className="relative w-full h-[520px] lg:h-[620px] rounded-3xl overflow-hidden bg-gradient-to-br from-slate-50 via-white to-amber-50/50 dark:from-slate-900 dark:via-[#111111] dark:to-slate-950 border border-slate-200/90 dark:border-slate-800 shadow-xl p-8 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-700/60">
                      FLAGSHIP HEAVY-LIFTER
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">PAYLOAD RIG // INDIGENOUS</span>
                  </div>

                  <div className="relative flex-1 flex items-center justify-center p-4">
                    <img
                      src="/assets/pramaan-10.png"
                      alt="Pramaan 10 Heavy Payload Drone"
                      className="max-h-[340px] max-w-full object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center font-mono text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase block font-semibold">Max Payload</span>
                      <span className="font-bold text-amber-600 dark:text-amber-400 text-sm">10.0 KG</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase block font-semibold">Flight Time</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">45 MINS</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase block font-semibold">Rain Protection</span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">IP54 WEATHER</span>
                    </div>
                  </div>
                </div>
              )}

              {active.type === 'academy' && (
                <div className="relative w-full h-[520px] lg:h-[620px] rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xl grid grid-rows-2">
                  <div className="relative overflow-hidden bg-slate-900">
                    <img
                      src="/assets/pilot-training.jpg"
                      alt="Pilot Training Academy"
                      className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block">
                          OFFICIAL DGCA TRAINING
                        </span>
                        <h4 className="text-xl font-heading font-bold text-white">
                          Wings of India Remote Pilot School
                        </h4>
                      </div>
                    </div>
                  </div>

                  <div className="relative overflow-hidden bg-slate-900 border-t border-slate-200 dark:border-slate-800">
                    <img
                      src="/assets/drone-lab.png"
                      alt="Turnkey Drone Lab Setup"
                      className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                          CAMPUS INFRASTRUCTURE
                        </span>
                        <h4 className="text-xl font-heading font-bold text-white">
                          Turnkey University Drone Laboratories
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Benchmarks Strip */}
      <div className="mt-14 w-full border-y border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
            <div className="pt-2 md:pt-0">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 font-bold block mb-1">
                Pilots Certified
              </span>
              <span className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white">500+ PILOTS</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">Wings of India Academy</p>
            </div>

            <div className="pt-2 md:pt-0">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-400 font-bold block mb-1">
                Reliability Rate
              </span>
              <span className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white">99.8% UPTIME</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">Mission Success Metric</p>
            </div>

            <div className="pt-2 md:pt-0">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 font-bold block mb-1">
                Drone Labs Installed
              </span>
              <span className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white">50+ LABS</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">Colleges & Universities</p>
            </div>

            <div className="pt-2 md:pt-0">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-bold block mb-1">
                Manufacturing
              </span>
              <span className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white">100% INDIGENOUS</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">Engineered in India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
