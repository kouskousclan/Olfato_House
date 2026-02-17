/**
 * TanStack Query (React Query) Provider
 * Global configuration for data fetching and caching
 */

'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'

export function ReactQueryProvider({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        // Default to 5 minutes stale time
                        staleTime: 5 * 60 * 1000,
                        // Retry failed requests
                        retry: 1,
                        // Refetch on window focus in production
                        refetchOnWindowFocus: process.env.NODE_ENV === 'production',
                    },
                    mutations: {
                        retry: 1,
                    },
                },
            })
    )

    return (
        <QueryClientProvider client={queryClient}>
            {children}
            {process.env.NODE_ENV === 'development' && (
                <ReactQueryDevtools
                    initialIsOpen={false}
                    position="bottom"
                />
            )}
        </QueryClientProvider>
    )
}
