/**
 * Admin Dashboard Hooks - React Query
 * Mutations with optimistic updates for CRUD operations
 */

'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { perfumeKeys } from './usePerfumes'
import { Perfume } from '@/data/perfumes'

/**
 * Delete perfume mutation
 */
export function useDeletePerfume() {
    const queryClient = useQueryClient()
    const supabase = createClient()

    return useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase
                .from('perfumes')
                .delete()
                .eq('id', id)

            if (error) throw error
        },
        // Optimistic update
        onMutate: async (id) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: perfumeKeys.lists() })

            // Snapshot previous value
            const previousPerfumes = queryClient.getQueryData(perfumeKeys.lists())

            // Optimistically remove from all lists
            queryClient.setQueriesData(
                { queryKey: perfumeKeys.lists() },
                (old: Perfume[] | undefined) => {
                    if (!old) return old
                    return old.filter((p) => p.id !== id)
                }
            )

            return { previousPerfumes }
        },
        onError: (_err, _id, context) => {
            // Rollback on error
            if (context?.previousPerfumes) {
                queryClient.setQueryData(perfumeKeys.lists(), context.previousPerfumes)
            }
        },
        onSettled: () => {
            // Always refetch after error or success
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
            const { error, data: updated } = await supabase
                .from('perfumes')
                .update(data)
                .eq('id', id)
                .select()
                .single()

            if (error) throw error
            return updated
        },
        onSuccess: (_data, variables) => {
            // Invalidate queries
            queryClient.invalidateQueries({ queryKey: perfumeKeys.lists() })
            queryClient.invalidateQueries({ queryKey: perfumeKeys.stats() })

            // Invalidate specific detail if SKU in data
            if (variables.data.sku) {
                queryClient.invalidateQueries({
                    queryKey: perfumeKeys.detail(variables.data.sku),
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
            const { error, data: created } = await supabase
                .from('perfumes')
                .insert(data)
                .select()
                .single()

            if (error) throw error
            return created
        },
        onSuccess: () => {
            // Invalidate all perfume lists
            queryClient.invalidateQueries({ queryKey: perfumeKeys.lists() })
            queryClient.invalidateQueries({ queryKey: perfumeKeys.stats() })
        },
    })
}

/**
 * Toggle featured status mutation
 */
export function useToggleFeatured() {
    const queryClient = useQueryClient()
    const supabase = createClient()

    return useMutation({
        mutationFn: async ({ id, isFeatured }: { id: string; isFeatured: boolean }) => {
            const { error } = await supabase
                .from('perfumes')
                .update({ is_featured: !isFeatured })
                .eq('id', id)

            if (error) throw error
        },
        // Optimistic toggle
        onMutate: async ({ id, isFeatured }) => {
            await queryClient.cancelQueries({ queryKey: perfumeKeys.lists() })

            const previousPerfumes = queryClient.getQueryData(perfumeKeys.lists())

            // Optimistically toggle
            queryClient.setQueriesData(
                { queryKey: perfumeKeys.lists() },
                (old: Perfume[] | undefined) => {
                    if (!old) return old
                    return old.map((p) =>
                        p.id === id ? { ...p, is_featured: !isFeatured } : p
                    )
                }
            )

            return { previousPerfumes }
        },
        onError: (_err, _vars, context) => {
            if (context?.previousPerfumes) {
                queryClient.setQueryData(perfumeKeys.lists(), context.previousPerfumes)
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: perfumeKeys.lists() })
            queryClient.invalidateQueries({ queryKey: perfumeKeys.stats() })
        },
    })
}

/**
 * Bulk delete mutation
 */
export function useBulkDeletePerfumes() {
    const queryClient = useQueryClient()
    const supabase = createClient()

    return useMutation({
        mutationFn: async (ids: string[]) => {
            const { error } = await supabase
                .from('perfumes')
                .delete()
                .in('id', ids)

            if (error) throw error
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: perfumeKeys.lists() })
            queryClient.invalidateQueries({ queryKey: perfumeKeys.stats() })
        },
    })
}
