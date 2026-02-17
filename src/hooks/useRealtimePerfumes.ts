'use client'

import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { perfumeKeys } from './usePerfumes'
import { toast } from 'sonner' // Using Sonner as installed in R3.3

export function useRealtimePerfumes() {
    const queryClient = useQueryClient()
    const supabase = createClient()

    useEffect(() => {
        const channel = supabase
            .channel('perfume-db-changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'perfumes',
                },
                (payload) => {
                    // console.log('Realtime update:', payload)

                    // Invalidate queries to refetch data
                    queryClient.invalidateQueries({ queryKey: perfumeKeys.lists() })
                    queryClient.invalidateQueries({ queryKey: perfumeKeys.stats() })

                    // Optional: Show toast notification
                    if (payload.eventType === 'INSERT') {
                        toast.success('Nouveau parfum ajouté !')
                    } else if (payload.eventType === 'DELETE') {
                        toast.info('Parfum supprimé.')
                    } else if (payload.eventType === 'UPDATE') {
                        // We could be more specific here if we wanted
                        toast.info('Catalogue mis à jour.')
                    }
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [queryClient, supabase])
}
