import React from 'react';
import { getAllProductsAdmin, getCategories } from '@/lib/data/products';
import { ProductAdminTable } from '@/components/admin/ProductAdminTable';

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    getAllProductsAdmin(),
    getCategories(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white font-heading">
          Fleet Airframe Management
        </h1>
        <p className="text-xs text-slate-400 font-sub mt-1">
          Manage defense airframes, adjust specifications, control published visibility, and archive discontinued platforms.
        </p>
      </div>

      <ProductAdminTable initialProducts={products} categories={categories} />
    </div>
  );
}