'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Product, Category } from '@/lib/types';
import { getClientProductById, getClientCategories } from '@/lib/data/products';
import { ProductForm } from '@/components/admin/ProductForm';

function resolveIdFromLocation(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get('id');
  if (queryId) return queryId.trim();

  const segments = window.location.pathname.split('/').filter(Boolean);
  const editIdx = segments.indexOf('edit');
  if (editIdx > 0) {
    return decodeURIComponent(segments[editIdx - 1]);
  }
  return '';
}

export default function DynamicAdminEditProductPage() {
  const [ready, setReady] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const syncProduct = () => {
      const id = resolveIdFromLocation();
      setCategories(getClientCategories());
      setProduct(id ? getClientProductById(id) : null);
      setReady(true);
    };
    syncProduct();
    window.addEventListener('bc-products-updated', syncProduct);
    return () => window.removeEventListener('bc-products-updated', syncProduct);
  }, []);

  if (!ready) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center text-slate-400 font-mono text-xs uppercase">
        Loading Airframe Record...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-xl font-bold text-white font-heading">Airframe Record Not Found</h1>
        <p className="text-sm text-slate-400">
          This product could not be located in the local admin inventory.
        </p>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-black font-heading text-xs font-bold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Fleet Inventory</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <ProductForm initialProduct={product} categories={categories} />
    </div>
  );
}
