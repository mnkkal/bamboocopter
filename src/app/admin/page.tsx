import React from 'react';
import { getAllProductsAdmin, getEnquiriesAdmin, getCategories } from '@/lib/data/products';
import { AdminDashboardLive } from '@/components/admin/AdminDashboardLive';

export default async function AdminDashboardPage() {
  const [products, enquiries, categories] = await Promise.all([
    getAllProductsAdmin(),
    getEnquiriesAdmin(),
    getCategories(),
  ]);

  return (
    <AdminDashboardLive
      initialProducts={products}
      initialEnquiries={enquiries}
      initialCategories={categories}
    />
  );
}
