import { Metadata } from 'next';
import { getPublishedProducts, getCategories } from '@/lib/data/products';
import { ProductCatalogView } from '@/components/ProductCatalogView';

export const metadata: Metadata = {
  title: 'Made in India Drones, Ready-to-Fly UAVs & DIY Kits',
  description:
    'Explore Made in India drones and DIY student drone kits by Bamboo Copter: Pramaan 10, Vernik Pro, Avika Pro, Bamboo Breeze Pro, Nano Bee, and Devika STEM Kit for defence, industry, schools & colleges.',
  keywords: [
    'made in India drone',
    'plug and play drone',
    'ready to fly drone India',
    'buy drone in India',
    'FPV drone price in India',
    'DIY drone kit India',
    'educational drone for students',
    'Pramaan 10',
    'Avika Pro',
    'Vernik Pro',
    'Bamboo Breeze',
    'Nano Bee',
  ],
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'Made in India Drones & Educational Kits | Bamboo Copter',
    description:
      'Indigenous heavy-lift UAVs, tactical FPV interceptors, AI ISR rigs, micro recon drones, and student DIY build kits.',
    url: '/products',
    images: [{ url: '/assets/pramaan-10.png', width: 1200, height: 630 }],
  },
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getPublishedProducts(),
    getCategories(),
  ]);

  return (
    <ProductCatalogView
      initialProducts={products}
      categories={categories}
      initialCategory="all"
    />
  );
}