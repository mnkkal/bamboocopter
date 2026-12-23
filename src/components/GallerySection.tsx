'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Expand, Image as ImageIcon } from 'lucide-react';
import { GalleryPhotoItem } from '@/lib/types';
import {
  DEFAULT_GALLERY,
  CMS_UPDATED_EVENT,
  getClientCmsConfig,
} from '@/lib/data/cms';
import { sounds } from '@/utils/soundEffects';
import { ScrollReveal } from './common/ScrollReveal';

export const GallerySection: React.FC = () => {
  const [items, setItems] = useState<GalleryPhotoItem[]>(DEFAULT_GALLERY);
  const [selected, setSelected] = useState<GalleryPhotoItem | null>(null);

  useEffect(() => {
    const syncGallery = () => {
      setItems(getClientCmsConfig().gallery);
    };
    syncGallery();
    window.addEventListener(CMS_UPDATED_EVENT, syncGallery);
    window.addEventListener('storage', syncGallery);
    return () => {
      window.removeEventListener(CMS_UPDATED_EVENT, syncGallery);
      window.removeEventListener('storage', syncGallery);
    };
  }, []);

  return (
    <section
      id="gallery"
      className="py-20 sm:py-24 relative bg-slate-50 dark:bg-[#000000] border-b border-slate-200 dark:border-neutral-800 overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal variant="fade-up" duration={0.65}>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#be8420] dark:text-[#FEC44F] font-bold mb-2">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>FIELD &amp; LAB ARCHIVE</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
              Mission Gallery
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-neutral-300 font-sub">
              Snapshots from campus drone labs, high-altitude sorties, hands-on engineering sprints, and live flight training.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                sounds.playBlip(720, 0.04);
                setSelected(item);
              }}
              className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] transition-all duration-300 shadow-sm hover:shadow-2xl cursor-pointer"
            >
              <img
                src={item.image_url}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4 text-[#FEC44F]" />
              </div>

              <div className="absolute bottom-5 left-5 right-5 z-10">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FEC44F] block mb-1">
                  {item.category}
                </span>
                <h3 className="font-heading text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
                {item.caption && (
                  <p className="text-xs text-neutral-300 font-sub line-clamp-1 mt-1">
                    {item.caption}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <div
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#0a0a0a] border border-neutral-800 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/75 border border-white/20 text-white hover:border-[#FEC44F] hover:text-[#FEC44F] transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[16/10] w-full bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={selected.image_url}
                  alt={selected.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FEC44F]">
                    {selected.category}
                  </span>
                  <h3 className="text-xl font-bold text-white font-heading mt-0.5">
                    {selected.title}
                  </h3>
                  {selected.caption && (
                    <p className="text-xs text-neutral-300 font-sub mt-1">
                      {selected.caption}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
