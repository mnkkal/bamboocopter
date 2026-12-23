'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Download, ArrowUpRight, Clock } from 'lucide-react';
import { ScrollReveal } from './common/ScrollReveal';
import { sounds } from '../utils/soundEffects';
import { TrainingProgramItem } from '@/lib/types';
import {
  DEFAULT_TRAINING_PROGRAMS,
  CMS_UPDATED_EVENT,
  getClientCmsConfig,
} from '@/lib/data/cms';

export const ReliabilitySection: React.FC<{ onOpenConfigurator?: () => void }> = () => {
  const [programs, setPrograms] = useState<TrainingProgramItem[]>(DEFAULT_TRAINING_PROGRAMS);

  useEffect(() => {
    const syncPrograms = () => {
      setPrograms(getClientCmsConfig().trainingPrograms);
    };
    syncPrograms();
    window.addEventListener(CMS_UPDATED_EVENT, syncPrograms);
    window.addEventListener('storage', syncPrograms);
    return () => {
      window.removeEventListener(CMS_UPDATED_EVENT, syncPrograms);
      window.removeEventListener('storage', syncPrograms);
    };
  }, []);

  return (
    <section
      id="training-programs"
      className="py-20 relative bg-white dark:bg-[#000000] border-b border-slate-200 dark:border-slate-800 overflow-hidden transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Training Programs Heading (Eyebrow pill removed as requested) */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <ScrollReveal variant="fade-up" duration={0.65}>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
              Training{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FEC44F] to-amber-500">
                Programs
              </span>
            </h2>
            <p className="mt-2.5 text-slate-600 dark:text-neutral-300 font-sub text-sm sm:text-base">
              Hands-on DGCA pilot certification, tactical FPV flight tracks, build sprints, and institutional drone lab programs configured from the Admin Panel.
            </p>
          </ScrollReveal>
        </div>

        {/* Compact Configurable Training Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-[#111111] border border-slate-200/90 dark:border-neutral-800 hover:border-[#FEC44F] transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2.5 rounded-xl bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-neutral-800 text-[#be8420] dark:text-[#FEC44F] group-hover:bg-[#FEC44F] group-hover:text-black transition-colors shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-[#be8420] dark:text-[#FEC44F] truncate flex items-center gap-1">
                      <Clock className="w-3 h-3 shrink-0" />
                      {prog.duration}
                    </span>
                  </div>
                </div>

                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#FEC44F] transition-colors">
                  {prog.title}
                </h3>

                <p className="text-xs font-mono text-amber-700 dark:text-amber-400/90 mt-0.5 font-semibold">
                  {prog.subtitle}
                </p>

                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-neutral-300 font-sub leading-relaxed line-clamp-2">
                  {prog.description}
                </p>

                {/* Compact Bullet List */}
                <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-neutral-800 space-y-1.5 font-mono text-[11px]">
                  {(prog.specs || []).slice(0, 3).map((spec, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-700 dark:text-neutral-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FEC44F] shrink-0" />
                      <span className="truncate">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dual Action Footer: Details Page + Download Button */}
              <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-neutral-800 flex items-center gap-2.5">
                <a
                  href={`/training/view?slug=${encodeURIComponent(prog.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sounds.playLock()}
                  className="flex-1 py-2.5 px-4 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black hover:bg-[#FEC44F] hover:text-black dark:hover:bg-[#fed060] transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <span>Program Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                {prog.brochure_url && (
                  <a
                    href={prog.brochure_url}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playBlip(760, 0.05)}
                    className="py-2.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-neutral-700 text-slate-800 dark:text-white hover:border-[#FEC44F] hover:text-[#be8420] dark:hover:text-[#FEC44F] transition-colors inline-flex items-center justify-center gap-1.5"
                    title="Download Program Syllabus PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
