import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ShoppingBag, Wrench, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { ScrollReveal } from './common/ScrollReveal';

interface Step {
  id: number;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
  description: string;
  checklist: string[];
  duration: string;
  outcome: string;
}

const ROADMAP_STEPS: Step[] = [
  {
    id: 1,
    title: 'LEARN',
    subtitle: 'Aerodynamics & Flight Avionics Fundamentals',
    icon: BookOpen,
    tag: 'STAGE 01',
    description:
      'Master the physics of multirotor flight, brushless motor torque-to-weight ratios, LiPo chemistry, and Indian DGCA airspace classifications (Green/Yellow/Red zones).',
    checklist: [
      'Multirotor aerodynamic thrust calculations',
      'Flight controller architectures (STM32 F4/F7/H7)',
      'Radio communication protocols (ExpressLRS, CRSF)',
      'DGCA Digital Sky regulations & pilot guidelines',
    ],
    duration: '2 - 3 Weeks',
    outcome: 'Foundational Theory & Avionics Literacy',
  },
  {
    id: 2,
    title: 'PURCHASE',
    subtitle: 'Precision Hardware Component Curation',
    icon: ShoppingBag,
    tag: 'STAGE 02',
    description:
      'Select and match the ideal carbon-fiber weave, brushless stator size (KV), high-amperage BLHeli_32 ESC stacks, and digital HD video transmitters tailored to your mission.',
    checklist: [
      '3K Toray carbon unibody frame selection',
      'Brushless stator sizing & propeller pitch pairing',
      '6S LiPo power distribution & capacitor filtering',
      'Digital FPV camera with low glass-to-glass latency',
    ],
    duration: '1 Week',
    outcome: 'Optimized Aerospace Component Kit',
  },
  {
    id: 3,
    title: 'ASSEMBLE',
    subtitle: 'Hands-on Fabrication, Soldering & PID Tuning',
    icon: Wrench,
    tag: 'STAGE 03',
    description:
      'Build your drone from the ground up in our certified lab. Solder high-current connections, flash Betaflight firmware, configure failsafes, and fine-tune PID loop frequencies.',
    checklist: [
      'Mil-spec soldering & silicone wire routing',
      'Smoke-stopper electrical short verification',
      'Gyro filtering & harmonic notch filter configuration',
      'Failsafe emergency motor cutoff programming',
    ],
    duration: '2 Weeks (Intensive)',
    outcome: 'Flight-Ready Custom UAV Rig',
  },
  {
    id: 4,
    title: 'FLY',
    subtitle: 'Pilot Certification & Autonomous Mission Execution',
    icon: Send,
    tag: 'STAGE 04',
    description:
      'Take to the skies. Progress from simulator stick time to line-of-sight stabilization, GPS return-to-home waypoint missions, and 140+ km/h manual FPV acrobatics.',
    checklist: [
      '50+ hours simulator flight time benchmark',
      'Visual Line of Sight (VLOS) hovering drills',
      'Beyond Visual Line of Sight (BVLOS) autonomous paths',
      'Wings of India DGCA Pilot Certification evaluation',
    ],
    duration: 'Ongoing Mastery',
    outcome: 'Licensed UAV Pilot & Systems Engineer',
  },
];

export const EngineeringRoadmap: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const current = ROADMAP_STEPS.find((s) => s.id === activeStep) || ROADMAP_STEPS[0];

  const handleStepClick = (id: number) => {
    sounds.playBlip(550 + id * 80, 0.04);
    setActiveStep(id);
  };

  return (
    <section id="roadmap" className="py-24 relative bg-white dark:bg-[#000000] overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="fade-up" duration={0.65}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 font-bold mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>CURRICULUM & ENGINEERING ACCELERATOR</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
              SIMPLE ROADMAP TO BECOME A <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">
                DRONE ENGINEER
              </span>
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 font-sub text-base">
              From zero aerospace knowledge to designing, soldering, and flying mission-critical UAVs.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Interactive Progress Buttons */}
        <ScrollReveal variant="fade-up" delay={0.1} duration={0.65}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {ROADMAP_STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = step.id === activeStep;
              return (
                <button
                  key={step.id}
                  onClick={() => handleStepClick(step.id)}
                  className={`relative p-5 rounded-2xl text-left transition-all duration-300 border cursor-pointer ${
                    isActive
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-amber-500 shadow-md scale-[1.02]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-[#1a1a1a]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-mono text-xs font-bold uppercase tracking-wider ${
                        isActive ? 'text-amber-800 dark:text-amber-400' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {step.tag}
                    </span>
                    <div
                      className={`p-2 rounded-xl ${
                        isActive ? 'bg-amber-500 text-black shadow-xs' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className={`font-heading text-xl font-extrabold ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'}`}>
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-300 font-sub mt-1 truncate">{step.subtitle}</p>

                  {isActive && (
                    <motion.div
                      layoutId="activeRoadmapLine"
                      className="absolute -bottom-px inset-x-4 h-1 bg-amber-500 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Detailed Stage Content Panel */}
        <ScrollReveal variant="fade-up" delay={0.15} duration={0.65}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-12 relative overflow-hidden shadow-sm"
            >
              <span className="pointer-events-none absolute -bottom-10 right-10 text-9xl font-black font-heading text-slate-200/70 dark:text-slate-800/40 select-none">
                0{current.id}
              </span>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                <div className="lg:col-span-7">
                  <span className="text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-widest font-bold">
                    {current.tag} // MISSION BRIEFING
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
                    {current.title}: {current.subtitle}
                  </h3>
                  <p className="mt-4 text-base text-slate-600 dark:text-slate-200 font-sub leading-relaxed">
                    {current.description}
                  </p>

                  <h4 className="mt-8 text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-200 font-bold mb-3">
                    Key Milestones & Deliverables:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {current.checklist.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-100 font-sub">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Outcomes & Quick Specs */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-300 uppercase block font-semibold">Typical Timeframe</span>
                      <span className="text-lg font-heading font-bold text-amber-700 dark:text-amber-400">{current.duration}</span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-300 uppercase block font-semibold">Certification Outcome</span>
                      <span className="text-lg font-heading font-bold text-slate-900 dark:text-white">{current.outcome}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                    <a
                      href="#academy"
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 dark:hover:bg-amber-400 hover:text-black transition-colors shadow-sm"
                    >
                      <span>Enroll in This Stage</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </ScrollReveal>
      </div>
    </section>
  );
};
