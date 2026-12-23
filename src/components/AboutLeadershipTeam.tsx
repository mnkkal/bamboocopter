'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TeamMemberEntry } from '@/lib/types';
import {
  DEFAULT_TEAM,
  CMS_UPDATED_EVENT,
  getClientCmsConfig,
} from '@/lib/data/cms';

export const AboutLeadershipTeam: React.FC = () => {
  const [members, setMembers] = useState<TeamMemberEntry[]>(DEFAULT_TEAM);

  useEffect(() => {
    const sync = () => {
      const cfg = getClientCmsConfig();
      if (cfg.team && cfg.team.length > 0) {
        setMembers(cfg.team);
      }
    };
    sync();
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CMS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return (
    <section
      id="leadership-team"
      className="py-20 sm:py-24 bg-white dark:bg-[#000000] text-slate-900 dark:text-white border-b border-slate-200 dark:border-neutral-800 relative overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* DroneAcharya Inspired Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-100 dark:bg-[#141414] border border-[#FEC44F]/50 text-[#be8420] dark:text-[#FEC44F] mb-3">
            Pioneers &amp; Innovators
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight">
            Founders &amp; Leadership Team
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-neutral-400 font-sub">
            Meet the engineers, instructors, and innovators advancing India&apos;s sovereign UAV and drone education mission.
          </p>
        </motion.div>

        {/* Animated Circular Portrait Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((person, idx) => (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group flex flex-col items-center text-center p-6 rounded-3xl bg-slate-50 dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] transition-all duration-300 shadow-xs hover:shadow-xl"
            >
              {/* Circular Portrait with Rotating Orbital Hover Ring */}
              <div className="relative w-36 h-36 sm:w-40 sm:h-40 mb-5 flex items-center justify-center">
                <div className="absolute -inset-2 rounded-full border border-dashed border-[#FEC44F]/0 group-hover:border-[#FEC44F]/80 group-hover:rotate-45 transition-all duration-700 pointer-events-none" />
                <div className="w-full h-full rounded-full p-1 bg-gradient-to-tr from-[#FEC44F]/60 via-transparent to-[#FEC44F]/60 group-hover:from-[#FEC44F] group-hover:to-[#fed874] transition-colors overflow-hidden shadow-md">
                  <img
                    src={person.avatar_url}
                    alt={person.name}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#FEC44F] transition-colors">
                {person.name}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 font-sub mt-1 min-h-[2.5rem] flex items-center justify-center">
                {person.role}
              </p>

              {person.linkedin_url && (
                <a
                  href={person.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${person.name} LinkedIn`}
                  className="mt-3 w-8 h-8 rounded-lg bg-slate-900 dark:bg-[#1a1a1a] border border-slate-800 hover:bg-[#FEC44F] hover:border-[#FEC44F] text-white hover:text-black flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
