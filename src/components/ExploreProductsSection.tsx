'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  Shield,
  Target,
  Crosshair,
  Radar,
  LifeBuoy,
  GraduationCap,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { ScrollReveal } from './common/ScrollReveal';
import { Product, Category } from '@/lib/types';
import { SEED_PRODUCTS, SEED_CATEGORIES } from '@/lib/data/seedData';
import { getClientPublishedProducts, getClientCategories, getProductHref } from '@/lib/data/products';

function getCategoryBadgeStyle(categorySlug?: string): string {
  switch (categorySlug) {
    case 'tactical':
      return 'border-cyan-300 text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60';
    case 'surveillance':
      return 'border-emerald-300 text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60';
    case 'stem':
      return 'border-purple-300 text-purple-800 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60';
    default:
      return 'border-amber-300 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60';
  }
}

const MILITARY_USE_CASES = [
  {
    title: 'Tactical Reconnaissance',
    subtitle: 'High-Speed Situational Awareness',
    description: 'Rapid ingress into hostile territories delivering live encrypted HD video feed to command units.',
    icon: Radar,
    bgImage: '/assets/missions/tactical-recon.jpg',
  },
  {
    title: 'Precision Target Engagement',
    subtitle: 'Kinetic & Drop Operations',
    description: 'High-G interceptor platforms with payload release latches for pinpoint target delivery.',
    icon: Target,
    bgImage: '/assets/missions/precision-engagement.jpg',
  },
  {
    title: 'Border & Perimeter Security',
    subtitle: '24/7 Autonomous Surveillance',
    description: 'Equipped with dual 4K and thermal sensors to identify incursions across contested borders.',
    icon: Shield,
    bgImage: '/assets/missions/border-security.jpg',
  },
  {
    title: 'Force Protection & Counter-UAS',
    subtitle: 'Airspace Defense Grid',
    description: 'Autonomous swarm interception and kinetic net dispersion against rogue aerial threats.',
    icon: Crosshair,
    bgImage: '/assets/missions/counter-uas.jpg',
  },
  {
    title: 'Search & Rescue / Cargo Logistics',
    subtitle: 'Himalayan Remote Drops',
    description: 'High-altitude payload rigs delivering medical supplies and emergency comms across mountain passes.',
    icon: LifeBuoy,
    bgImage: '/assets/missions/sar-logistics.jpg',
  },
  {
    title: 'Training & Capability Development',
    subtitle: 'Institutional Capacity Building',
    description: 'Equipping universities and defense bases with certified simulators, build benches, and DGCA curriculum.',
    icon: GraduationCap,
    bgImage: '/assets/missions/training-capability.jpg',
  },
];

interface ExploreProductsProps {
  onSelectProduct: (productName: string) => void;
}

export const ExploreProductsSection: React.FC<ExploreProductsProps> = ({ onSelectProduct }) => {
  const [products, setProducts] = useState<Product[]>(() =>
    SEED_PRODUCTS.filter((p) => p.status === 'published' && !p.archived_at).sort(
      (a, b) => a.sort_order - b.sort_order
    )
  );
  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [selectedDrone, setSelectedDrone] = useState<Product | null>(null);

  useEffect(() => {
    const syncProducts = () => {
      setProducts(getClientPublishedProducts());
      setCategories(getClientCategories());
    };
    syncProducts();
    window.addEventListener('bc-products-updated', syncProducts);
    window.addEventListener('bc-categories-updated', syncProducts);
    window.addEventListener('storage', syncProducts);
    return () => {
      window.removeEventListener('bc-products-updated', syncProducts);
      window.removeEventListener('bc-categories-updated', syncProducts);
      window.removeEventListener('storage', syncProducts);
    };
  }, []);

  const visibleProducts = products.slice(0, 3);

  return (
    <section id="fleet" className="py-24 relative bg-[#f2f2f0] dark:bg-[#000000] overflow-hidden transition-colors">
      {/* insideFPV Signature Ambient Background Lighting Pools */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-1/4 left-1/3 w-[550px] h-[550px] bg-white/70 dark:bg-amber-500/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-slate-300/40 dark:bg-cyan-500/5 rounded-full blur-[130px]" />
        <div className="absolute inset-0 bg-tactical-grid opacity-35 dark:opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header: Plug & Play Drones */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <ScrollReveal variant="fade-up" duration={0.65}>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-400 font-bold block mb-2">
              READY TO FLY FLEET
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
              Plug &amp; Play Drones
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-sub">
              Sovereign tactical airframes, autonomous surveillance rigs, heavy-payload lifters, and training platforms.
            </p>
          </ScrollReveal>
        </div>

        {/* 3-Card Product Grid (Synced with Admin Panel) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((drone, idx) => {
              const categoryObj = categories.find((c) => c.id === drone.category_id);
              const badgeColor = getCategoryBadgeStyle(categoryObj?.slug);
              const pdpHref = getProductHref(drone.slug);

              return (
                <motion.article
                  key={drone.id}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative rounded-[22px] overflow-hidden bg-white dark:bg-[#111111] border border-slate-200/90 dark:border-slate-800 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.12)] hover:border-amber-400 dark:hover:border-amber-500/80 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Top Badge */}
                  <div className="p-6 pb-0 flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border truncate ${badgeColor}`}>
                      {drone.badge || categoryObj?.name || 'TACTICAL UAV'}
                    </span>
                  </div>

                  {/* Drone Image Display linking to PDP in New Tab */}
                  <a
                    href={pdpHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open ${drone.name} Product Page`}
                    className="relative h-64 w-full flex items-center justify-center p-6 overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-[#141414] dark:to-[#0a0a0a]"
                  >
                    <div className="absolute w-44 h-44 rounded-full bg-amber-400/10 dark:bg-amber-400/5 group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

                    <img
                      src={drone.primary_image_url}
                      alt={drone.name}
                      className="relative z-10 max-h-full max-w-full object-contain filter drop-shadow-[0_14px_24px_rgba(0,0,0,0.15)] group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-500 will-change-transform"
                      loading="lazy"
                    />
                  </a>

                  {/* Drone Specs & Info */}
                  <div className="p-6 pt-2 flex-1 flex flex-col justify-between bg-white dark:bg-[#111111]">
                    <div>
                      <a
                        href={pdpHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 group/title"
                      >
                        <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                          {drone.name}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover/title:text-amber-500 transition-colors" />
                      </a>
                      <p className="text-xs text-slate-600 dark:text-slate-200 font-sub mt-1 line-clamp-2">
                        {drone.summary || drone.description}
                      </p>

                      {/* 4-Item Telemetry Matrix */}
                      <div className="grid grid-cols-4 gap-2 mt-5 py-3 border-y border-slate-100 dark:border-slate-800 text-center font-mono">
                        <div>
                          <span className="text-[10px] text-slate-400 dark:text-slate-400 uppercase block font-semibold">Speed</span>
                          <span className="text-xs font-bold text-amber-600 dark:text-amber-400">{drone.speed}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 dark:text-slate-400 uppercase block font-semibold">Range</span>
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{drone.range}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 dark:text-slate-400 uppercase block font-semibold">Flight</span>
                          <span className="text-xs font-bold text-cyan-700 dark:text-cyan-400">{drone.flight_time}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 dark:text-slate-400 uppercase block font-semibold">Payload</span>
                          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{drone.payload}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-5 flex items-center gap-2.5">
                      <a
                        href={pdpHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 px-3 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 hover:text-black dark:hover:bg-amber-400 transition-colors shadow-sm text-center inline-flex items-center justify-center gap-1.5"
                      >
                        <span>View Specs</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <button
                        onClick={() => {
                          sounds.playLock();
                          onSelectProduct(drone.name);
                        }}
                        className="py-3 px-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-[#1a1a1a] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        Quotation
                      </button>

                      <button
                        onClick={() => {
                          sounds.playBlip(700, 0.05);
                          setSelectedDrone(drone);
                        }}
                        className="p-3 rounded-xl bg-slate-100 dark:bg-[#1a1a1a] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-400 transition-colors shadow-xs cursor-pointer"
                        title="Quick Specs Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Centered "View More" CTA -> Opens Category / Full Products Catalogue */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/products"
            onClick={() => sounds.playLock()}
            className="group/more inline-flex items-center gap-2.5 px-8 py-4 rounded-xl font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black hover:bg-[#FEC44F] hover:text-black dark:hover:bg-[#fed060] transition-all duration-200 shadow-lg"
          >
            <span>View More Drones &amp; Categories</span>
            <ArrowRight className="w-4 h-4 group-hover/more:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Military Use & Operational Mission Profiles (Background Image Cards) */}
        <ScrollReveal variant="fade-up" duration={0.65}>
          <div className="mt-20 pt-16 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-400 font-bold block mb-2">
                TACTICAL DEPLOYMENT MATRIX
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-heading">
                Military Use & Strategic Missions
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 font-sub">
                Designed to execute critical multi-domain operations across contested frontiers and rugged terrains.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MILITARY_USE_CASES.map((uc, i) => {
                const Icon = uc.icon;
                return (
                  <div
                    key={i}
                    className="relative p-6 sm:p-7 rounded-[20px] min-h-[250px] bg-black border border-neutral-800 hover:border-[#FEC44F] transition-all duration-300 shadow-lg group overflow-hidden flex flex-col justify-end"
                  >
                    {/* Mission Atmosphere Background Image */}
                    <img
                      src={uc.bgImage}
                      alt={uc.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 group-hover:opacity-65 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/35 pointer-events-none" />

                    <div className="relative z-10">
                      <div className="p-2.5 rounded-xl bg-black/75 border border-[#FEC44F]/40 text-[#FEC44F] w-fit mb-4 group-hover:scale-110 transition-transform backdrop-blur-md">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-heading text-lg font-bold text-white mb-1">
                        {uc.title}
                      </h4>
                      <span className="text-[11px] font-mono text-[#FEC44F] block mb-2 font-semibold">
                        {uc.subtitle}
                      </span>
                      <p className="text-xs text-neutral-200 font-sub leading-relaxed">
                        {uc.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Full Product Specifications Modal */}
      <AnimatePresence>
        {selectedDrone && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#111111] rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    {selectedDrone.badge}
                  </span>
                  <h3 className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {selectedDrone.name}
                  </h3>
                  <p className="text-xs text-amber-700 dark:text-amber-400 font-mono mt-1 font-semibold">{selectedDrone.tagline}</p>
                </div>

                <button
                  onClick={() => setSelectedDrone(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-6 items-center">
                <div className="h-48 flex items-center justify-center bg-slate-50 dark:bg-slate-950 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
                  <img
                    src={selectedDrone.primary_image_url}
                    alt={selectedDrone.name}
                    className="max-h-full object-contain filter drop-shadow-md"
                  />
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-600 dark:text-slate-300">MAX INTERCEPT SPEED:</span>
                    <span className="text-amber-700 dark:text-amber-400 font-bold">{selectedDrone.speed}</span>
                  </div>
                  <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-600 dark:text-slate-300">TACTICAL RANGE:</span>
                    <span className="text-slate-800 dark:text-slate-100 font-bold">{selectedDrone.range}</span>
                  </div>
                  <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-600 dark:text-slate-300">HOVER ENDURANCE:</span>
                    <span className="text-cyan-700 dark:text-cyan-400 font-bold">{selectedDrone.flight_time}</span>
                  </div>
                  <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-600 dark:text-slate-300">PAYLOAD CAPACITY:</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">{selectedDrone.payload}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2 font-semibold">
                  Key Flight & Defense Systems:
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs font-sub text-slate-800 dark:text-slate-100">
                  {(selectedDrone.features || []).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={getProductHref(selectedDrone.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-[#1a1a1a] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:border-amber-400 transition-colors text-center inline-flex items-center justify-center gap-2"
                >
                  <span>Open Full PDP Page</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  onClick={() => {
                    sounds.playLock();
                    const name = selectedDrone.name;
                    setSelectedDrone(null);
                    onSelectProduct(name);
                  }}
                  className="w-full py-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 dark:hover:bg-amber-400 hover:text-black transition-colors shadow-md cursor-pointer"
                >
                  Configure Aircraft System
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
