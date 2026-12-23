import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductBySlug, getPublishedProducts } from '@/lib/data/products';
import { ProductDetailView } from '@/components/ProductDetailView';
import { buildProductSchema } from '@/lib/seo/schema';

interface ProductDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const products = await getPublishedProducts();
  return products.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} | Made in India Drone Specifications & Enquiry`,
    description: product.summary || product.description,
    keywords: [
      product.name,
      `${product.name} drone`,
      `${product.name} price India`,
      'made in India drone',
      'Bamboo Copter',
      product.badge,
    ],
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} — ${product.tagline} | Bamboo Copter`,
      description: product.summary || product.description,
      url: `/products/${product.slug}`,
      images: [{ url: product.primary_image_url, width: 1200, height: 630 }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const allPublished = await getPublishedProducts();
  const relatedProducts = allPublished.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildProductSchema(product)),
        }}
      />
      <ProductDetailView product={product} relatedProducts={relatedProducts} />
    </>
  );
}