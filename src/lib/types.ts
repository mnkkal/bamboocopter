// Bamboo Copter Production TypeScript Definitions

export interface Category {
  id: string;
  slug: string;
  name: string;
  description?: string;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface SpecificationItem {
  label: string;
  value: string;
  unit?: string;
  category?: 'avionics' | 'propulsion' | 'payload' | 'performance' | 'physical';
}

export type ProductSpecification = SpecificationItem;

export interface ProductVariant {
  name: string;
  speed: string;
  range: string;
  payload: string;
  endurance: string;
  description: string;
  image_url?: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  alt_text: string;
  sort_order: number;
  is_primary: boolean;
  created_at?: string;
}

export interface Product {
  id: string;
  slug: string;
  category_id: string | null;
  category?: Category;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  badge: string;
  badge_color: string;
  speed: string;
  range: string;
  flight_time: string;
  payload: string;
  status: 'draft' | 'published' | 'archived';
  is_featured: boolean;
  sort_order: number;
  features: string[];
  specifications: SpecificationItem[];
  variants?: ProductVariant[];
  overview_title?: string;
  overview_image_url?: string;
  fifth_kpi_label?: string;
  fifth_kpi_value?: string;
  brochure_url?: string | null;
  primary_image_url: string;
  images?: ProductImage[];
  created_at?: string;
  updated_at?: string;
  archived_at?: string | null;
}

export type EnquiryStatus = 'new' | 'in_review' | 'contacted' | 'closed';

export interface Enquiry {
  id: string;
  reference_no: string;
  product_id?: string | null;
  product_name?: string | null;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  mission?: string;
  camera?: string;
  battery?: string;
  radio_link?: string;
  message?: string;
  status: EnquiryStatus;
  created_at?: string;
  updated_at?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  role: 'admin' | 'superadmin';
  created_at: string;
}

export interface AuditLog {
  id: string;
  admin_email: string;
  action: string;
  entity_type: string;
  entity_id: string;
  payload: Record<string, unknown>;
  created_at: string;
}

export interface HeroSlideConfig {
  id: string;
  heading: string;
  text: string;
  buttonLabel: string;
  buttonHref: string;
  image: string;
  imageAlt: string;
  isCutout?: boolean;
}

export interface PartnerLogoItem {
  id: string;
  name: string;
  subtitle?: string;
  logo_url: string;
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  category: string;
  image_url: string;
  caption?: string;
}

export interface TrainingProgramItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  eligibility: string;
  image_url: string;
  brochure_url: string;
  specs: string[];
}

export interface TestimonialEntry {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar_url: string;
  duration?: string;
  video_url?: string;
}

export interface TeamMemberEntry {
  id: string;
  name: string;
  role: string;
  avatar_url: string;
  linkedin_url?: string;
}

export interface TeamGroupEntry {
  id: string;
  name: string;
  department: string;
  headcount: string;
  description: string;
  highlights: string[];
}

export interface QuotationFaqItem {
  id: string;
  question: string;
  answer: string;
  sort_order?: number;
}

export interface QuotationSettings {
  whatsapp_enabled: boolean;
  whatsapp_number: string;
  whatsapp_api_url?: string;
  whatsapp_api_token?: string;
  whatsapp_greeting?: string;
  email_enabled: boolean;
  admin_email: string;
  from_email?: string;
  email_subject_prefix?: string;
  faqs: QuotationFaqItem[];
}

export interface SiteCmsConfig {
  heroSlides: HeroSlideConfig[];
  partners: PartnerLogoItem[];
  gallery: GalleryPhotoItem[];
  trainingPrograms: TrainingProgramItem[];
  testimonials: TestimonialEntry[];
  team?: TeamMemberEntry[];
  teamGroups?: TeamGroupEntry[];
  quotationSettings?: QuotationSettings;
}
