import { z } from 'zod';

export const specificationItemSchema = z.object({
  label: z.string().min(1, 'Label is required'),
  value: z.string().min(1, 'Value is required'),
  unit: z.string().optional(),
  category: z.enum(['avionics', 'propulsion', 'payload', 'performance', 'physical']).optional(),
});

export const productVariantSchema = z.object({
  name: z.string().min(1, 'Variant name is required'),
  speed: z.string().default(''),
  range: z.string().default(''),
  payload: z.string().default(''),
  endurance: z.string().default(''),
  description: z.string().default(''),
  image_url: z.string().optional(),
});

export const productSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  slug: z
    .string()
    .min(2, 'Slug must be at least 2 characters')
    .max(100)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase alphanumeric with hyphens'),
  category_id: z.string().nullable().optional(),
  tagline: z.string().max(200).default(''),
  summary: z.string().max(500).default(''),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  badge: z.string().max(50).default(''),
  badge_color: z.string().default(''),
  speed: z.string().max(50).default(''),
  range: z.string().max(50).default(''),
  flight_time: z.string().max(50).default(''),
  payload: z.string().max(50).default(''),
  status: z.enum(['draft', 'published', 'archived']).default('published'),
  is_featured: z.boolean().default(false),
  sort_order: z.number().int().default(0),
  features: z.array(z.string()).default([]),
  specifications: z.array(specificationItemSchema).default([]),
  variants: z.array(productVariantSchema).optional(),
  overview_title: z.string().max(140).optional(),
  overview_image_url: z.string().optional(),
  fifth_kpi_label: z.string().max(40).optional(),
  fifth_kpi_value: z.string().max(40).optional(),
  brochure_url: z.string().nullable().optional(),
  primary_image_url: z.string().min(1, 'Primary image is required'),
});

export type ProductInput = z.infer<typeof productSchema>;

export const enquirySchema = z.object({
  name: z.string().min(2, 'Full name is required (at least 2 characters)').max(80),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid contact phone number').max(25),
  organization: z.string().max(120).optional().default(''),
  product_id: z.string().nullable().optional(),
  product_name: z.string().max(100).optional().default(''),
  mission: z.string().max(100).optional().default(''),
  camera: z.string().max(100).optional().default(''),
  battery: z.string().max(100).optional().default(''),
  radio_link: z.string().max(100).optional().default(''),
  message: z.string().max(2500, 'Message cannot exceed 2500 characters').optional().default(''),
});

export type EnquiryInput = z.input<typeof enquirySchema>;

export const categorySchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(2, 'Category name must be at least 2 characters').max(60),
  slug: z
    .string()
    .min(2, 'Slug must be at least 2 characters')
    .max(60)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase alphanumeric with hyphens'),
  description: z.string().max(300).optional().default(''),
  sort_order: z.number().int().default(0),
});

export type CategoryInput = z.infer<typeof categorySchema>;

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid administrator email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginInput = z.infer<typeof loginSchema>;
