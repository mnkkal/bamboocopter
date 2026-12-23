import { createClient as createServerClient } from '../supabase/server';
import { Product, Category, Enquiry } from '../types';
import { SEED_CATEGORIES, SEED_PRODUCTS } from './seedData';

// Fallback in-memory copy for offline/local development when Supabase is not connected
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
  {
    id: 'enq-002',
    reference_no: 'BC-ENQ-2026-6420',
    product_name: 'Vernik Pro',
    name: 'Rajesh Singhania',
    email: 'rajesh@aerodefense.in',
    phone: '+91 99090 98765',
    organization: 'AeroSurveillance Systems',
    mission: 'Perimeter Defense & Ingress',
    camera: '1080p 120fps Low-Latency Digital HD',
    battery: 'High-Discharge 6S 4500mAh',
    radio_link: '900MHz Dual Diversity',
    message: 'Looking to acquire an evaluation batch of 10 Vernik Pro airframes for counter-UAS drills.',
    status: 'in_review',
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
];

// Helper to check if Supabase is actually configured
function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(url && key && !url.includes('placeholder'));
}

// 1. Get published products (Public)
export async function getPublishedProducts(categorySlug?: string): Promise<Product[]> {
  if (!isSupabaseConfigured()) {
    let result = localProducts.filter((p) => p.status === 'published' && !p.archived_at);
    if (categorySlug && categorySlug !== 'all') {
      const cat = localCategories.find((c) => c.slug === categorySlug);
      if (cat) {
        result = result.filter((p) => p.category_id === cat.id);
      }
    }
    return result.sort((a, b) => a.sort_order - b.sort_order);
  }

  try {
    const supabase = await createServerClient();
    let query = supabase
      .from('products')
      .select('*, categories(*)')
      .eq('status', 'published')
      .is('archived_at', null)
      .order('sort_order', { ascending: true });

    if (categorySlug && categorySlug !== 'all') {
      const { data: catData } = await supabase.from('categories').select('id').eq('slug', categorySlug).single();
      if (catData) {
        query = query.eq('category_id', catData.id);
      }
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      console.warn('Supabase query returned empty/error, using seed fallback:', error?.message);
      return localProducts.filter((p) => p.status === 'published' && !p.archived_at);
    }

    return data as unknown as Product[];
  } catch (err) {
    console.error('getPublishedProducts error:', err);
    return localProducts.filter((p) => p.status === 'published' && !p.archived_at);
  }
}

// 2. Get product by slug (Public)
export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured()) {
    const prod = localProducts.find((p) => p.slug === slug && p.status === 'published' && !p.archived_at);
    if (!prod) return null;
    const cat = localCategories.find((c) => c.id === prod.category_id);
    return { ...prod, category: cat };
  }

  try {
    const supabase = await createServerClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(*)')
      .eq('slug', slug)
      .eq('status', 'published')
      .is('archived_at', null)
      .single();

    if (error || !data) {
      const prod = localProducts.find((p) => p.slug === slug && p.status === 'published' && !p.archived_at);
      if (!prod) return null;
      const cat = localCategories.find((c) => c.id === prod.category_id);
      return { ...prod, category: cat };
    }

    return data as unknown as Product;
  } catch (err) {
    console.error('getProductBySlug error:', err);
    const prod = localProducts.find((p) => p.slug === slug && p.status === 'published' && !p.archived_at);
    return prod || null;
  }
}

// 3. Get all categories (Public & Admin)
export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured()) {
    return [...localCategories].sort((a, b) => a.sort_order - b.sort_order);
  }

  try {
    const supabase = await createServerClient();
    const { data, error } = await supabase.from('categories').select('*').order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) {
      return [...localCategories];
    }
    return data as Category[];
  } catch (err) {
    console.error('getCategories error:', err);
    return [...localCategories];
  }
}

// 4. Get all products for admin (Admin)
export async function getAllProductsAdmin(): Promise<Product[]> {
  if (!isSupabaseConfigured()) {
    return [...localProducts].sort((a, b) => a.sort_order - b.sort_order);
  }

  try {
    const supabase = await createServerClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(*)')
      .order('sort_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return [...localProducts];
    }
    return data as unknown as Product[];
  } catch (err) {
    console.error('getAllProductsAdmin error:', err);
    return [...localProducts];
  }
}

// 5. Get product by ID for admin (Admin)
export async function getProductByIdAdmin(id: string): Promise<Product | null> {
  if (!isSupabaseConfigured()) {
    const prod = localProducts.find((p) => p.id === id);
    return prod || null;
  }

  try {
    const supabase = await createServerClient();
    const { data, error } = await supabase.from('products').select('*, categories(*)').eq('id', id).single();
    if (error || !data) {
      return localProducts.find((p) => p.id === id) || null;
    }
    return data as unknown as Product;
  } catch (err) {
    console.error('getProductByIdAdmin error:', err);
    return localProducts.find((p) => p.id === id) || null;
  }
}

// 6. Get all enquiries for admin (Admin)
export async function getEnquiriesAdmin(): Promise<Enquiry[]> {
  if (!isSupabaseConfigured()) {
    return [...localEnquiries].sort((a, b) => new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime());
  }

  try {
    const supabase = await createServerClient();
    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return [...localEnquiries];
    }
    return data as Enquiry[];
  } catch (err) {
    console.error('getEnquiriesAdmin error:', err);
    return [...localEnquiries];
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
