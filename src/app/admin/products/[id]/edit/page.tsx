import React from 'react';
import { notFound } from 'next/navigation';
import { getProductByIdAdmin, getCategories } from '@/lib/data/products';
import { ProductForm } from '@/components/admin/ProductForm';

interface EditProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  const { getAllProductsAdmin } = await import('@/lib/data/products');
  const products = await getAllProductsAdmin();
  return products.map((p) => ({
    id: p.id,
  }));
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const resolvedParams = await params;
  const [product, categories] = await Promise.all([
    getProductByIdAdmin(resolvedParams.id),
    getCategories(),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <ProductForm initialProduct={product} categories={categories} />
    </div>
  );
}