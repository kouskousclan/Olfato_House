/**
 * Zod Validation Schemas
 * Type-safe validation for perfume data
 */

import { z } from 'zod'

// Genre enum validation
export const GenreSchema = z.enum(['Homme', 'Femme', 'Mixte'])

// Stock status enum validation
export const StockStatusSchema = z.enum(['en_stock', 'rupture', 'limite'])

// Perfume creation/update schema
export const PerfumeSchema = z.object({
    sku: z
        .string()
        .min(3, 'SKU doit contenir au moins 3 caractères')
        .max(20, 'SKU ne peut pas dépasser 20 caractères')
        .regex(/^[A-Z0-9]+$/, 'SKU doit contenir uniquement des lettres majuscules et chiffres'),

    name: z
        .string()
        .min(1, 'Le nom est requis')
        .max(200, 'Le nom ne peut pas dépasser 200 caractères'),

    genre: GenreSchema,

    inspiration: z
        .string()
        .min(1, 'L\'inspiration est requise')
        .max(500, 'L\'inspiration ne peut pas dépasser 500 caractères'),

    price: z
        .number()
        .nonnegative('Le prix doit être positif ou zéro')
        .max(99999, 'Le prix ne peut pas dépasser 99999'),

    image_url: z
        .string()
        .url('URL d\'image invalide')
        .optional()
        .or(z.literal('')),

    description_fr: z.string().optional().or(z.literal('')),
    description_en: z.string().optional().or(z.literal('')),
    description_ar: z.string().optional().or(z.literal('')),

    stock_status: StockStatusSchema.default('en_stock'),
    is_featured: z.boolean().default(false),

    Ref_Supp: z.string().optional().or(z.literal('')),
})

// Type inference from schema
export type PerfumeInput = z.infer<typeof PerfumeSchema>

// Partial schema for updates
export const PerfumeUpdateSchema = PerfumeSchema.partial()

// Admin user schema
export const AdminUserSchema = z.object({
    email: z
        .string()
        .email('Email invalide'),

    password: z
        .string()
        .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre'),

    role: z.string().default('admin'),
})

export type AdminUserInput = z.infer<typeof AdminUserSchema>

// Search/Filter schema
export const SearchParamsSchema = z.object({
    query: z.string().optional(),
    genre: GenreSchema.optional(),
    stock_status: StockStatusSchema.optional(),
    is_featured: z.boolean().optional(),
    page: z.number().int().positive().default(1),
    limit: z.number().int().positive().max(100).default(20),
})

export type SearchParams = z.infer<typeof SearchParamsSchema>
