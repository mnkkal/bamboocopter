'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Download,
  Clock,
  GraduationCap,
  CheckCircle2,
  Sliders,
} from 'lucide-react';
import { TrainingProgramItem } from '@/lib/types';
import {
  DEFAULT_TRAINING_PROGRAMS,
  CMS_UPDATED_EVENT,
  getClientCmsConfig,
} from '@/lib/data/cms';
import { ConfiguratorModal } from '@/components/ConfiguratorModal';
import { sounds } from '@/utils/soundEffects';

function resolveTrainingSlug(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get('slug');
  if (querySlug) return querySlug.trim();
  const segments = window.location.pathname.split('/').filter(Boolean);
  const last = segments[segments.length - 1] || '';
  if (last && last !== 'view' && last !== 'view.html') {
    return decodeURIComponent(last.replace(/\.html$/, ''));
  }
  return '';
}

export default function TrainingProgramDetailPage() {
  const [ready, setReady] = useState(false);
  const [program, setProgram] = useState<TrainingProgramItem | null>(null);
  const [allPrograms, setAllPrograms] = useState<TrainingProgramItem[]>(DEFAULT_TRAINING_PROGRAMS);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const list = getClientCmsConfig().trainingPrograms;
      setAllPrograms(list);
      const slug = resolveTrainingSlug();
      const matched = list.find((p) => p.slug === slug) || list[0] || null;
      setProgram(matched);
      setReady(true);
    };
    sync();
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CMS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  if (!ready || !program) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#FEC44F] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#000000] text-slate-900 dark:text-white pt-24 pb-20 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/#training-programs"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-neutral-400 hover:text-[#FEC44F] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Training Programs</span>
        </Link>

        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-slate-200 dark:border-neutral-800">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-[#141414] border border-[#FEC44F]/50 text-[#be8420] dark:text-[#FEC44F] text-xs font-mono font-bold">
              <Clock className="w-3.5 h-3.5" />
              <span>{program.duration}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight leading-tight">
              {program.title}
            </h1>

            <p className="text-sm font-mono text-[#be8420] dark:text-[#FEC44F] font-semibold">
              {program.subtitle}
            </p>

            <p className="text-base text-slate-600 dark:text-neutral-300 font-sub leading-relaxed">
              {program.description}
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 text-xs font-mono">
              <span className="text-slate-500 dark:text-neutral-400 uppercase block mb-1">
                Eligibility &amp; Track Scope
              </span>
              <span className="font-bold text-slate-900 dark:text-white">{program.eligibility}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  sounds.playLock();
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black font-heading text-xs font-bold uppercase tracking-wider hover:bg-[#FEC44F] hover:text-black transition-colors shadow-md cursor-pointer"
              >
                <Sliders className="w-4 h-4" />
                <span>Request Batch Quotation</span>
              </button>

              {program.brochure_url && (
                <a
                  href={program.brochure_url}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-[#141414] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] text-slate-900 dark:text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <Download className="w-4 h-4 text-[#FEC44F]" />
                  <span>Download Syllabus PDF</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full rounded-3xl overflow-hidden bg-[#0b0b0b] border border-slate-200 dark:border-neutral-800 shadow-2xl">
              <img
                src={program.image_url}
                alt={program.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Highlights & Curriculum Modules */}
        <div className="py-12 border-b border-slate-200 dark:border-neutral-800">
          <h2 className="text-2xl font-bold font-heading mb-6 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-[#FEC44F]" />
            <span>Program Modules &amp; Deliverables</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(program.specs || []).map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#FEC44F] shrink-0 mt-0.5" />
                <span className="text-sm font-sub text-slate-800 dark:text-neutral-200">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Switch Other Training Programs */}
        {allPrograms.length > 1 && (
          <div className="pt-12">
            <h3 className="text-lg font-bold font-heading mb-5">Other Training Tracks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {allPrograms
                .filter((p) => p.slug !== program.slug)
                .map((other) => (
                  <Link
                    key={other.id}
                    href={`/training/view?slug=${encodeURIComponent(other.slug)}`}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] transition-colors"
                  >
                    <div className="text-[10px] font-mono font-bold text-[#FEC44F] uppercase">
                      {other.duration}
                    </div>
                    <div className="font-heading font-bold text-sm mt-1">{other.title}</div>
                  </Link>
                ))}
            </div>
          </div>
        )}
      </div>

      <ConfiguratorModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialDrone={program.title}
      />
    </div>
  );
}
