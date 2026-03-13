import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Min 6 characters'),
})

export const registerSchema = z.object({
  first_name: z.string().min(1, 'Required'),
  last_name: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Min 8 characters'),
  confirm_password: z.string(),
}).refine(d => d.password === d.confirm_password, {
  message: "Passwords don't match",
  path: ['confirm_password'],
})

export const resetSchema = z.object({
  email: z.string().email('Invalid email'),
})

export const productSchema = z.object({
  name: z.string().min(1, 'Required'),
  description: z.string().optional(),
  price: z.number().min(0),
  compare_price: z.number().optional().nullable(),
  inventory: z.number().int().min(0),
  sku: z.string().optional(),
  category_id: z.string().optional().nullable(),
  status: z.enum(['active', 'draft', 'out_of_stock']).default('active'),
  is_digital: z.boolean().default(false),
  weight: z.number().optional().nullable(),
  tags: z.array(z.string()).default([]),
})

export const categorySchema = z.object({
  name: z.string().min(1, 'Required'),
  slug: z.string().min(1, 'Required'),
  description: z.string().optional(),
  is_visible: z.boolean().default(true),
})

export const customerSchema = z.object({
  first_name: z.string().min(1, 'Required'),
  last_name: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  notes: z.string().optional(),
})

export const couponSchema = z.object({
  code: z.string().min(3, 'Min 3 chars'),
  type: z.enum(['fixed', 'percentage', 'free_shipping', 'point']),
  value: z.number().min(0),
  min_purchase: z.number().optional().nullable(),
  max_uses: z.number().int().optional().nullable(),
  starts_at: z.string().min(1, 'Required'),
  expires_at: z.string().min(1, 'Required'),
})

export const profileSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  bio: z.string().optional(),
  location: z.string().optional(),
  language: z.string().default('English'),
  timezone: z.string().default('GMT+00:00'),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type ResetInput = z.infer<typeof resetSchema>
export type ProductInput = z.infer<typeof productSchema>
export type CategoryInput = z.infer<typeof categorySchema>
export type CustomerInput = z.infer<typeof customerSchema>
export type CouponInput = z.infer<typeof couponSchema>
export type ProfileInput = z.infer<typeof profileSchema>
