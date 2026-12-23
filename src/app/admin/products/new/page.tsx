import React from 'react';
import { getCategories } from '@/lib/data/products';
import { ProductForm } from '@/components/admin/ProductForm';

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <ProductForm categories={categories} />
    </div>
  );
}