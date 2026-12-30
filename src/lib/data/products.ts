import { Product, Category, Enquiry } from '../types';
import { SEED_CATEGORIES, SEED_PRODUCTS } from './seedData';

let localProducts = [...SEED_PRODUCTS];
let localCategories = [...SEED_CATEGORIES];
let localEnquiries: Enquiry[] = [
  {
    id: 'enq-001',
    reference_no: 'BC-ENQ-2026-8812',
    product_name: 'Pramaan 10',
    name: 'Lt. Col. Vikram Malhotra',
    email: 'v.malhotra@mod.gov.in',
    phone: '+91 98110 54321',
    organization: 'High Altitude Tactical Wing',
    mission: 'Tactical Defense & Remote Himalayan Drops',
    camera: 'Dual 4K + Radiometric Thermal',
    battery: 'Extended Range 12S Li-Ion',
    radio_link: 'AES-256 Encrypted FHSS',
    message: 'Requesting formal field demonstration at Leh sector for high-altitude logistical payload evaluations.',
    status: 'new',
    created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
];

// 1. Get published products (Build-time / SSR seed snapshot)
export async function getPublishedProducts(categorySlug?: string): Promise<Product[]> {
  let result = localProducts.filter((p) => p.status === 'published' && !p.archived_at);
  if (categorySlug && categorySlug !== 'all') {
    const cat = localCategories.find((c) => c.slug === categorySlug);
    if (cat) {
      result = result.filter((p) => p.category_id === cat.id);
    }
  }
  return result.sort((a, b) => a.sort_order - b.sort_order);
}

// 2. Get product by slug (Build-time / SSR seed snapshot)
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const prod = localProducts.find((p) => p.slug === slug && p.status === 'published' && !p.archived_at);
  if (!prod) return null;
  const cat = localCategories.find((c) => c.id === prod.category_id);
  return { ...prod, category: cat };
}

// 3. Get all categories (Build-time / SSR seed snapshot)
export async function getCategories(): Promise<Category[]> {
  return [...localCategories].sort((a, b) => a.sort_order - b.sort_order);
}

// 4. Get all products for admin
export async function getAllProductsAdmin(): Promise<Product[]> {
  return [...localProducts].sort((a, b) => a.sort_order - b.sort_order);
}

// 5. Get product by ID for admin
export async function getProductByIdAdmin(id: string): Promise<Product | null> {
  return localProducts.find((p) => p.id === id) || null;
}

// 6. Get all enquiries for admin
export async function getEnquiriesAdmin(): Promise<Enquiry[]> {
  return [...localEnquiries].sort(
    (a, b) => new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime()
  );
}

// Hydrate live products & categories from PHP + MySQL API (/api/products.php & /api/categories.php)
export async function hydrateProductsFromPhpApi(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const [prodResp, catResp] = await Promise.all([
      fetch('/api/products.php', { headers: { Accept: 'application/json' }, cache: 'no-store' }),
      fetch('/api/categories.php', { headers: { Accept: 'application/json' }, cache: 'no-store' }),
    ]);

    if (prodResp.ok && (prodResp.headers.get('content-type') || '').includes('application/json')) {
      const pJson = (await prodResp.json()) as { success?: boolean; products?: Product[] };
      if (pJson.success && Array.isArray(pJson.products) && pJson.products.length > 0) {
        localProducts = pJson.products;
        window.localStorage.setItem('bc_products_v1', JSON.stringify(pJson.products));
        window.dispatchEvent(new CustomEvent('bc-products-updated'));
      }
    }

    if (catResp.ok && (catResp.headers.get('content-type') || '').includes('application/json')) {
      const cJson = (await catResp.json()) as { success?: boolean; categories?: Category[] };
      if (cJson.success && Array.isArray(cJson.categories) && cJson.categories.length > 0) {
        localCategories = cJson.categories;
        window.localStorage.setItem('bc_categories_v1', JSON.stringify(cJson.categories));
        window.dispatchEvent(new CustomEvent('bc-categories-updated'));
      }
    }
  } catch {
    // Graceful fallback when running standalone static dev without Apache/PHP
  }
}

export function getClientAllProducts(): Product[] {
  if (typeof window === 'undefined') {
    return [...localProducts].sort((a, b) => a.sort_order - b.sort_order);
  }
  try {
    const raw = window.localStorage.getItem('bc_products_v1');
    if (!raw) {
      return [...localProducts].sort((a, b) => a.sort_order - b.sort_order);
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      localProducts = parsed;
      return [...parsed].sort((a, b) => a.sort_order - b.sort_order);
    }
  } catch {
    // Fallback to seed copy
  }
  return [...localProducts].sort((a, b) => a.sort_order - b.sort_order);
}

export function getClientPublishedProducts(categorySlug?: string): Product[] {
  let list = getClientAllProducts().filter((p) => p.status === 'published' && !p.archived_at);
  if (categorySlug && categorySlug !== 'all') {
    const cat = getClientCategories().find((c) => c.slug === categorySlug);
    if (cat) {
      list = list.filter((p) => p.category_id === cat.id);
    }
  }
  return list;
}

export function getClientProductBySlug(slug: string): Product | null {
  const list = getClientPublishedProducts();
  const prod = list.find((p) => p.slug === slug);
  if (!prod) return null;
  const cat = getClientCategories().find((c) => c.id === prod.category_id);
  return { ...prod, category: cat };
}

export function getClientProductById(id: string): Product | null {
  const list = getClientAllProducts();
  const prod = list.find((p) => p.id === id);
  if (!prod) return null;
  const cat = getClientCategories().find((c) => c.id === prod.category_id);
  return { ...prod, category: cat };
}

export function getClientCategories(): Category[] {
  if (typeof window === 'undefined') {
    return [...localCategories].sort((a, b) => a.sort_order - b.sort_order);
  }
  try {
    const raw = window.localStorage.getItem('bc_categories_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        localCategories = parsed;
        return [...parsed].sort((a, b) => a.sort_order - b.sort_order);
      }
    }
  } catch {
    // Fallback to seed copy
  }
  return [...localCategories].sort((a, b) => a.sort_order - b.sort_order);
}

export function saveLocalCategory(category: Category) {
  const current = getClientCategories();
  const idx = current.findIndex((c) => c.id === category.id || c.slug === category.slug);
  if (idx >= 0) {
    current[idx] = { ...current[idx], ...category };
  } else {
    current.push(category);
  }
  localCategories = current;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem('bc_categories_v1', JSON.stringify(current));
      window.dispatchEvent(new CustomEvent('bc-categories-updated'));
    } catch {
      // Ignore storage errors
    }
  }
}

export function getClientAllEnquiries(): Enquiry[] {
  if (typeof window === 'undefined') {
    return [...localEnquiries];
  }
  try {
    const raw = window.localStorage.getItem('bc_enquiries_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        localEnquiries = parsed;
        return [...parsed];
      }
    }
  } catch {
    // Fallback to seed copy
  }
  return [...localEnquiries];
}

export function getProductHref(slug: string): string {
  const isSeeded = SEED_PRODUCTS.some((p) => p.slug === slug);
  return isSeeded ? `/products/${slug}` : `/products/view?slug=${encodeURIComponent(slug)}`;
}

export function getAdminProductEditHref(id: string): string {
  const isSeeded = SEED_PRODUCTS.some((p) => p.id === id);
  return isSeeded ? `/admin/products/${id}/edit` : `/admin/products/edit?id=${encodeURIComponent(id)}`;
}

// In-memory + localStorage mutation helpers for client/static synchronization
export function addLocalEnquiry(enquiry: Enquiry) {
  const current = getClientAllEnquiries();
  const next = [enquiry, ...current.filter((e) => e.id !== enquiry.id)];
  localEnquiries = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem('bc_enquiries_v1', JSON.stringify(next));
      window.dispatchEvent(new CustomEvent('bc-enquiries-updated'));
    } catch {
      // Ignore storage errors
    }
  }
}

export function updateLocalEnquiryStatus(id: string, status: Enquiry['status']) {
  const current = getClientAllEnquiries();
  const item = current.find((e) => e.id === id);
  if (item) {
    item.status = status;
    item.updated_at = new Date().toISOString();
  }
  localEnquiries = current;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem('bc_enquiries_v1', JSON.stringify(current));
      window.dispatchEvent(new CustomEvent('bc-enquiries-updated'));
    } catch {
      // Ignore storage errors
    }
  }
}

export function saveLocalProduct(product: Product) {
  const current = getClientAllProducts();
  const idx = current.findIndex((p) => p.id === product.id || p.slug === product.slug);
  if (idx >= 0) {
    current[idx] = { ...current[idx], ...product, updated_at: new Date().toISOString() };
  } else {
    current.push({
      ...product,
      id: product.id || `prod-${Date.now()}`,
      created_at: new Date().toISOString(),
    });
  }
  localProducts = current;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem('bc_products_v1', JSON.stringify(current));
      window.dispatchEvent(new CustomEvent('bc-products-updated'));
    } catch {
      // Ignore storage quota issues
    }
  }
}

export function archiveLocalProduct(id: string) {
  const current = getClientAllProducts();
  const prod = current.find((p) => p.id === id);
  if (prod) {
    prod.status = 'archived';
    prod.archived_at = new Date().toISOString();
    localProducts = current;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('bc_products_v1', JSON.stringify(current));
        window.dispatchEvent(new CustomEvent('bc-products-updated'));
      } catch {
        // Ignore storage errors
      }
    }
  }
}
