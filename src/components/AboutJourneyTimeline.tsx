'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
  image: string;
}

const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2024',
    title: 'Founded in Gujarat',
    description:
      'Bamboo Copter started with a clear vision: building indigenous Indian UAV engineering and accessible drone education.',
    image: '/assets/camp.jpg',
  },
  {
    year: '2024',
    title: 'University & ATL Drone Labs',
    description:
      'Launched turnkey NEP 2020 and Atal Tinkering Lab hardware benches paired with Devika STEM DIY kits.',
    image: '/assets/drone-lab-clean.jpg',
  },
  {
    year: '2025',
    title: 'Wings of India & FPV Academy',
    description:
      'Trained engineering students, hobbyists, and enterprise pilots through simulator drills and Masterweek build sprints.',
    image: '/assets/pilot-training-clean.jpg',
  },
  {
    year: '2025',
    title: 'Indigenous Tactical Airframes',
    description:
      'Engineered Pramaan 10 heavy-lift, Vernik Pro high-G tactical FPV, and Avika Pro autonomous ISR platforms.',
    image: '/assets/missions/precision-engagement.jpg',
  },
  {
    year: '2026',
    title: 'Pan-India Institutional & Defence Network',
    description:
      'Partnered across Amity University, Chandigarh University, Jamia Millia Islamia, DPS, Indus Valley, and UP Police.',
    image: '/assets/missions/training-capability.jpg',
  },
  {
    year: 'TODAY',
    title: 'Scaling Made-in-India Aerospace',
    description:
      'Operating turnkey labs, custom UAV deployments, and high-altitude trials up to 18,000 ft across India.',
    image: '/assets/missions/sar-logistics.jpg',
  },
];

export const AboutJourneyTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const dotTop = useTransform(scrollYProgress, [0, 1], ['0%', '96%']);

  return (
    <section
      id="our-journey"
      ref={containerRef}
      className="py-20 sm:py-28 bg-[#050505] text-white border-b border-neutral-800 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header (Droneverse Our Journey Reference Style) */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#FEC44F] block mb-2">
            FROM WHERE WE STARTED TO TODAY
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight">
            Our Journey
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-400 font-sub">
            From foundational campus STEM workshops to Made-in-India tactical airframes and turnkey drone labs.
          </p>
        </div>

        {/* Center Spine Vertical Scroll Timeline */}
        <div className="relative">
          {/* Static Track Line */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-neutral-800" />
          {/* Animated Scroll-Driven Amber Progress Line */}
          <motion.div
            style={{ height: lineHeight }}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 w-[2px] bg-gradient-to-b from-[#FEC44F] via-[#fed874] to-[#FEC44F]"
          />
          {/* Traveling Glowing Amber Node */}
          <motion.div
            style={{ top: dotTop }}
            className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#FEC44F] shadow-[0_0_20px_rgba(254,196,79,0.9)] z-20 items-center justify-center"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-black" />
          </motion.div>

          <div className="space-y-12 sm:space-y-16">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={`${item.title}-${idx}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-center`}
                >
                  {/* Milestone Card */}
                  <div
                    className={`${
                      isLeft ? 'md:text-right md:pr-4' : 'md:col-start-2 md:pl-4'
                    }`}
                  >
                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-[#101010] border border-neutral-800 hover:border-[#FEC44F]/70 transition-colors flex items-center gap-4 ${
                        isLeft ? 'md:flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-xl overflow-hidden bg-black border border-neutral-800 shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="min-w-0">
                        <span className="md:hidden text-[10px] font-mono font-bold text-[#FEC44F] block mb-0.5">
                          {item.year}
                        </span>
                        <h3 className="font-heading text-base sm:text-lg font-bold text-[#FEC44F] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-300 font-sub mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Opposite Side Year Badge (Desktop) */}
                  <div
                    className={`hidden md:flex items-center ${
                      isLeft
                        ? 'md:col-start-2 justify-start pl-4'
                        : 'md:col-start-1 md:row-start-1 justify-end pr-4'
                    }`}
                  >
                    <span className="px-3.5 py-1.5 rounded-full bg-[#111111] border border-neutral-800 font-mono text-xs font-bold text-[#FEC44F] tracking-widest">
                      {item.year}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
