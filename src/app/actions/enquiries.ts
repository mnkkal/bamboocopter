import { enquirySchema, EnquiryInput } from '@/lib/schema';
import { createClient as createBrowserClient } from '@/lib/supabase/client';
import { addLocalEnquiry, updateLocalEnquiryStatus } from '@/lib/data/products';
import { EnquiryStatus } from '@/lib/types';

// Simple in-memory IP/submission rate limiter for spam prevention
const submissionTimestamps = new Map<string, number>();

export interface SubmitEnquiryResult {
  success: boolean;
  referenceNo?: string;
  reference_no?: string;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function submitEnquiryAction(data: EnquiryInput): Promise<SubmitEnquiryResult> {
  // 1. Zod Validation
  const parsed = enquirySchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: 'Please verify the highlighted form fields.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const validData = parsed.data;

  // 2. Anti-spam rate limiting by email/phone
  const rateKey = `${validData.email.toLowerCase()}_${validData.phone}`;
  const lastSubmit = submissionTimestamps.get(rateKey);
  const now = Date.now();
  if (lastSubmit && now - lastSubmit < 15000) {
    return {
      success: false,
      error: 'Too many submissions in a short period. Please wait 15 seconds.',
    };
  }
  submissionTimestamps.set(rateKey, now);

  // 3. Generate unique server-controlled reference number
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const referenceNo = `BC-ENQ-${year}-${randomSuffix}`;

  // 4. Persist to Database or Local Store
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes('placeholder')) {
    // Local / shared hosting fallback persistence
    addLocalEnquiry({
      id: `enq-${Date.now()}`,
      reference_no: referenceNo,
      product_id: validData.product_id || null,
      product_name: validData.product_name || null,
      name: validData.name,
      email: validData.email,
      phone: validData.phone,
      organization: validData.organization,
      mission: validData.mission,
      camera: validData.camera,
      battery: validData.battery,
      radio_link: validData.radio_link,
      message: validData.message,
      status: 'new',
      created_at: new Date().toISOString(),
    });

    return {
      success: true,
      referenceNo,
      reference_no: referenceNo,
    };
  }

  try {
    const supabase = createBrowserClient();
    const { error } = await supabase.from('enquiries').insert({
      reference_no: referenceNo,
      product_id: validData.product_id || null,
      product_name: validData.product_name || null,
      name: validData.name,
      email: validData.email,
      phone: validData.phone,
      organization: validData.organization,
      mission: validData.mission,
      camera: validData.camera,
      battery: validData.battery,
      radio_link: validData.radio_link,
      message: validData.message,
      status: 'new',
    });

    if (error) {
      console.error('Failed to persist enquiry to Supabase:', error);
    }

    // Always mirror into local store so Admin Dashboard / Enquiries sync immediately
    addLocalEnquiry({
      id: `enq-${Date.now()}`,
      reference_no: referenceNo,
      product_id: validData.product_id || null,
      product_name: validData.product_name || null,
      name: validData.name,
      email: validData.email,
      phone: validData.phone,
      organization: validData.organization,
      mission: validData.mission,
      camera: validData.camera,
      battery: validData.battery,
      radio_link: validData.radio_link,
      message: validData.message,
      status: 'new',
      created_at: new Date().toISOString(),
    });

    return {
      success: true,
      referenceNo,
      reference_no: referenceNo,
    };
  } catch (err) {
    console.error('submitEnquiryAction error:', err);
    return {
      success: false,
      error: 'An unexpected error occurred while transmitting your request. Please try again.',
    };
  }
}

// Admin Action: Update status of an enquiry
export async function updateEnquiryStatusAction(id: string, status: EnquiryStatus) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes('placeholder')) {
    updateLocalEnquiryStatus(id, status);
    return { success: true };
  }

  try {
    const supabase = createBrowserClient();
    const { error } = await supabase
      .from('enquiries')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Update status error:', error);
      updateLocalEnquiryStatus(id, status);
      return { success: false, error: error.message };
    }

    updateLocalEnquiryStatus(id, status);
    return { success: true };
  } catch (err) {
    console.error('updateEnquiryStatusAction error:', err);
    updateLocalEnquiryStatus(id, status);
    return { success: true };
  }
}
