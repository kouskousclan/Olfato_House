/**
 * Supabase Client with Connection Pooling
 * Optimized for production performance
 */

import { createClient } from '@supabase/supabase-js'

// Connection pooling configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables')
}

// Optimized client with pooling
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        persistSession: false, // Server-side: no session persistence
        autoRefreshToken: false,
    },
    db: {
        schema: 'public',
    },
    global: {
        headers: {
            'x-application-name': 'olfato-catalog',
        },
    },
    // Connection pooling (managed by Supabase)
    realtime: {
        params: {
            eventsPerSecond: 10, // Rate limiting
        },
    },
})

// Query helpers with built-in caching hints

/**
 * Get all perfumes with optimized query
 * Uses composite index: idx_perfumes_created_desc
 */
export async function getAllPerfumes() {
    const { data, error } = await supabase
        .from('perfumes')
        .select('id, sku, name, genre, inspiration, price, image_url, is_featured, stock_status')
        .order('created_at', { ascending: false })

    if (error) throw error
    return data
}

/**
 * Get perfume by SKU with index optimization
 * Uses index: idx_perfumes_sku
 */
export async function getPerfumeBySKU(sku: string) {
    const { data, error } = await supabase
        .from('perfumes')
        .select('*')
        .eq('sku', sku)
        .single()

    if (error) throw error
    return data
}

/**
 * Get featured perfumes
 * Uses composite index: idx_perfumes_featured_created
 */
export async function getFeaturedPerfumes(limit = 10) {
    const { data, error } = await supabase
        .from('perfumes')
        .select('id, sku, name, genre, inspiration, price, image_url')
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(limit)

    if (error) throw error
    return data
}

/**
 * Full-text search with relevance ranking
 * Uses function: search_perfumes() with GIN index
 */
export async function searchPerfumes(query: string) {
    const { data, error } = await supabase
        .rpc('search_perfumes', { search_query: query })

    if (error) throw error
    return data
}

/**
 * Get perfumes by genre with filtering
 * Uses composite index: idx_perfumes_genre_featured
 */
export async function getPerfumesByGenre(genre: string) {
    const { data, error } = await supabase
        .from('perfumes')
        .select('id, sku, name, genre, inspiration, price, image_url, is_featured')
        .eq('genre', genre)
        .order('is_featured', { ascending: false })
        .order('created_at', { ascending: false })

    if (error) throw error
    return data
}

/**
 * Increment view count (optimized with function)
 */
export async function incrementViewCount(sku: string) {
    const { error } = await supabase
        .rpc('increment_perfume_views', { perfume_sku: sku })

    if (error) console.error('Failed to increment views:', error)
}

/**
 * Get admin statistics (from materialized view)
 * MUCH faster than computing on-the-fly
 */
export async function getAdminStats() {
    const { data, error } = await supabase
        .from('perfume_stats')
        .select('*')
        .single()

    if (error) throw error
    return data
}
