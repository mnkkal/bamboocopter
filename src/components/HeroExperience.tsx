'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { sounds } from '@/utils/soundEffects';
import { HeroSlideConfig } from '@/lib/types';
import {
  DEFAULT_HERO_SLIDES,
  CMS_UPDATED_EVENT,
  getClientCmsConfig,
} from '@/lib/data/cms';

interface HeroExperienceProps {
  onOpenConfigurator?: (droneName?: string) => void;
  onExploreFleet?: () => void;
  onWatchCadTeardown?: () => void;
}

export const HeroExperience: React.FC<HeroExperienceProps> = ({
  onOpenConfigurator,
}) => {
  const [slides, setSlides] = useState<HeroSlideConfig[]>(DEFAULT_HERO_SLIDES);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const syncSlides = () => {
      const cfg = getClientCmsConfig();
      setSlides(cfg.heroSlides);
      setActiveIdx((prev) => (prev >= cfg.heroSlides.length ? 0 : prev));
    };
    syncSlides();
    window.addEventListener(CMS_UPDATED_EVENT, syncSlides);
    window.addEventListener('storage', syncSlides);
    return () => {
      window.removeEventListener(CMS_UPDATED_EVENT, syncSlides);
      window.removeEventListener('storage', syncSlides);
    };
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIdx((prev) => (slides.length > 0 ? (prev + 1) % slides.length : 0));
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveIdx((prev) =>
      slides.length > 0 ? (prev - 1 + slides.length) % slides.length : 0
    );
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide, slides.length]);

  const activeSlide = slides[activeIdx] || DEFAULT_HERO_SLIDES[0];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative pt-20 pb-16 lg:pt-28 lg:pb-24 overflow-hidden bg-white dark:bg-[#000000] transition-colors select-none"
    >
      {/* Subtle Ambient Radiance */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[580px] h-[440px] bg-gradient-to-br from-[#FEC44F]/12 via-[#FEC44F]/5 to-transparent blur-[140px] rounded-full" />
        <div className="absolute inset-0 bg-tactical-grid opacity-30 dark:opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-center">
          {/* LEFT COLUMN: Clean Heading, Text & Single Button */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <h1 className="text-4xl sm:text-5xl xl:text-[62px] font-extrabold text-slate-900 dark:text-white font-heading tracking-tight leading-[1.06]">
                  {activeSlide.heading}
                </h1>

                <p className="text-base sm:text-lg text-slate-700 dark:text-neutral-300 font-sub leading-relaxed max-w-xl">
                  {activeSlide.text}
                </p>

                <div className="pt-2 flex items-center gap-4">
                  {activeSlide.buttonHref === '#configurator' ? (
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playLock();
                        if (onOpenConfigurator) onOpenConfigurator(activeSlide.heading);
                      }}
                      className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-slate-900 text-white dark:bg-[#FEC44F] dark:text-black hover:bg-[#FEC44F] hover:text-black dark:hover:bg-[#fed060] transition-all duration-200 shadow-md cursor-pointer"
                    >
                      <span>{activeSlide.buttonLabel}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <Link
                      href={activeSlide.buttonHref || '/products'}
                      onClick={() => sounds.playLock()}
                      className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-slate-900 text-white dark:bg-[#FEC44F] dark:text-black hover:bg-[#FEC44F] hover:text-black dark:hover:bg-[#fed060] transition-all duration-200 shadow-md"
                    >
                      <span>{activeSlide.buttonLabel}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                </div>

                {/* Minimal Slide Dots & Arrows */}
                {slides.length > 1 && (
                  <div className="pt-4 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playBlip(650, 0.03);
                        prevSlide();
                      }}
                      className="p-2 rounded-full border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-neutral-300 hover:border-[#FEC44F] hover:text-[#FEC44F] transition-colors cursor-pointer"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2">
                      {slides.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            sounds.playBlip(720, 0.03);
                            setActiveIdx(idx);
                          }}
                          aria-label={`Slide ${idx + 1}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === activeIdx
                              ? 'w-7 bg-[#FEC44F]'
                              : 'w-2 bg-slate-300 dark:bg-neutral-700 hover:bg-slate-400'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        sounds.playBlip(750, 0.03);
                        nextSlide();
                      }}
                      className="p-2 rounded-full border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-neutral-300 hover:border-[#FEC44F] hover:text-[#FEC44F] transition-colors cursor-pointer"
                      aria-label="Next slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: Square 1:1 Image Display */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] aspect-square rounded-3xl overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100 dark:from-[#121212] dark:to-[#070707] border border-slate-200 dark:border-neutral-800 shadow-2xl flex items-center justify-center group">
              {activeSlide.isCutout && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(254, 196, 79, 0.16) 0%, transparent 65%)',
                  }}
                />
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full h-full flex items-center justify-center ${
                    activeSlide.isCutout ? 'p-8 sm:p-12' : ''
                  }`}
                >
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.imageAlt || activeSlide.heading}
                    className={
                      activeSlide.isCutout
                        ? 'max-h-full max-w-full object-contain drop-shadow-[0_24px_36px_rgba(0,0,0,0.4)] group-hover:scale-[1.03] transition-transform duration-500'
                        : 'w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700'
                    }
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
