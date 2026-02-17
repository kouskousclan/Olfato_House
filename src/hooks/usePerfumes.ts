/**
 * React Query Hooks for Perfumes
 * Centralized data fetching with caching
 */

'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { Perfume, Category } from '@/data/perfumes'

// Query Keys
export const perfumeKeys = {
    all: ['perfumes'] as const,
    lists: () => [...perfumeKeys.all, 'list'] as const,
    list: (filters: PerfumeFilters) => [...perfumeKeys.lists(), { filters }] as const,
    details: () => [...perfumeKeys.all, 'detail'] as const,
    detail: (sku: string) => [...perfumeKeys.details(), sku] as const,
    stats: () => [...perfumeKeys.all, 'stats'] as const,
}

export interface PerfumeFilters {
    genre?: Category | 'All'
    search?: string
    featured?: boolean
    limit?: number
}

/**
 * Fetch all perfumes with optional filters
 */
export function usePerfumes(filters: PerfumeFilters = {}) {
    const supabase = createClient()

    return useQuery({
        queryKey: perfumeKeys.list(filters),
        queryFn: async () => {
            let query = supabase
                .from('perfumes')
                .select('*')
                .order('created_at', { ascending: false })

            // Apply filters
            if (filters.genre && filters.genre !== 'All') {
                query = query.eq('genre', filters.genre)
            }

            if (filters.search) {
                query = query.or(`name.ilike.%${filters.search}%,inspiration.ilike.%${filters.search}%`)
            }

            if (filters.featured !== undefined) {
                query = query.eq('is_featured', filters.featured)
            }

            if (filters.limit) {
                query = query.limit(filters.limit)
            }

            const { data, error } = await query

            if (error) throw error
            return (data || []) as Perfume[]
        },
        staleTime: 5 * 60 * 1000, // 5 minutes
    })
}

/**
 * Fetch single perfume by SKU
 */
export function usePerfume(sku: string) {
    const supabase = createClient()

    return useQuery({
        queryKey: perfumeKeys.detail(sku),
        queryFn: async () => {
            const { data, error } = await supabase
                .from('perfumes')
                .select('*')
                .eq('sku', sku)
                .single()

            if (error) throw error
            return data as Perfume
        },
        enabled: !!sku,
        staleTime: 10 * 60 * 1000, // 10 minutes
    })
}

/**
 * Fetch dashboard statistics
 */
export function usePerfumeStats() {
    const supabase = createClient()

    return useQuery({
        queryKey: perfumeKeys.stats(),
        queryFn: async () => {
            const { data, error } = await supabase
                .from('perfumes')
                .select('genre, stock_status, is_featured')

            if (error) throw error

            const perfumes = data as any[]

            const stats = {
                total: perfumes.length,
                byGenre: {
                    Homme: perfumes.filter((p: any) => p.genre === 'Homme').length,
                    Femme: perfumes.filter((p: any) => p.genre === 'Femme').length,
                    Mixte: perfumes.filter((p: any) => p.genre === 'Mixte').length,
                },
                byStock: {
                    en_stock: perfumes.filter((p: any) => p.stock_status === 'en_stock').length,
                    rupture: perfumes.filter((p: any) => p.stock_status === 'rupture').length,
                    limite: perfumes.filter((p: any) => p.stock_status === 'limite').length,
                },
                featured: perfumes.filter((p: any) => p.is_featured).length,
            }

            return stats
        },
        staleTime: 2 * 60 * 1000, // 2 minutes
    })
}

/**
 * Delete perfume mutation with optimistic updates
 */
export function useDeletePerfume() {
    const queryClient = useQueryClient()
    const supabase = createClient()

    return useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase.from('perfumes').delete().eq('id', id)
            if (error) throw error
        },
        onMutate: async (id) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: perfumeKeys.lists() })

            // Snapshot previous value
            const previousPerfumes = queryClient.getQueryData(perfumeKeys.lists())

            // Optimistically remove from cache
            queryClient.setQueriesData({ queryKey: perfumeKeys.lists() }, (old: Perfume[] | undefined) => {
                if (!old) return old
                return old.filter((p) => p.id !== id)
            })

            return { previousPerfumes }
        },
        onError: (_err, _id, context) => {
            // Rollback on error
            if (context?.previousPerfumes) {
                queryClient.setQueryData(perfumeKeys.lists(), context.previousPerfumes)
            }
        },
        onSettled: () => {
            // Refetch after mutation
            queryClient.invalidateQueries({ queryKey: perfumeKeys.lists() })
            queryClient.invalidateQueries({ queryKey: perfumeKeys.stats() })
        },
    })
}

/**
 * Update perfume mutation
 */
export function useUpdatePerfume() {
    const queryClient = useQueryClient()
    const supabase = createClient()

    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: Partial<Perfume> }) => {
            const { error } = await supabase.from('perfumes').update(data).eq('id', id)
            if (error) throw error
        },
        onSuccess: (_data, variables) => {
            // Invalidate and refetch
            queryClient.invalidateQueries({ queryKey: perfumeKeys.lists() })
            queryClient.invalidateQueries({ queryKey: perfumeKeys.stats() })

            // Invalidate specific perfume detail if SKU available
            if (variables.data.sku) {
                queryClient.invalidateQueries({
                    queryKey: perfumeKeys.detail(variables.data.sku)
                })
            }
        },
    })
}

/**
 * Create perfume mutation
 */
export function useCreatePerfume() {
    const queryClient = useQueryClient()
    const supabase = createClient()

    return useMutation({
        mutationFn: async (data: Partial<Perfume>) => {
            const { error } = await supabase.from('perfumes').insert(data)
            if (error) throw error
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: perfumeKeys.lists() })
            queryClient.invalidateQueries({ queryKey: perfumeKeys.stats() })
        },
    })
}
