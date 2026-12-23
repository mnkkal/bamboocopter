import React from 'react';
import { getCategories, getAllProductsAdmin } from '@/lib/data/products';
import { CategoriesManager } from '@/components/admin/CategoriesManager';

export default async function AdminCategoriesPage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getAllProductsAdmin(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white font-heading">
          Category Architecture
        </h1>
        <p className="text-xs text-slate-400 font-sub mt-1">
          Define and structure drone fleet categories across public and internal systems.
        </p>
      </div>

      <CategoriesManager initialCategories={categories} products={products} />
    </div>
  );
}