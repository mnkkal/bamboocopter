'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { Product } from '@/lib/types';
import { getClientProductBySlug, getClientPublishedProducts, hydrateProductsFromPhpApi } from '@/lib/data/products';
import { ProductDetailView } from '@/components/ProductDetailView';

function resolveSlugFromLocation(): string {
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

export default function DynamicProductViewerPage() {
  const [ready, setReady] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const syncProduct = () => {
      const slug = resolveSlugFromLocation();
      if (!slug) {
        setProduct(null);
        setRelatedProducts([]);
        setReady(true);
        return;
      }
      const found = getClientProductBySlug(slug);
      setProduct(found);
      const published = getClientPublishedProducts();
      setRelatedProducts(published.filter((p) => p.slug !== slug).slice(0, 4));
      setReady(true);
    };

    syncProduct();
    hydrateProductsFromPhpApi();
    window.addEventListener('bc-products-updated', syncProduct);
    window.addEventListener('storage', syncProduct);
    return () => {
      window.removeEventListener('bc-products-updated', syncProduct);
      window.removeEventListener('storage', syncProduct);
    };
  }, []);

  if (!ready) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center px-4">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-8 h-8 border-2 border-[#FEC44F] border-t-transparent rounded-full animate-spin" />
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
            Loading Aircraft Telemetry...
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center px-4 pt-24">
        <div className="max-w-md w-full text-center p-8 rounded-3xl bg-[#0d0d0d] border border-neutral-800 space-y-5">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-[#FEC44F]/10 border border-[#FEC44F]/30 flex items-center justify-center text-[#FEC44F]">
            <Compass className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold font-heading">Platform Not Found</h1>
          <p className="text-sm text-neutral-400 font-sub">
            This airframe configuration is either unpublished, archived, or stored in another browser profile.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FEC44F] text-black font-heading text-xs font-bold uppercase tracking-wider hover:bg-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse Fleet Catalogue</span>
          </Link>
        </div>
      </div>
    );
  }

  return <ProductDetailView product={product} relatedProducts={relatedProducts} />;
}
