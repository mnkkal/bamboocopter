'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Product, ProductVariant } from '@/lib/types';
import { getClientProductBySlug, getClientPublishedProducts, getProductHref } from '@/lib/data/products';
import { submitEnquiryAction } from '@/app/actions/enquiries';
import {
  ArrowLeft,
  ArrowUpRight,
  Gauge,
  Radio,
  Clock,
  Weight,
  ShieldCheck,
  FileText,
  Mail,
  ChevronRight,
  CheckCircle2,
  Share2,
  Check,
  Download,
  Compass,
  Phone,
  X,
  Layers,
  Sparkles,
} from 'lucide-react';
import { ConfiguratorModal } from './ConfiguratorModal';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailView({
  product: initialProduct,
  relatedProducts: initialRelated,
}: ProductDetailViewProps) {
  // Hydrate live from Admin store (localStorage / client state) so Admin edits reflect immediately
  const [product, setProduct] = useState<Product>(initialProduct);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>(initialRelated);

  const [modalOpen, setModalOpen] = useState(false);
  const [brochureModalOpen, setBrochureModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeVariantIdx, setActiveVariantIdx] = useState(0);
  const [specFilter, setSpecFilter] = useState<'all' | 'variants' | 'matrix'>('variants');

  // Brochure gate lead form state
  const [leadForm, setLeadForm] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    city: '',
    state: '',
  });
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);

  useEffect(() => {
    const syncLive = () => {
      const liveProd = getClientProductBySlug(initialProduct.slug);
      if (liveProd) {
        setProduct(liveProd);
        const allPub = getClientPublishedProducts();
        setRelatedProducts(allPub.filter((p) => p.slug !== liveProd.slug).slice(0, 4));
      }
    };

    syncLive();
    window.addEventListener('bc-products-updated', syncLive);
    window.addEventListener('storage', syncLive);
    return () => {
      window.removeEventListener('bc-products-updated', syncLive);
      window.removeEventListener('storage', syncLive);
    };
  }, [initialProduct.slug]);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Build variant configurations cleanly from Admin-edited variants or fallback smartly from specs
  const variants: ProductVariant[] = useMemo(() => {
    if (product.variants && product.variants.length > 0) {
      return product.variants;
    }
    return [
      {
        name: `${product.name} Standard`,
        speed: product.speed,
        range: product.range,
        payload: product.payload,
        endurance: product.flight_time,
        description: product.summary || product.description,
        image_url: product.primary_image_url,
      },
      {
        name: 'Long-Range / Extended Endurance',
        speed: product.speed,
        range: product.range,
        payload: product.payload,
        endurance: product.flight_time,
        description:
          'Mission-configured telemetry link and high-density power pack tuned for extended sortie durations and perimeter patrol.',
        image_url: product.primary_image_url,
      },
    ];
  }, [product]);

  const activeVariant = variants[activeVariantIdx] || variants[0];

  // Extract optional 5th KPI stat cleanly
  const fifthKpi = useMemo(() => {
    if (product.fifth_kpi_label && product.fifth_kpi_value) {
      return { label: product.fifth_kpi_label, value: product.fifth_kpi_value };
    }
    const ceilingSpec = product.specifications?.find((s) =>
      /ceiling|altitude|weight|latency|protection/i.test(s.label)
    );
    if (ceilingSpec) {
      return {
        label: ceilingSpec.label,
        value: ceilingSpec.unit ? `${ceilingSpec.value} ${ceilingSpec.unit}` : ceilingSpec.value,
      };
    }
    return { label: 'Origin & Build', value: 'Made in India' };
  }, [product]);

  // Group engineering specs by category
  const groupedSpecs = useMemo(() => {
    const groups: Record<string, typeof product.specifications> = {};
    if (!product.specifications || product.specifications.length === 0) return groups;
    for (const spec of product.specifications) {
      const cat = spec.category || 'general';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(spec);
    }
    return groups;
  }, [product.specifications]);

  const handleBrochureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadSubmitting(true);
    setLeadError(null);
    try {
      const res = await submitEnquiryAction({
        name: leadForm.name,
        email: leadForm.email,
        phone: leadForm.phone,
        organization: [leadForm.organization, leadForm.city, leadForm.state]
          .filter(Boolean)
          .join(', '),
        product_id: product.id,
        product_name: product.name,
        mission: 'Brochure & Spec Sheet Request',
        message: `Requested official technical brochure for ${product.name} from ${leadForm.city || 'India'}.`,
      });

      if (res.success) {
        setLeadSuccess(true);
        if (product.brochure_url && typeof window !== 'undefined') {
          window.open(product.brochure_url, '_blank', 'noopener,noreferrer');
        }
      } else {
        setLeadError(res.error || 'Please check your contact fields.');
      }
    } catch {
      setLeadError('Unable to submit brochure request. Please try again.');
    } finally {
      setLeadSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#000000] text-slate-900 dark:text-neutral-100 transition-colors">
      {/* ========================================================================
          1. PDP HERO SHOWCASE BAND (DroneAcharya-inspired studio hero cutout)
         ======================================================================== */}
      <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 bg-[#f6f6f4] dark:bg-[#050505] border-b border-slate-200 dark:border-neutral-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs & Utility Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-10">
            <nav className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-neutral-400">
              <Link href="/" className="hover:text-[#be8420] dark:hover:text-[#FEC44F] transition-colors">
                HOME
              </Link>
              <span>/</span>
              <Link href="/products" className="hover:text-[#be8420] dark:hover:text-[#FEC44F] transition-colors">
                PRODUCTS
              </Link>
              {product.category?.name && (
                <>
                  <span>/</span>
                  <Link
                    href={`/products?category=${encodeURIComponent(product.category.slug)}`}
                    className="hover:text-[#be8420] dark:hover:text-[#FEC44F] transition-colors uppercase"
                  >
                    {product.category.name}
                  </Link>
                </>
              )}
              <span>/</span>
              <span className="text-[#be8420] dark:text-[#FEC44F] font-bold uppercase truncate max-w-xs">
                {product.name}
              </span>
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleShare}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 hover:border-[#FEC44F] text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Copy product URL"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? 'Link Copied' : 'Share'}</span>
              </button>

              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-700 dark:text-neutral-300 hover:border-[#FEC44F] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Products</span>
              </Link>
            </div>
          </div>

          {/* Centerpiece Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-100 dark:bg-[#141414] border border-[#FEC44F]/50 text-amber-900 dark:text-[#FEC44F]">
                <span className="w-2 h-2 rounded-full bg-[#FEC44F] animate-pulse" />
                <span>{product.badge || product.category?.name || 'MADE IN INDIA PLATFORM'}</span>
              </span>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold font-heading tracking-tight text-slate-900 dark:text-white leading-[1.06]">
                {product.name}
              </h1>

              <p className="text-base sm:text-lg font-sub font-semibold text-[#be8420] dark:text-[#FEC44F]">
                {product.tagline}
              </p>

              <p className="text-sm sm:text-base text-slate-600 dark:text-neutral-300 font-sub leading-relaxed max-w-xl">
                {product.summary || product.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black hover:bg-[#FEC44F] hover:text-black dark:hover:bg-[#fed060] transition-all shadow-md cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Request Quote / Demo</span>
                </button>

                <button
                  type="button"
                  onClick={() => setBrochureModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-white dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white hover:border-[#FEC44F] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#FEC44F]" />
                  <span>Download Brochure</span>
                </button>
              </div>
            </div>

            {/* Studio Cutout Circular Halo Stage */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 p-8 sm:p-12 shadow-xl flex flex-col items-center justify-center overflow-hidden">
                <div
                  className="pointer-events-none absolute w-80 h-80 rounded-full blur-2xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(254,196,79,0.22) 0%, rgba(254,196,79,0.04) 55%, transparent 75%)',
                  }}
                />
                <div className="absolute top-5 right-5 z-10 w-16 h-16 rounded-full bg-[#FEC44F] text-black flex flex-col items-center justify-center text-center shadow-lg font-mono leading-tight px-1">
                  <span className="text-[9px] font-bold uppercase opacity-80">SPEED</span>
                  <span className="text-xs font-extrabold">{product.speed}</span>
                </div>

                <img
                  src={product.primary_image_url}
                  alt={product.name}
                  className="relative z-10 max-h-80 sm:max-h-96 w-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.3)] hover:scale-105 transition-transform duration-500"
                />

                <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 dark:border-neutral-800 w-full flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-neutral-400">
                  <span>INDIGENOUS OEM // BAMBOO COPTER</span>
                  <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {product.status === 'published' ? 'PRODUCTION READY' : product.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          2. DARK SPLIT OVERVIEW & BROCHURE SECTION + 5-STAT PERFORMANCE KPI BAR
         ======================================================================== */}
      <section className="py-20 sm:py-24 bg-[#0a0a0a] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 50/50 Dark Split Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-neutral-800">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[#161616] border border-[#FEC44F]/40 text-[#FEC44F]">
                DETECT, DELIVER &amp; DOMINATE
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight text-white leading-tight">
                {product.overview_title || `Engineered for Mission-Critical Reliability`}
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 font-sub leading-relaxed">
                {product.description}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setBrochureModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#FEC44F] text-black hover:bg-[#fed060] transition-colors shadow-lg cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Brochure</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden bg-[#141414] border border-neutral-800 p-6 sm:p-8 flex items-center justify-center shadow-2xl">
                <img
                  src={product.overview_image_url || product.primary_image_url}
                  alt={`${product.name} Operational Deployment`}
                  className="max-h-72 sm:max-h-80 w-auto object-contain rounded-2xl drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)]"
                />
              </div>
            </div>
          </div>

          {/* 5-Stat Performance KPI Row (DroneAcharya layout) */}
          <div className="pt-14">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-8 text-center">
              BENCHMARKED FLIGHT TELEMETRY &amp; OPERATIONAL ENVELOPE
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
              <div className="p-5 rounded-2xl bg-[#111111] border border-neutral-800/80">
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#FEC44F]">
                  {product.speed}
                </div>
                <div className="text-xs font-mono text-neutral-400 uppercase mt-1.5">Max Speed</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#111111] border border-neutral-800/80">
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#FEC44F]">
                  {product.range}
                </div>
                <div className="text-xs font-mono text-neutral-400 uppercase mt-1.5">Tactical Range</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#111111] border border-neutral-800/80">
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#FEC44F]">
                  {product.flight_time}
                </div>
                <div className="text-xs font-mono text-neutral-400 uppercase mt-1.5">Flight Endurance</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#111111] border border-neutral-800/80">
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#FEC44F]">
                  {product.payload}
                </div>
                <div className="text-xs font-mono text-neutral-400 uppercase mt-1.5">Payload Bay</div>
              </div>
              <div className="col-span-2 sm:col-span-1 p-5 rounded-2xl bg-[#111111] border border-neutral-800/80">
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#FEC44F]">
                  {fifthKpi.value}
                </div>
                <div className="text-xs font-mono text-neutral-400 uppercase mt-1.5">
                  {fifthKpi.label}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          3. VARIANT & SPECIFICATION SHOWCASE (Tabbed Section)
         ======================================================================== */}
      <section id="specs" className="py-20 sm:py-24 bg-[#f8fafc] dark:bg-[#000000] border-b border-slate-200 dark:border-neutral-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#be8420] dark:text-[#FEC44F]">
              TECHNICAL CONFIGURATIONS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 dark:text-white mt-2">
              {product.name}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e3a936] to-[#FEC44F]">
                Variants &amp; Specs
              </span>
            </h2>
          </div>

          {/* Interactive Variant / Spec View Switcher Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {variants.map((v, idx) => {
              const isSelected = specFilter === 'variants' && activeVariantIdx === idx;
              return (
                <button
                  key={v.name}
                  type="button"
                  onClick={() => {
                    setSpecFilter('variants');
                    setActiveVariantIdx(idx);
                  }}
                  className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-heading font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-slate-900 text-white dark:bg-[#FEC44F] dark:text-black border-transparent shadow-md'
                      : 'bg-white dark:bg-[#111111] text-slate-700 dark:text-neutral-300 border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F]'
                  }`}
                >
                  {v.name}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSpecFilter('matrix')}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-heading font-bold transition-all cursor-pointer border flex items-center gap-1.5 ${
                specFilter === 'matrix'
                  ? 'bg-slate-900 text-white dark:bg-[#FEC44F] dark:text-black border-transparent shadow-md'
                  : 'bg-white dark:bg-[#111111] text-slate-700 dark:text-neutral-300 border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Full Engineering Spec Matrix</span>
            </button>
          </div>

          {specFilter === 'variants' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Watermarked Variant Stage + 2x2 Key Metrics */}
              <div className="lg:col-span-6 space-y-6">
                <div className="relative rounded-3xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 p-8 min-h-[300px] flex items-center justify-center overflow-hidden shadow-xs">
                  <span className="pointer-events-none select-none absolute text-6xl sm:text-7xl font-black font-heading text-slate-200/70 dark:text-neutral-800/40 uppercase tracking-tighter">
                    {product.name}
                  </span>
                  <img
                    src={activeVariant.image_url || product.primary_image_url}
                    alt={activeVariant.name}
                    className="relative z-10 max-h-64 w-auto object-contain drop-shadow-xl"
                  />
                </div>

                {/* 4-Square Icon + Metric Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FEC44F] text-black flex items-center justify-center shrink-0">
                      <Radio className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold font-heading text-slate-900 dark:text-white">
                        {activeVariant.range || product.range}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-neutral-400">Range</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FEC44F] text-black flex items-center justify-center shrink-0">
                      <Weight className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold font-heading text-slate-900 dark:text-white">
                        {activeVariant.payload || product.payload}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-neutral-400">Payload</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FEC44F] text-black flex items-center justify-center shrink-0">
                      <Gauge className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold font-heading text-slate-900 dark:text-white">
                        {activeVariant.speed || product.speed}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-neutral-400">Speed</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FEC44F] text-black flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold font-heading text-slate-900 dark:text-white">
                        {activeVariant.endurance || product.flight_time}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-neutral-400">Endurance</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Configuration Breakdown + Compact Spec Preview */}
              <div className="lg:col-span-6 space-y-5">
                <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 shadow-xs">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#be8420] dark:text-[#FEC44F]">
                    ACTIVE CONFIGURATION BRIEF
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    {activeVariant.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-neutral-300 font-sub leading-relaxed">
                    {activeVariant.description}
                  </p>
                </div>

                {/* Highlighted Sub-specs from Product Specifications */}
                <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                      Deployment Package &amp; Key Specifications
                    </h4>
                    <button
                      type="button"
                      onClick={() => setSpecFilter('matrix')}
                      className="text-xs font-mono font-bold text-[#be8420] dark:text-[#FEC44F] hover:underline cursor-pointer"
                    >
                      View All →
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-neutral-800">
                    {(product.specifications || []).slice(0, 6).map((item, idx) => (
                      <div key={idx} className="py-2.5 flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-slate-600 dark:text-neutral-400">{item.label}</span>
                        <span className="font-mono font-bold text-slate-900 dark:text-white">
                          {item.value}{' '}
                          {item.unit ? <span className="text-xs font-normal text-slate-500">{item.unit}</span> : null}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Full Engineering Specifications Matrix */
            <div className="bg-white dark:bg-[#0d0d0d] rounded-3xl border border-slate-200 dark:border-neutral-800 overflow-hidden shadow-xs">
              <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white font-heading">
                    Complete Engineering Specifications — {product.name}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-neutral-400 mt-1">
                    Editable from Admin Operations Console • Synchronized with live catalogue
                  </p>
                </div>
              </div>

              {Object.keys(groupedSpecs).length > 0 ? (
                <div className="divide-y divide-slate-100 dark:divide-neutral-800">
                  {Object.entries(groupedSpecs).map(([categoryName, specs]) => (
                    <div key={categoryName} className="p-6 sm:p-8">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#be8420] dark:text-[#FEC44F] font-bold mb-4">
                        {categoryName.toUpperCase()} SPECIFICATIONS
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                        {specs.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between py-2.5 border-b border-slate-100 dark:border-neutral-800/80 text-sm"
                          >
                            <span className="text-slate-600 dark:text-neutral-400 font-medium">
                              {item.label}
                            </span>
                            <span className="text-slate-900 dark:text-white font-bold font-mono">
                              {item.value}{' '}
                              {item.unit ? <span className="text-xs font-normal text-slate-400">{item.unit}</span> : null}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500 text-sm">
                  Detailed engineering datasheet available on enquiry.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================
          4. CONNECT FOR TACTICAL SPECIFICATIONS CTA BANNER
         ======================================================================== */}
      <section className="py-14 bg-[#0a0a0a] text-white border-b border-neutral-800 relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background:
              'radial-gradient(circle at 80% 50%, rgba(254,196,79,0.28) 0%, transparent 55%)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Connect for Tactical Specifications &amp; Tender Compliance
            </h2>
            <p className="text-sm text-neutral-300 font-sub mt-1">
              Get complete payload integration diagrams, CAD mounting guides, and OEM batch pricing for {product.name}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBrochureModalOpen(true)}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-heading text-xs font-bold uppercase tracking-wider bg-[#FEC44F] text-black hover:bg-[#fed060] transition-colors shrink-0 shadow-lg cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Brochure</span>
          </button>
        </div>
      </section>

      {/* ========================================================================
          5. CAPABILITIES & USE-CASE BENTO GRID (3-Column Alternating Grid)
         ======================================================================== */}
      <section className="py-20 sm:py-24 bg-white dark:bg-[#000000] border-b border-slate-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#be8420] dark:text-[#FEC44F]">
              FIELD CAPABILITIES &amp; AVIONICS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mt-2">
              Why {product.name} Excels in Operation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(product.features && product.features.length > 0
              ? product.features
              : [
                  'Aerospace Toray 3K Carbon Unibody Architecture',
                  'High-Efficiency Brushless Propulsion Train',
                  'Encrypted Long-Range Telemetry & Return-to-Home',
                ]
            ).map((feat, idx) => {
              const isAccentCard = idx % 2 === 1;
              return (
                <article
                  key={idx}
                  className={`p-7 rounded-3xl border transition-all flex flex-col justify-between min-h-[190px] ${
                    isAccentCard
                      ? 'bg-gradient-to-br from-[#141414] via-[#0a0a0a] to-[#2e2107] text-white border-[#FEC44F]/35 shadow-xl'
                      : 'bg-slate-50 dark:bg-[#0d0d0d] text-slate-900 dark:text-white border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#FEC44F] text-black">
                      0{idx + 1}
                    </span>
                    <Sparkles
                      className={`w-4 h-4 ${
                        isAccentCard ? 'text-[#FEC44F]' : 'text-[#be8420] dark:text-[#FEC44F]'
                      }`}
                    />
                  </div>
                  <h3 className="font-heading text-lg font-bold leading-snug">{feat}</h3>
                  <p
                    className={`mt-2 text-xs font-sub ${
                      isAccentCard ? 'text-neutral-300' : 'text-slate-600 dark:text-neutral-400'
                    }`}
                  >
                    Verified across Bamboo Copter airframe quality checks and telemetry diagnostics.
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================
          6. RELATED PLATFORMS ("Explore More from Bamboo Copter" — Opens in New Tab)
         ======================================================================== */}
      {relatedProducts.length > 0 && (
        <section className="py-20 bg-[#f8fafc] dark:bg-[#050505] border-b border-slate-200 dark:border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-mono uppercase text-[#be8420] dark:text-[#FEC44F] font-bold block mb-1">
                  BAMBOO COPTER FLEET
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-heading">
                  Explore More from Bamboo Copter
                </h2>
              </div>

              <Link
                href="/products"
                className="text-xs font-bold uppercase tracking-wider text-[#be8420] dark:text-[#FEC44F] hover:underline flex items-center gap-1"
              >
                <span>View All Platforms</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <a
                  key={rel.id}
                  href={getProductHref(rel.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] overflow-hidden transition-all flex flex-col justify-between p-5 shadow-xs hover:shadow-xl"
                >
                  <div className="h-40 rounded-2xl bg-slate-100 dark:bg-[#080808] p-4 flex items-center justify-center mb-4">
                    <img
                      src={rel.primary_image_url}
                      alt={rel.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#be8420] dark:text-[#FEC44F] uppercase font-bold">
                      {rel.badge || 'INDIGENOUS UAV'}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading mt-0.5 group-hover:text-[#FEC44F] transition-colors">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-neutral-400 line-clamp-2 mt-1">
                      {rel.summary || rel.tagline}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between text-xs font-heading font-bold text-slate-900 dark:text-white group-hover:text-[#FEC44F]">
                    <span>Learn More</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================
          7. DEMO / SPEAK WITH OUR EXPERTS BANNER
         ======================================================================== */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-[#0a0a0a] via-[#141108] to-[#0a0a0a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FEC44F]">
              DIRECT PROCUREMENT &amp; LIVE FIELD TRIALS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading leading-tight">
              <span className="border-b-4 border-[#FEC44F] pb-1">Book a Demo</span> or Speak with Our Aerospace Experts!
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-sub max-w-xl pt-2">
              Discuss payload integration, custom institutional tenders, or schedule an evaluation sortie for {product.name}.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-8 shadow-2xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FEC44F] text-black flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase text-slate-500 font-bold">Official Email</div>
                  <a href="mailto:info@bamboocopter.in" className="font-heading font-bold text-base hover:underline">
                    info@bamboocopter.in
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-[#FEC44F] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase text-slate-500 font-bold">Aerospace Desk</div>
                  <a href="tel:+919909012345" className="font-heading font-bold text-base hover:underline">
                    +91 99090 12345
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-[#FEC44F] text-white hover:text-black font-heading text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Configure &amp; Book Live Demo →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Brochure Lead-Capture Modal ("Get the Detailed Brochure!") */}
      {brochureModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#111111] rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 dark:border-neutral-800 shadow-2xl relative">
            <button
              type="button"
              onClick={() => {
                setBrochureModalOpen(false);
                setLeadSuccess(false);
              }}
              aria-label="Close brochure modal"
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-neutral-900 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#be8420] dark:text-[#FEC44F]">
              TECHNICAL DATASHEET // {product.name}
            </span>
            <h3 className="font-heading text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              Get the Detailed Spec Brochure!
            </h3>

            {leadSuccess ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                  Request Logged &amp; Brochure Ready
                </h4>
                <p className="text-xs text-slate-600 dark:text-neutral-300">
                  Our aerospace engineering desk has logged your request for {product.name}.
                </p>
                {product.brochure_url ? (
                  <a
                    href={product.brochure_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FEC44F] text-black font-heading text-xs font-bold uppercase"
                  >
                    <Download className="w-4 h-4" />
                    <span>Open PDF Brochure</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setBrochureModalOpen(false)}
                    className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black font-heading text-xs font-bold uppercase cursor-pointer"
                  >
                    Done
                  </button>
                )}
              </div>
            ) : (
              <form onSubmit={handleBrochureSubmit} className="mt-5 space-y-3.5">
                {leadError && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-500">
                    {leadError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={leadForm.name}
                    onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FEC44F]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Contact Number *"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FEC44F]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={leadForm.email}
                    onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FEC44F]"
                  />
                  <input
                    type="text"
                    placeholder="Organization / Institute"
                    value={leadForm.organization}
                    onChange={(e) => setLeadForm({ ...leadForm, organization: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FEC44F]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="City"
                    value={leadForm.city}
                    onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FEC44F]"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={leadForm.state}
                    onChange={(e) => setLeadForm({ ...leadForm, state: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FEC44F]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={leadSubmitting}
                  className="w-full py-3.5 rounded-xl bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black hover:bg-[#FEC44F] hover:text-black font-heading text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
                >
                  {leadSubmitting ? 'Preparing Spec Brochure...' : 'Download Brochure'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Configurator / Quote Modal */}
      <ConfiguratorModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialDrone={product.name}
      />
    </div>
  );
}
