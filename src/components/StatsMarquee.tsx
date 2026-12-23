'use client';

import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TestimonialEntry } from '@/lib/types';
import {
  DEFAULT_TESTIMONIALS,
  CMS_UPDATED_EVENT,
  getClientCmsConfig,
} from '@/lib/data/cms';
import { sounds } from '@/utils/soundEffects';

const MARQUEE_ITEMS = [
  '100% INDIGENOUS MAKE IN INDIA',
  'DGCA REMOTELY PILOTED AIRCRAFT CERTIFICATION',
  '160 KM/H TACTICAL INTERCEPT SPEEDS',
  'HIGH-ALTITUDE HIMALAYAN MISSION VERIFIED',
  'SUB-18MS ENCRYPTED DIGITAL FPV LINK',
  '50+ DRONE LABS INSTALLED IN UNIVERSITIES',
  'PRAMAAN 10 HEAVY-LIFT AUTONOMOUS RIG',
  '500+ COMMERCIAL & DEFENCE PILOTS TRAINED',
  'MIL-STD HARDENED CARBON COMPOSITES',
];

export const StatsMarquee: React.FC = () => {
  const [testimonials, setTestimonials] = useState<TestimonialEntry[]>(DEFAULT_TESTIMONIALS);
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => {
    const syncTestimonials = () => {
      const list = getClientCmsConfig().testimonials;
      setTestimonials(list);
      setActiveIdx((prev) => (prev >= list.length ? 0 : prev));
    };
    syncTestimonials();
    window.addEventListener(CMS_UPDATED_EVENT, syncTestimonials);
    window.addEventListener('storage', syncTestimonials);
    return () => {
      window.removeEventListener(CMS_UPDATED_EVENT, syncTestimonials);
      window.removeEventListener('storage', syncTestimonials);
    };
  }, []);

  useEffect(() => {
    if (!autoPlay || playingId || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [autoPlay, playingId, testimonials.length]);

  const total = testimonials.length;
  const safeIdx = total > 0 ? activeIdx % total : 0;
  const prevIdx = total > 0 ? (safeIdx - 1 + total) % total : 0;
  const nextIdx = total > 0 ? (safeIdx + 1) % total : 0;

  const active = testimonials[safeIdx] || DEFAULT_TESTIMONIALS[0];
  const prevItem = testimonials[prevIdx] || DEFAULT_TESTIMONIALS[0];
  const nextItem = testimonials[nextIdx] || DEFAULT_TESTIMONIALS[0];

  const selectIndex = (idx: number) => {
    sounds.playBlip(700, 0.04);
    setPlayingId(null);
    setActiveIdx(idx);
  };

  return (
    <section className="relative overflow-hidden transition-colors">
      {/* Infinite Horizontal Running Marquee */}
      <div className="w-full overflow-hidden border-y border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-[#090909] py-4 select-none">
        <div className="flex w-max animate-marquee space-x-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-4 text-xs sm:text-sm font-mono font-bold text-amber-900 dark:text-amber-300"
            >
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>{item}</span>
              <span className="text-amber-300 dark:text-amber-700">//</span>
            </div>
          ))}
        </div>
      </div>

      {/* Video-Card Testimonials Carousel (Matches Reference Mockup) */}
      <div className="py-20 sm:py-24 bg-[#000000] text-white border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Eyebrow with Horizontal Flanking Rules */}
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-[1px] w-12 sm:w-16 bg-neutral-700" />
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.26em] text-[#FEC44F] font-bold">
              TESTIMONIALS
            </span>
            <span className="h-[1px] w-12 sm:w-16 bg-neutral-700" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-snug max-w-2xl mx-auto">
            Here&apos;s what educators, leaders, and other notable voices have to say about our work
          </h2>

          {/* 3-Card Stage: Dimmed Side Cards + Center Gold-Bordered Active Video Card */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Side Card (Previous) */}
            <div className="hidden lg:block lg:col-span-3">
              {total > 1 && (
                <button
                  type="button"
                  onClick={() => selectIndex(prevIdx)}
                  className="w-full text-left rounded-3xl overflow-hidden bg-[#101010] border border-neutral-800 opacity-40 hover:opacity-70 transition-all duration-300 scale-95 cursor-pointer group"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <img
                      src={prevItem.avatar_url}
                      alt={prevItem.author}
                      className="w-full h-full object-cover blur-[1px] group-hover:blur-0 transition-all"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                        <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="text-2xl font-serif text-[#FEC44F]/70 leading-none mb-2">&ldquo;</div>
                    <p className="text-xs text-neutral-400 font-sub line-clamp-4 leading-relaxed">
                      {prevItem.quote}
                    </p>
                    <div className="mt-4 pt-3 border-t border-neutral-800">
                      <div className="font-heading text-xs font-bold text-neutral-200">{prevItem.author}</div>
                      <div className="text-[11px] text-neutral-500 truncate">{prevItem.role}</div>
                    </div>
                  </div>
                </button>
              )}
            </div>

            {/* Center Active Highlight Card */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-3xl overflow-hidden bg-[#121212] border-2 border-[#FEC44F] shadow-[0_0_45px_rgba(254,196,79,0.16)] text-left"
                >
                  {/* Video / Portrait Preview Top */}
                  <div className="relative aspect-[16/9] w-full bg-black overflow-hidden group">
                    {playingId === active.id && active.video_url ? (
                      <video
                        src={active.video_url}
                        poster={active.avatar_url}
                        controls
                        autoPlay
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <img
                          src={active.avatar_url}
                          alt={active.author}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                        {active.duration && (
                          <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-[11px] font-mono text-white font-semibold">
                            {active.duration}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            sounds.playLock();
                            setPlayingId(active.video_url ? active.id : null);
                          }}
                          aria-label={`Play testimonial from ${active.author}`}
                          className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-black/55 backdrop-blur-md border-2 border-white/80 hover:border-[#FEC44F] hover:bg-[#FEC44F] text-white hover:text-black flex items-center justify-center transition-all cursor-pointer shadow-xl"
                        >
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Quote Content Bottom */}
                  <div className="p-6 sm:p-8 bg-gradient-to-b from-[#171717] to-[#111111]">
                    <div aria-hidden="true" className="text-4xl font-serif leading-none text-[#FEC44F] mb-2">
                      &ldquo;
                    </div>

                    <p className="text-sm sm:text-lg text-neutral-100 font-sub leading-relaxed">
                      {active.quote}&rdquo;
                    </p>

                    <div className="mt-6 pt-5 border-t border-neutral-800">
                      <div className="font-heading text-base font-bold text-white">
                        {active.author}
                      </div>
                      <div className="text-xs text-neutral-400 font-sub mt-0.5">
                        {active.role}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Side Card (Next) */}
            <div className="hidden lg:block lg:col-span-3">
              {total > 1 && (
                <button
                  type="button"
                  onClick={() => selectIndex(nextIdx)}
                  className="w-full text-left rounded-3xl overflow-hidden bg-[#101010] border border-neutral-800 opacity-40 hover:opacity-70 transition-all duration-300 scale-95 cursor-pointer group"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <img
                      src={nextItem.avatar_url}
                      alt={nextItem.author}
                      className="w-full h-full object-cover blur-[1px] group-hover:blur-0 transition-all"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                        <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="text-2xl font-serif text-[#FEC44F]/70 leading-none mb-2">&ldquo;</div>
                    <p className="text-xs text-neutral-400 font-sub line-clamp-4 leading-relaxed">
                      {nextItem.quote}
                    </p>
                    <div className="mt-4 pt-3 border-t border-neutral-800">
                      <div className="font-heading text-xs font-bold text-neutral-200">{nextItem.author}</div>
                      <div className="text-[11px] text-neutral-500 truncate">{nextItem.role}</div>
                    </div>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Bottom Dots & Auto-Playing Toggle (Matches Slide 9 Reference) */}
          {total > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                {testimonials.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => selectIndex(idx)}
                    aria-label={`Show testimonial ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === safeIdx
                        ? 'w-2.5 bg-[#FEC44F] shadow-[0_0_8px_#FEC44F]'
                        : 'w-2.5 bg-neutral-700 hover:bg-neutral-500'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex items-center gap-2 text-xs font-sub text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <span className="w-6 h-6 rounded-full border border-neutral-700 flex items-center justify-center">
                  {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
                </span>
                <RotateCw className={`w-3.5 h-3.5 ${autoPlay ? 'text-[#FEC44F]' : 'text-neutral-500'}`} />
                <span>{autoPlay ? 'Auto-playing testimonials' : 'Auto-play paused'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
