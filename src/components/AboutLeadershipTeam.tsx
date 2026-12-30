'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Compass, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import { TeamMemberEntry, TeamGroupEntry } from '@/lib/types';
import {
  DEFAULT_TEAM,
  DEFAULT_TEAM_GROUPS,
  CMS_UPDATED_EVENT,
  getClientCmsConfig,
  hydrateCmsFromPhpApi,
} from '@/lib/data/cms';

const TEAM_ICONS = [Cpu, Compass, GraduationCap, ShieldCheck];

export const AboutLeadershipTeam: React.FC = () => {
  const [members, setMembers] = useState<TeamMemberEntry[]>(DEFAULT_TEAM);
  const [teamGroups, setTeamGroups] = useState<TeamGroupEntry[]>(DEFAULT_TEAM_GROUPS);

  useEffect(() => {
    const sync = () => {
      const cfg = getClientCmsConfig();
      if (cfg.team && cfg.team.length > 0) {
        setMembers(cfg.team);
      }
      if (cfg.teamGroups && cfg.teamGroups.length > 0) {
        setTeamGroups(cfg.teamGroups);
      }
    };
    sync();
    hydrateCmsFromPhpApi();
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CMS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return (
    <>
      {/* SECTION 1: Founders & Leadership Team with Orbital Aerospace Motion */}
      <section
        id="leadership-team"
        className="py-20 sm:py-24 bg-white dark:bg-[#000000] text-slate-900 dark:text-white border-b border-slate-200 dark:border-neutral-800 relative overflow-hidden transition-colors"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[260px] bg-[#FEC44F]/10 blur-[130px] rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-[-0.02em]">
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
                initial={{ opacity: 0, y: 28, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative flex flex-col items-center text-center p-6 rounded-3xl bg-slate-50 dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] transition-all duration-300 shadow-xs hover:shadow-[0_18px_40px_rgba(254,196,79,0.12)]"
              >
                {/* Live Status Telemetry Corner Dot */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FEC44F] animate-pulse" />
                </div>

                {/* Circular Portrait with Dual Counter-Rotating Orbital Telemetry Rings */}
                <div className="relative w-36 h-36 sm:w-40 sm:h-40 mb-5 flex items-center justify-center">
                  {/* Continuous Outer Telemetry Dashed Ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-2.5 rounded-full border border-dashed border-[#FEC44F]/35 group-hover:border-[#FEC44F]/90 transition-colors pointer-events-none"
                  >
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#FEC44F] shadow-[0_0_8px_#FEC44F]" />
                  </motion.div>

                  {/* Counter-Rotating Inner Ring */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-1 rounded-full border border-[#FEC44F]/20 group-hover:border-[#FEC44F]/60 transition-colors pointer-events-none"
                  />

                  <div className="w-full h-full rounded-full p-1 bg-gradient-to-tr from-[#FEC44F]/70 via-transparent to-[#FEC44F]/70 group-hover:from-[#FEC44F] group-hover:to-[#fed874] transition-colors overflow-hidden shadow-md">
                    <img
                      src={person.avatar_url}
                      alt={person.name}
                      loading="lazy"
                      className="w-full h-full object-cover rounded-full group-hover:scale-108 transition-transform duration-500"
                    />
                  </div>
                </div>

                <h3 className="font-heading text-lg font-bold tracking-[-0.02em] text-slate-900 dark:text-white group-hover:text-[#FEC44F] transition-colors">
                  {person.name}
                </h3>

                <p className="text-xs sm:text-sm text-amber-700 dark:text-[#FEC44F]/90 font-sub font-medium mt-1 min-h-[2.5rem] flex items-center justify-center">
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

      {/* SECTION 2: Dedicated Operational Teams Section Below Founders & Leadership */}
      <section
        id="teams"
        className="py-20 sm:py-24 bg-[#f8fafc] dark:bg-[#050505] text-slate-900 dark:text-white border-b border-slate-200 dark:border-neutral-800 relative overflow-hidden transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-100 dark:bg-[#141414] border border-[#FEC44F]/50 text-[#be8420] dark:text-[#FEC44F] mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>SPECIALIZED DIVISIONS</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-[-0.02em]">
              Our Teams
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-neutral-400 font-sub">
              Cross-functional aerospace engineers, DGCA-certified flight instructors, and composite manufacturing specialists working behind every Bamboo Copter platform.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamGroups.map((group, idx) => {
              const Icon = TEAM_ICONS[idx % TEAM_ICONS.length];
              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -5 }}
                  className="group p-6 rounded-3xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] transition-all shadow-xs hover:shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="p-3 rounded-2xl bg-amber-50 dark:bg-[#161616] border border-[#FEC44F]/30 text-[#be8420] dark:text-[#FEC44F] group-hover:bg-[#FEC44F] group-hover:text-black transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-slate-100 dark:bg-[#141414] border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-neutral-300">
                        {group.headcount}
                      </span>
                    </div>

                    <div className="text-xs font-sub font-medium text-[#be8420] dark:text-[#FEC44F] uppercase tracking-wider mb-1">
                      {group.department}
                    </div>
                    <h3 className="font-heading text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
                      {group.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-neutral-300 font-sub leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-slate-100 dark:border-neutral-800 space-y-1.5 text-xs font-sub font-medium text-slate-700 dark:text-neutral-300">
                    {(group.highlights || []).map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FEC44F] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
