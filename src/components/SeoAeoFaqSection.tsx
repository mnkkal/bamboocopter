'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HelpCircle, MapPin, ArrowUpRight, Sparkles, BookOpen, Cpu } from 'lucide-react';
import { MASTER_AEO_FAQS, INDIA_SERVICE_CITIES, FaqEntry } from '@/lib/seo/schema';

interface SeoAeoFaqSectionProps {
  faqs?: FaqEntry[];
  showCityGrid?: boolean;
  cityContext?: 'all' | 'lab' | 'fpv';
}

const CATEGORIES: ('All' | FaqEntry['category'])[] = [
  'All',
  'Drone Labs',
  'FPV & Pilot Training',
  'Drones & Kits',
  'GEO Coverage',
];

export const SeoAeoFaqSection: React.FC<SeoAeoFaqSectionProps> = ({
  faqs = MASTER_AEO_FAQS,
  showCityGrid = true,
  cityContext = 'all',
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | FaqEntry['category']>('All');

  const filteredFaqs =
    activeCategory === 'All'
      ? faqs
      : faqs.filter((item) => item.category === activeCategory);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions & Pan-India Deployment"
      className="py-20 sm:py-24 relative bg-[#f8fafc] dark:bg-[#000000] border-t border-slate-200 dark:border-neutral-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* AEO Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase bg-amber-100 dark:bg-[#111111] border border-[#FEC44F]/40 text-amber-900 dark:text-[#FEC44F] font-bold mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#be8420] dark:text-[#FEC44F]" />
            <span>AEROSPACE KNOWLEDGE BASE // AEO & FAQ</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
            DRONE LAB SETUP, FPV TRAINING <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e3a936] via-[#FEC44F] to-[#be8420]">
              &amp; FLEET ANSWERS
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-neutral-300 font-sub">
            Clear technical and institutional answers for schools, Atal Tinkering Labs (ATL), engineering colleges, defence personnel, and aspiring FPV drone pilots across India.
          </p>

          {/* Topic Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#FEC44F] text-black border-[#FEC44F] shadow-xs'
                      : 'bg-white dark:bg-[#111111] text-slate-700 dark:text-neutral-300 border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Direct Answer Grid (All answers rendered cleanly in DOM for SEO & AI engines) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFaqs.map((faq, idx) => (
            <article
              key={idx}
              className="rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F]/70 p-6 sm:p-7 transition-colors shadow-xs"
            >
              <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-[#141414] text-[#be8420] dark:text-[#FEC44F] border border-[#FEC44F]/30 mb-3">
                {faq.category}
              </span>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                {faq.question}
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-neutral-300 font-sub leading-relaxed">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>

        {/* Direct Deep-Dive Guides Strip */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/drone-lab-setup"
            className="group p-6 rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] transition-all flex items-center justify-between"
          >
            <div>
              <span className="text-[10px] font-mono font-bold text-[#be8420] dark:text-[#FEC44F] uppercase flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" /> TURNKEY INFRASTRUCTURE
              </span>
              <div className="font-heading text-lg font-bold text-slate-900 dark:text-white mt-1 group-hover:text-[#FEC44F] transition-colors">
                Drone Lab Setup Guide &amp; Equipment
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#FEC44F] shrink-0" />
          </Link>

          <Link
            href="/fpv-training"
            className="group p-6 rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] transition-all flex items-center justify-between"
          >
            <div>
              <span className="text-[10px] font-mono font-bold text-[#be8420] dark:text-[#FEC44F] uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> PILOT &amp; DEFENCE COURSES
              </span>
              <div className="font-heading text-lg font-bold text-slate-900 dark:text-white mt-1 group-hover:text-[#FEC44F] transition-colors">
                FPV Drone &amp; DGCA Training India
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#FEC44F] shrink-0" />
          </Link>

          <Link
            href="/about"
            className="group p-6 rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] transition-all flex items-center justify-between"
          >
            <div>
              <span className="text-[10px] font-mono font-bold text-[#be8420] dark:text-[#FEC44F] uppercase flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> MAKE IN INDIA OEM
              </span>
              <div className="font-heading text-lg font-bold text-slate-900 dark:text-white mt-1 group-hover:text-[#FEC44F] transition-colors">
                Bamboo Copter Company Profile
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#FEC44F] shrink-0" />
          </Link>
        </div>

        {/* Regional GEO Deployment Matrix */}
        {showCityGrid && (
          <div className="mt-12 rounded-3xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#be8420] dark:text-[#FEC44F]">
                  <MapPin className="w-4 h-4" />
                  <span>PAN-INDIA REGIONAL COVERAGE</span>
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  {cityContext === 'lab'
                    ? 'Turnkey Drone Lab Setup Across Indian Cities'
                    : cityContext === 'fpv'
                    ? 'FPV & DGCA Drone Training Hubs Across India'
                    : 'Drone Lab Setup & FPV Training Availability in India'}
                </h3>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FEC44F] text-black font-heading text-xs font-bold uppercase tracking-wider hover:bg-[#fed060] transition-colors shrink-0 self-start sm:self-auto"
              >
                <span>Check City Availability</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-2">
              {INDIA_SERVICE_CITIES.map((city) => {
                const label =
                  cityContext === 'lab'
                    ? `Drone Lab Setup in ${city}`
                    : cityContext === 'fpv'
                    ? `FPV Training in ${city}`
                    : `${city}`;
                return (
                  <Link
                    key={city}
                    href={`/contact?city=${encodeURIComponent(city)}`}
                    className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#141414] border border-slate-200 dark:border-neutral-800 text-xs font-sub text-slate-700 dark:text-neutral-300 hover:border-[#FEC44F] hover:text-[#be8420] dark:hover:text-[#FEC44F] transition-colors"
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
