import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Shield, Target, Crosshair, Radar, LifeBuoy, GraduationCap } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { ScrollReveal } from './common/ScrollReveal';

interface FleetShowcaseProps {
  onSelectProduct: (productName: string) => void;
}

interface DroneProduct {
  id: string;
  name: string;
  category: 'tactical' | 'surveillance' | 'heavylift' | 'stem';
  tagline: string;
  badge: string;
  badgeColor: string;
  image: string;
  speed: string;
  range: string;
  flightTime: string;
  payload: string;
  description: string;
  features: string[];
}

const PRODUCTS: DroneProduct[] = [
  {
    id: 'vernik-pro',
    name: 'Vernik Pro',
    category: 'tactical',
    tagline: 'High-G Tactical FPV Interceptor & Kamikaze',
    badge: 'TACTICAL FPV INTERCEPTOR',
    badgeColor: 'border-cyan-300 text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60',
    image: '/assets/vernik-pro.png',
    speed: '160 km/h',
    range: '12 km',
    flightTime: '22 mins',
    payload: '1.2 kg',
    description:
      'Ultra-responsive combat FPV platform with hardened 3K carbon unibody frame, encrypted digital video link, and extreme acrobatic agility for perimeter defense.',
    features: ['Digital HD 1080p 120fps Video', 'Sub-18ms Glass-to-Glass Latency', '2500KV High-Torque Motors', 'Blackbox Flight Data Recorder'],
  },
  {
    id: 'pramaan-10',
    name: 'Pramaan 10',
    category: 'heavylift',
    tagline: 'Heavy-Lift Autonomous Industrial & Defense Platform',
    badge: 'FLAGSHIP HEAVY-LIFT',
    badgeColor: 'border-amber-300 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60',
    image: '/assets/pramaan-10.png',
    speed: '85 km/h',
    range: '15 km',
    flightTime: '45 mins',
    payload: '10.0 kg',
    description:
      'Engineered for tactical payload delivery, precision emergency logistics, and high-altitude cargo drops in adverse Himalayan terrain.',
    features: ['Redundant Dual IMU & GNSS', 'Hot-Swappable Battery Bay', 'Autonomous Waypoint Navigation', 'IP54 Rain & Dust Resistance'],
  },
  {
    id: 'avika-pro',
    name: 'Avika Pro',
    category: 'surveillance',
    tagline: 'Autonomous AI Mapping & Infrared Reconnaissance',
    badge: 'AI SURVEILLANCE & RECON',
    badgeColor: 'border-emerald-300 text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60',
    image: '/assets/avika-pro.png',
    speed: '70 km/h',
    range: '10 km',
    flightTime: '38 mins',
    payload: '2.5 kg',
    description:
      'High-precision photogrammetry, boundary monitoring, and industrial asset inspection equipped with 4K optical and thermal imaging sensors.',
    features: ['3-Axis Mechanical Gimbal', 'RTK Centimeter Accuracy', 'AI Object Detection & Tracking', 'Fail-safe Return to Home'],
  },
  {
    id: 'bamboo-breeze-pro',
    name: 'Bamboo Breeze Pro',
    category: 'surveillance',
    tagline: 'Ultra-Endurance Whisper-Quiet Aerial Platform',
    badge: 'STEALTH SURVEILLANCE',
    badgeColor: 'border-purple-300 text-purple-800 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60',
    image: '/assets/bamboo-breeze-pro.png',
    speed: '90 km/h',
    range: '10 km',
    flightTime: '42 mins',
    payload: '1.8 kg',
    description:
      'Acoustically dampening aerodynamic canopy with low-decibel prop profiles for covert perimeter observation and tactical day/night monitoring.',
    features: ['Low-Noise Propeller Geometry', 'Dynamic Obstacle Avoidance', '10-bit D-Log Video Transmission', 'Smart Geofencing'],
  },
  {
    id: 'devika-diy',
    name: 'Devika Build Kit',
    category: 'stem',
    tagline: 'Turnkey DIY Trainer for University Drone Labs',
    badge: 'STEM & PILOT TRAINING',
    badgeColor: 'border-amber-300 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60',
    image: '/assets/camp.jpg',
    speed: '50 km/h',
    range: '2 km',
    flightTime: '15 mins',
    payload: '0.2 kg',
    description:
      'The premier education and maker platform designed for universities and ATLs to teach flight controller programming, motor physics, and PID loop tuning.',
    features: ['Open-Source Betaflight Core', 'Modular Solder-Friendly PCB', 'Educational Curriculum Included', 'Simulator Companion Mode'],
  },
  {
    id: 'nano-bee',
    name: 'Nano Bee',
    category: 'tactical',
    tagline: 'Micro Confined-Space Tactical Reconnaissance',
    badge: 'MICRO CQC RECON',
    badgeColor: 'border-cyan-300 text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60',
    image: '/assets/nano-bee.svg',
    speed: '40 km/h',
    range: '1 km',
    flightTime: '12 mins',
    payload: 'Micro',
    description:
      'Ducted prop guards allow safe indoor and subterranean navigation for rapid situational awareness in confined high-risk urban structures.',
    features: ['360° Propeller Guard Rings', 'Night-Vision Low-Light Camera', 'Crash Flip-Over Turtle Mode', 'Pocket Deployment'],
  },
];

const USE_CASES = [
  {
    title: 'Tactical Reconnaissance',
    subtitle: 'High-Speed Situational Awareness',
    description: 'Rapid ingress into hostile territories delivering live encrypted HD video feed to command units.',
    icon: Radar,
  },
  {
    title: 'Precision Target Engagement',
    subtitle: 'Kinetic & Drop Operations',
    description: 'High-G interceptor platforms with payload release latches for pinpoint target delivery.',
    icon: Target,
  },
  {
    title: 'Border & Perimeter Security',
    subtitle: '24/7 Autonomous Surveillance',
    description: 'Equipped with dual 4K and thermal sensors to identify incursions across contested borders.',
    icon: Shield,
  },
  {
    title: 'Force Protection & Counter-UAS',
    subtitle: 'Airspace Defense Grid',
    description: 'Autonomous swarm interception and kinetic net dispersion against rogue aerial threats.',
    icon: Crosshair,
  },
  {
    title: 'Search & Rescue / Cargo Logistics',
    subtitle: 'Himalayan Remote Drops',
    description: 'High-altitude payload rigs delivering medical supplies and emergency comms across mountain passes.',
    icon: LifeBuoy,
  },
  {
    title: 'Drone Labs & Pilot Training',
    subtitle: 'Institutional Capacity Building',
    description: 'Equipping universities with certified simulators, build benches, and DGCA curriculum.',
    icon: GraduationCap,
  },
];

export const FleetShowcase: React.FC<FleetShowcaseProps> = ({ onSelectProduct }) => {
  const [filter, setFilter] = useState<'all' | 'tactical' | 'surveillance' | 'heavylift' | 'stem'>('all');
  const [selectedDrone, setSelectedDrone] = useState<DroneProduct | null>(null);

  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  const handleFilterChange = (cat: typeof filter) => {
    sounds.playBlip(650, 0.04);
    setFilter(cat);
  };

  return (
    <section id="fleet" className="py-24 relative bg-[#f8fafc] dark:bg-[#000000] overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (insideFPV Style) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <ScrollReveal variant="fade-up" duration={0.65}>
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-amber-700 dark:text-amber-400 tracking-widest uppercase mb-3 font-semibold">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span>EXPLORE OUR PLATFORMS // DEFENCE & COMMERCIAL</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
                OUR SOVEREIGN <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">
                  DRONE SOLUTIONS
                </span>
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300 font-sub max-w-xl text-base">
                Precision engineered in India for tactical interception, perimeter surveillance, heavy industrial logistics, and university flight labs.
              </p>
            </div>
          </ScrollReveal>

          {/* Filter Pills */}
          <ScrollReveal variant="fade-left" delay={0.1} duration={0.65}>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
              {[
                { id: 'all', label: 'All Platforms' },
                { id: 'tactical', label: 'Tactical FPV' },
                { id: 'surveillance', label: 'Surveillance' },
                { id: 'heavylift', label: 'Heavy-Lift' },
                { id: 'stem', label: 'Training / Labs' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleFilterChange(tab.id as typeof filter)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono uppercase font-semibold transition-all duration-200 cursor-pointer ${
                    filter === tab.id
                      ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-black shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filtered.map((drone, idx) => (
            <motion.div
              key={drone.id}
              layout
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-400 transition-all duration-300 flex flex-col justify-between hover:shadow-xl shadow-xs"
            >
              {/* Card Top: Badges & HUD elements */}
              <div className="p-6 pb-0 flex items-center justify-between">
                <span className={`text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border ${drone.badgeColor}`}>
                  {drone.badge}
                </span>

                <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 font-semibold">
                  SYS_ID: {drone.id.toUpperCase()}
                </span>
              </div>

              {/* Drone Image Display */}
              <div className="relative h-64 w-full flex items-center justify-center p-6 overflow-hidden bg-gradient-to-b from-slate-50/50 to-white dark:from-slate-950 dark:to-slate-900">
                <div className="absolute w-44 h-44 rounded-full bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 group-hover:scale-125 transition-transform duration-500" />

                <img
                  src={drone.image}
                  alt={drone.name}
                  className="relative z-10 max-h-full max-w-full object-contain filter drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)] group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-500 will-change-transform"
                />
              </div>

              {/* Drone Specs & Info */}
              <div className="p-6 pt-2 bg-white dark:bg-slate-900">
                <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {drone.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-200 font-sub mt-1 line-clamp-2">
                  {drone.description}
                </p>

                {/* Telemetry Matrix Grid */}
                <div className="grid grid-cols-4 gap-2 mt-5 py-3 border-y border-slate-100 dark:border-slate-800 text-center font-mono">
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase block font-semibold">Speed</span>
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400">{drone.speed}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase block font-semibold">Range</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{drone.range}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase block font-semibold">Flight</span>
                    <span className="text-xs font-bold text-cyan-700 dark:text-cyan-400">{drone.flightTime}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase block font-semibold">Payload</span>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{drone.payload}</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="mt-5 flex items-center gap-3">
                  <button
                    onClick={() => {
                      sounds.playLock();
                      onSelectProduct(drone.name);
                    }}
                    className="flex-1 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 hover:text-black dark:hover:bg-amber-400 transition-colors shadow-sm text-center cursor-pointer"
                  >
                    Configure Drone
                  </button>

                  <button
                    onClick={() => {
                      sounds.playBlip(700, 0.05);
                      setSelectedDrone(drone);
                    }}
                    className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-400 transition-colors shadow-xs cursor-pointer"
                    title="View Full Specifications"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Military & Commercial Use Cases Section (insideFPV Feature Grid) */}
        <ScrollReveal variant="fade-up" duration={0.65}>
          <div className="pt-12 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-400 font-bold block mb-2">
                MISSION DEPLOYMENT MATRIX
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-heading">
                MILITARY & COMMERCIAL USE CASES
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {USE_CASES.map((uc, i) => {
                const Icon = uc.icon;
                return (
                  <div
                    key={i}
                    className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-amber-400 transition-all duration-300 shadow-xs group"
                  >
                    <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 w-fit mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-1">
                      {uc.title}
                    </h4>
                    <span className="text-[11px] font-mono text-amber-700 dark:text-amber-400 block mb-2 font-semibold">
                      {uc.subtitle}
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-200 font-sub leading-relaxed">
                      {uc.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Product Deep-Dive Telemetry Modal */}
      <AnimatePresence>
        {selectedDrone && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative max-w-2xl w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full border ${selectedDrone.badgeColor}`}>
                    {selectedDrone.badge}
                  </span>
                  <h3 className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
                    {selectedDrone.name}
                  </h3>
                  <p className="text-xs text-amber-700 dark:text-amber-400 font-mono mt-1 font-semibold">{selectedDrone.tagline}</p>
                </div>

                <button
                  onClick={() => setSelectedDrone(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-6 items-center">
                <div className="h-48 flex items-center justify-center bg-slate-50 dark:bg-slate-950 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
                  <img
                    src={selectedDrone.image}
                    alt={selectedDrone.name}
                    className="max-h-full object-contain filter drop-shadow-md"
                  />
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-600 dark:text-slate-300">MAX INTERCEPT SPEED:</span>
                    <span className="text-amber-700 dark:text-amber-400 font-bold">{selectedDrone.speed}</span>
                  </div>
                  <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-600 dark:text-slate-300">TACTICAL RANGE:</span>
                    <span className="text-slate-800 dark:text-slate-100 font-bold">{selectedDrone.range}</span>
                  </div>
                  <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-600 dark:text-slate-300">HOVER ENDURANCE:</span>
                    <span className="text-cyan-700 dark:text-cyan-400 font-bold">{selectedDrone.flightTime}</span>
                  </div>
                  <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-600 dark:text-slate-300">PAYLOAD CAPACITY:</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">{selectedDrone.payload}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2 font-semibold">
                  Key Flight & Defense Systems:
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs font-sub text-slate-800 dark:text-slate-100">
                  {selectedDrone.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => {
                    sounds.playLock();
                    const name = selectedDrone.name;
                    setSelectedDrone(null);
                    onSelectProduct(name);
                  }}
                  className="w-full py-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 dark:hover:bg-amber-400 hover:text-black transition-colors shadow-md cursor-pointer"
                >
                  Request Official Mission Quote
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
