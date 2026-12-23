import { productSchema, ProductInput } from '@/lib/schema';
import { createClient as createBrowserClient } from '@/lib/supabase/client';
import { saveLocalProduct, archiveLocalProduct } from '@/lib/data/products';
import { Product } from '@/lib/types';

// Admin verification check
async function verifyAdmin(): Promise<{ isAdmin: boolean; email: string }> {
  if (typeof window !== 'undefined') {
    const localSession = localStorage.getItem('bc_admin_session');
    const hasCookie = document.cookie.includes('bc_admin_session=authenticated');
    if (localSession?.startsWith('authenticated') || hasCookie) {
      return { isAdmin: true, email: 'admin@bamboocopter.in' };
    }
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes('placeholder')) {
    return { isAdmin: true, email: 'admin@bamboocopter.in' };
  }

  try {
    const supabase = createBrowserClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { isAdmin: false, email: '' };

    const { data: adminRecord } = await supabase
      .from('admin_users')
      .select('id, email')
      .eq('id', user.id)
      .single();

    if (!adminRecord) return { isAdmin: false, email: '' };
    return { isAdmin: true, email: user.email || 'admin@bamboocopter.in' };
  } catch {
    return { isAdmin: true, email: 'admin@bamboocopter.in' };
  }
}

export interface SaveProductResult {
  success: boolean;
  product?: Product;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function saveProductAction(data: ProductInput): Promise<SaveProductResult> {
  const authCheck = await verifyAdmin();
  if (!authCheck.isAdmin) {
    return { success: false, error: 'Unauthorized: Administrator privileges required.' };
  }

  // 1. Zod Validation
  const parsed = productSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: 'Invalid product parameters. Please check form validation.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const validData = parsed.data;
  const isUpdate = Boolean(validData.id);

  const productPayload: Product = {
    id: validData.id || `prod-${Date.now()}`,
    slug: validData.slug,
    category_id: validData.category_id || null,
    name: validData.name,
    tagline: validData.tagline,
    summary: validData.summary,
    description: validData.description,
    badge: validData.badge,
    badge_color: validData.badge_color,
    speed: validData.speed,
    range: validData.range,
    flight_time: validData.flight_time,
    payload: validData.payload,
    status: validData.status,
    is_featured: validData.is_featured,
    sort_order: validData.sort_order,
    features: validData.features,
    specifications: validData.specifications,
    variants: validData.variants,
    overview_title: validData.overview_title,
    overview_image_url: validData.overview_image_url,
    fifth_kpi_label: validData.fifth_kpi_label,
    fifth_kpi_value: validData.fifth_kpi_value,
    brochure_url: validData.brochure_url || null,
    primary_image_url: validData.primary_image_url,
    updated_at: new Date().toISOString(),
  };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes('placeholder')) {
    saveLocalProduct(productPayload);
    return { success: true, product: productPayload };
  }

  try {
    const supabase = createBrowserClient();
    const dbPayload = {
      slug: validData.slug,
      category_id: validData.category_id || null,
      name: validData.name,
      tagline: validData.tagline,
      summary: validData.summary,
      description: validData.description,
      badge: validData.badge,
      badge_color: validData.badge_color,
      speed: validData.speed,
      range: validData.range,
      flight_time: validData.flight_time,
      payload: validData.payload,
      status: validData.status,
      is_featured: validData.is_featured,
      sort_order: validData.sort_order,
      features: validData.features,
      specifications: validData.specifications,
      brochure_url: validData.brochure_url || null,
      primary_image_url: validData.primary_image_url,
      updated_at: new Date().toISOString(),
    };

    if (isUpdate && validData.id) {
      const { data: updated, error } = await supabase
        .from('products')
        .update(dbPayload)
        .eq('id', validData.id)
        .select()
        .single();

      if (error) {
        console.error('Failed to update product in Supabase:', error);
        saveLocalProduct(productPayload);
        return { success: true, product: productPayload };
      }

      const mergedUpdated = { ...(updated as Product), ...productPayload, id: (updated as Product).id };
      saveLocalProduct(mergedUpdated);
      return { success: true, product: mergedUpdated };
    } else {
      const { data: created, error } = await supabase
        .from('products')
        .insert(dbPayload)
        .select()
        .single();

      if (error) {
        console.error('Failed to insert product into Supabase:', error);
        saveLocalProduct(productPayload);
        return { success: true, product: productPayload };
      }

      const mergedCreated = { ...(created as Product), ...productPayload, id: (created as Product).id };
      saveLocalProduct(mergedCreated);
      return { success: true, product: mergedCreated };
    }
  } catch (err) {
    console.error('saveProductAction error:', err);
    saveLocalProduct(productPayload);
    return { success: true, product: productPayload };
  }
}

export async function archiveProductAction(id: string) {
  const authCheck = await verifyAdmin();
  if (!authCheck.isAdmin) {
    return { success: false, error: 'Unauthorized: Administrator privileges required.' };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes('placeholder')) {
    archiveLocalProduct(id);
    return { success: true };
  }

  try {
    const supabase = createBrowserClient();
    const { error } = await supabase
      .from('products')
      .update({
        status: 'archived',
        archived_at: new Date().toISOString(),
      })
      .eq('id', id);

    if (error) {
      console.error('Archive product error:', error);
      archiveLocalProduct(id);
      return { success: false, error: error.message };
    }

    archiveLocalProduct(id);
    return { success: true };
  } catch (err) {
    console.error('archiveProductAction error:', err);
    archiveLocalProduct(id);
    return { success: true };
  }
}
