import { enquirySchema, EnquiryInput } from '@/lib/schema';
import { addLocalEnquiry, updateLocalEnquiryStatus } from '@/lib/data/products';
import { EnquiryStatus } from '@/lib/types';

const submissionTimestamps = new Map<string, number>();

export interface SubmitEnquiryResult {
  success: boolean;
  referenceNo?: string;
  reference_no?: string;
  whatsappUrl?: string;
  emailSent?: boolean;
  whatsappApiSent?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function submitEnquiryAction(data: EnquiryInput): Promise<SubmitEnquiryResult> {
  const parsed = enquirySchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: 'Please verify the highlighted form fields.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const validData = parsed.data;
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

  // Attempt live PHP + MySQL dispatch (/api/enquiries.php)
  if (typeof window !== 'undefined') {
    try {
      const resp = await fetch('/api/enquiries.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(validData),
      });

      const contentType = resp.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const json = (await resp.json()) as {
          success?: boolean;
          reference_no?: string;
          whatsapp_url?: string;
          email_sent?: boolean;
          whatsapp_api_sent?: boolean;
          error?: string;
        };

        if (!resp.ok || !json.success) {
          return {
            success: false,
            error: json.error || 'Failed to save enquiry to MySQL.',
          };
        }

        const refNo = json.reference_no || `BC-ENQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        addLocalEnquiry({
          id: `enq-${Date.now()}`,
          reference_no: refNo,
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
          referenceNo: refNo,
          reference_no: refNo,
          whatsappUrl: json.whatsapp_url,
          emailSent: Boolean(json.email_sent),
          whatsappApiSent: Boolean(json.whatsapp_api_sent),
        };
      }
    } catch {
      // Static local dev server without PHP fallback below
    }
  }

  // Fallback for local Node dev preview when PHP API is not mounted
  const year = new Date().getFullYear();
  const referenceNo = `BC-ENQ-${year}-${Math.floor(1000 + Math.random() * 9000)}`;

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
    emailSent: false,
    whatsappApiSent: false,
  };
}

export async function updateEnquiryStatusAction(
  id: string,
  status: EnquiryStatus
): Promise<{ success: boolean; error?: string }> {
  updateLocalEnquiryStatus(id, status);
  return { success: true };
}
