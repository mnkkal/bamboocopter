'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Product, Category } from '@/lib/types';
import { getClientPublishedProducts, getClientCategories, getProductHref, hydrateProductsFromPhpApi } from '@/lib/data/products';
import { ArrowRight, ArrowUpRight, Search, Gauge, Radio, Clock, ShieldCheck, Sparkles, Filter } from 'lucide-react';
import { ConfiguratorModal } from './ConfiguratorModal';

interface ProductCatalogViewProps {
  initialProducts: Product[];
  categories: Category[];
  initialCategory?: string;
}

export function ProductCatalogView({
  initialProducts,
  categories,
  initialCategory = 'all',
}: ProductCatalogViewProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [liveCategories, setLiveCategories] = useState<Category[]>(categories);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedForEnquiry, setSelectedForEnquiry] = useState<string>('Pramaan 10');

  useEffect(() => {
    const syncFromAdmin = () => {
      setProducts(getClientPublishedProducts());
      setLiveCategories(getClientCategories());
    };
    syncFromAdmin();
    hydrateProductsFromPhpApi();
    window.addEventListener('bc-products-updated', syncFromAdmin);
    window.addEventListener('bc-categories-updated', syncFromAdmin);
    window.addEventListener('storage', syncFromAdmin);
    return () => {
      window.removeEventListener('bc-products-updated', syncFromAdmin);
      window.removeEventListener('bc-categories-updated', syncFromAdmin);
      window.removeEventListener('storage', syncFromAdmin);
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all') {
        const cat = liveCategories.find((c) => c.slug === selectedCategory);
        if (cat && product.category_id !== cat.id) return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesTagline = product.tagline?.toLowerCase().includes(query);
        const matchesSummary = product.summary?.toLowerCase().includes(query);
        const matchesFeatures = product.features?.some((f) => f.toLowerCase().includes(query));
        return matchesName || matchesTagline || matchesSummary || matchesFeatures;
      }

      return true;
    });
  }, [products, liveCategories, selectedCategory, searchQuery]);

  const handleOpenEnquiry = (productName: string) => {
    setSelectedForEnquiry(productName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#000000] pt-28 pb-24 transition-colors">
      {/* Background Ambience */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent pointer-events-none" />
      <div className="absolute top-24 left-1/3 w-[500px] h-[500px] bg-amber-400/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Breadcrumbs & Title */}
        <div className="mb-12">
          <nav className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-4">
            <Link href="/" className="hover:text-amber-500 transition-colors">
              HOME
            </Link>
            <span>/</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold">AIRFRAME CATALOGUE</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>SOVEREIGN DEFENSE & COMMERCIAL FLEET</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
                Explore Our Products
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-sub max-w-2xl">
                High-G interceptors, sovereign ISR autonomous platforms, heavy-payload lifters, and DGCA-aligned university hardware.
              </p>
            </div>

            {/* Quick Live Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search platforms, specs, sensors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 scrollbar-none border-b border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-black shadow-md'
                : 'bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700'
            }`}
          >
            All Platforms ({products.length})
          </button>

          {liveCategories.map((cat) => {
            const count = products.filter((p) => p.category_id === cat.id).length;
            const isSelected = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-black shadow-md'
                    : 'bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                  isSelected 
                    ? 'bg-white/20 dark:bg-black/20 text-white dark:text-black' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
            <Filter className="w-12 h-12 text-slate-400 mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No platforms found</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto mb-6">
              No products match your current filter or search criteria. Try clearing your search term or exploring all categories.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const category = liveCategories.find((c) => c.id === product.category_id);
              const pdpHref = getProductHref(product.slug);

              return (
                <div
                  key={product.id}
                  className="group rounded-3xl bg-white dark:bg-[#111111] border border-slate-200/90 dark:border-slate-800 hover:border-amber-400/80 dark:hover:border-amber-500/80 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1"
                >
                  {/* Top Image & Badge Container */}
                  <div className="relative h-64 w-full bg-slate-100 dark:bg-[#0a0a0a] flex items-center justify-center p-6 overflow-hidden">
                    {/* Radial Light glow */}
                    <div className="absolute inset-0 bg-radial-vignette opacity-70 pointer-events-none" />

                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-amber-800 dark:text-amber-300 border border-amber-300/80 dark:border-amber-700/80 shadow-xs">
                        {product.badge || category?.name || 'TACTICAL UAV'}
                      </span>
                    </div>

                    {product.is_featured && (
                      <div className="absolute top-4 right-4 z-10">
                        <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-amber-500 text-black shadow-xs">
                          FEATURED
                        </span>
                      </div>
                    )}

                    <a
                      href={pdpHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-full flex items-center justify-center"
                    >
                      <img
                        src={product.primary_image_url}
                        alt={product.name}
                        className="max-h-48 max-w-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)] group-hover:scale-108 transition-transform duration-500"
                        loading="lazy"
                      />
                    </a>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Name & Tagline */}
                      <div className="mb-4">
                        <a href={pdpHref} target="_blank" rel="noopener noreferrer">
                          <h2 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors font-heading">
                            {product.name}
                          </h2>
                        </a>
                        <p className="text-xs text-amber-600 dark:text-amber-400 font-mono mt-1 font-medium">
                          {product.tagline}
                        </p>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-300 font-sub leading-relaxed line-clamp-2 mb-6">
                        {product.summary || product.description}
                      </p>

                      {/* Tactical Specs Badges */}
                      <div className="grid grid-cols-3 gap-2 py-3 px-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 mb-6">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1">
                            <Gauge className="w-3 h-3 text-amber-500" />
                            Speed
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 font-heading">
                            {product.speed}
                          </span>
                        </div>

                        <div className="flex flex-col border-x border-slate-200 dark:border-slate-800 px-2">
                          <span className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1">
                            <Radio className="w-3 h-3 text-cyan-500" />
                            Range
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 font-heading">
                            {product.range}
                          </span>
                        </div>

                        <div className="flex flex-col pl-1">
                          <span className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-emerald-500" />
                            Flight
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 font-heading">
                            {product.flight_time}
                          </span>
                        </div>
                      </div>

                      {/* Key Features Bullet points */}
                      {product.features && product.features.length > 0 && (
                        <div className="space-y-2 mb-6">
                          {product.features.slice(0, 3).map((feat, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                              <ShieldCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                              <span className="truncate">{feat}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* CTAs */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-3">
                      <button
                        onClick={() => handleOpenEnquiry(product.name)}
                        className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 hover:text-black dark:hover:bg-amber-400 transition-all duration-200 text-center shadow-xs cursor-pointer"
                      >
                        Enquire
                      </button>

                      <a
                        href={pdpHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors flex items-center justify-center gap-1.5"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Persistence Configurator / Enquiry Modal */}
      <ConfiguratorModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialDrone={selectedForEnquiry}
      />
    </div>
  );
}