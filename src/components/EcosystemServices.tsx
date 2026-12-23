'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Building2, Rocket, Users, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { sounds } from '@/utils/soundEffects';
import { ScrollReveal } from './common/ScrollReveal';

interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
  statusPill: string;
  image: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  ctaText: string;
  enquiryTopic: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'wings-of-india',
    title: 'Wings of India Pilot Academy',
    subtitle: 'DGCA Certified UAV Pilot Training & License',
    icon: GraduationCap,
    tag: 'OFFICIAL DGCA TRAINING',
    statusPill: 'ADMISSIONS OPEN',
    image: '/assets/pilot-training-clean.jpg',
    description:
      'Become an authorized drone pilot in India. Comprehensive simulator flight hours, night flying, emergency fail-safe drills, and official DGCA Remote Pilot Certificate (RPC).',
    highlights: [
      'DGCA Compliant RPC Certification',
      '100+ Hours Flight & Simulator Hours',
      'Commercial Aerial Survey Readiness',
      'Aerospace Industry Job Placement Network',
    ],
    metrics: [
      { label: 'CURRICULUM', value: 'DGCA Syllabi' },
      { label: 'FLIGHT TIME', value: '100+ Hours' },
      { label: 'CERTIFICATE', value: 'Remote Pilot RPC' },
    ],
    ctaText: 'Apply for Pilot License',
    enquiryTopic: 'DGCA Pilot Academy & Certification',
  },
  {
    id: 'drone-lab-setup',
    title: 'Turnkey Drone Lab Setup',
    subtitle: 'Infrastructure for Universities & Institutions',
    icon: Building2,
    tag: 'CAMPUS INFRASTRUCTURE',
    statusPill: 'TURNKEY CONTRACT',
    image: '/assets/drone-lab-clean.jpg',
    description:
      'End-to-end hardware, software, and curriculum setup for engineering universities, ATLs (Atal Tinkering Labs), and defense innovation centers across India.',
    highlights: [
      'Industrial Soldering & Calibration Benches',
      'Drone Flight Test Cage & Anti-Impact Safety Nets',
      '3D Prototyping & CNC Carbon Plate Cutters',
      'Faculty Enablement & Complete Lab Syllabus',
    ],
    metrics: [
      { label: 'COMPLIANCE', value: 'ATL & University' },
      { label: 'STATION CAPACITY', value: '30-60 Cadets' },
      { label: 'DEPLOYMENT', value: 'Turnkey Setup' },
    ],
    ctaText: 'Request Lab Setup Blueprint',
    enquiryTopic: 'Turnkey Drone Lab Setup (University/ATL)',
  },
  {
    id: 'masterweek-bootcamp',
    title: 'Masterweek Tech Bootcamp',
    subtitle: '7-Day Intensive Hardware Engineering Sprint',
    icon: Rocket,
    tag: 'HARDWARE ACCELERATOR',
    statusPill: 'UPCOMING BATCH',
    image: '/assets/bootcamp-clean.jpg',
    description:
      'A week-long immersive build sprint. Participants assemble their own Devika or FPV drone from bare carbon fiber, flash avionics, solder boards, and execute maiden flights.',
    highlights: [
      'Keep The Drone Airframe You Build',
      'Avionics & Betaflight/ArduPilot Flashing',
      'Autonomous GPS Waypoint Missions',
      'Aerospace Engineering Certificate of Merit',
    ],
    metrics: [
      { label: 'DURATION', value: '7-Day Sprint' },
      { label: 'TAKEAWAY', value: 'Custom Airframe' },
      { label: 'SKILL LEVEL', value: 'Beginner to Adv' },
    ],
    ctaText: 'Enroll in Bootcamp',
    enquiryTopic: 'Masterweek Tech Bootcamp',
  },
  {
    id: 'skymentor-program',
    title: 'SkyMentor 1-on-1 Mentorship',
    subtitle: 'Direct Guidance from Veteran Drone Engineers',
    icon: Users,
    tag: 'EXECUTIVE MENTORSHIP',
    statusPill: 'LIMITED SEATS',
    image: '/assets/skymentor-clean.jpg',
    description:
      'Personalized aerospace mentorship for engineers, entrepreneurs, and defense startups developing proprietary payload integrations and autonomous drone applications.',
    highlights: [
      '1-on-1 Weekly Technical Review Sessions',
      'Patent & Intellectual Property Guidance',
      'Aerodynamic CAD & Finite Element Analysis',
      'Direct Access to Component Manufacturing Chain',
    ],
    metrics: [
      { label: 'FORMAT', value: '1-on-1 Direct' },
      { label: 'FREQUENCY', value: 'Weekly Reviews' },
      { label: 'SUPPORT', value: 'CAD & IP Advisory' },
    ],
    ctaText: 'Schedule SkyMentor Call',
    enquiryTopic: 'SkyMentor 1-on-1 Mentorship',
  },
];

export const EcosystemServices: React.FC = () => {
  const handleScrollToContact = (topic: string) => {
    sounds.playLock();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="academy" className="py-24 relative bg-[#f8fafc] dark:bg-[#000000] border-t border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
      <div id="dronelab" className="absolute -top-10" />

      {/* Background Radiance */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-20 right-10 w-96 h-96 bg-amber-500/10 dark:bg-amber-500/5 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <ScrollReveal variant="fade-up" duration={0.65}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold mb-3 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>ECOSYSTEM, ACADEMY & INFRASTRUCTURE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
              NATION-WIDE DRONE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">
                ACADEMY & LAB SETUP
              </span>
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 font-sub text-base sm:text-lg">
              Empowering institutions, students, and defense professionals to master drone technology from concept to sovereign deployment.
            </p>
          </div>
        </ScrollReveal>

        {/* Services Grid (Clean, uncollided, insideFPV-style presentation) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-3xl overflow-hidden bg-white dark:bg-[#111111] border border-slate-200/90 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-500/60 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl shadow-xs"
              >
                {/* 1. Clean Photographic Header (Zero baked-in text collisions) */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  {/* Subtle darkening gradient at bottom of photo to separate from card body */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

                  {/* Category Tag (Top Left) */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-amber-400 border border-amber-500/40 shadow-sm">
                      {service.tag}
                    </span>
                  </div>

                  {/* Status Pill (Top Right) */}
                  <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                    <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-emerald-300 border border-emerald-700/60 shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{service.statusPill}</span>
                    </span>
                  </div>
                </div>

                {/* 2. Structured Card Body (Clean typography below image) */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header: Title & Subtitle */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-mono text-xs font-semibold mb-1">
                        <Icon className="w-4 h-4" />
                        <span>{service.subtitle}</span>
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                        {service.title}
                      </h3>
                    </div>

                    {/* Description Paragraph */}
                    <p className="text-sm text-slate-600 dark:text-slate-300 font-sub leading-relaxed">
                      {service.description}
                    </p>

                    {/* Key Metrics / Attributes Bar */}
                    <div className="mt-5 grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center">
                      {service.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="px-1">
                          <div className="text-[9px] font-mono font-semibold text-slate-500 dark:text-slate-400 uppercase">
                            {m.label}
                          </div>
                          <div className="text-xs font-mono font-bold text-slate-900 dark:text-amber-400 mt-0.5 truncate">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Highlight Checklist */}
                    <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                      {service.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-sub">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. Action Footer CTA */}
                  <div className="mt-8 pt-4">
                    <button
                      onClick={() => handleScrollToContact(service.enquiryTopic)}
                      className="group/btn inline-flex items-center justify-between w-full px-5 py-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 dark:hover:bg-amber-400 hover:text-black transition-all duration-200 shadow-sm cursor-pointer"
                    >
                      <span>{service.ctaText}</span>
                      <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
