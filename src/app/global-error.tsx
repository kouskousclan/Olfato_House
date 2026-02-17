'use client'

import * as Sentry from "@sentry/nextjs" // Import Sentry
import { useEffect } from "react"
import { Button } from "@/components/atoms/Button"

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        // Log the error to Sentry
        Sentry.captureException(error)
        console.error(error)
    }, [error])

    return (
        <html>
            <body className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 text-center">
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold font-serif text-luxury-gold">Une erreur inattendue est survenue</h2>
                    <p className="text-gray-500 max-w-md mx-auto">
                        Nous avons été notifiés du problème. Veuillez réessayer ou contacter le support.
                    </p>
                    <Button onClick={() => reset()}>Réessayer</Button>
                </div>
            </body>
        </html>
    )
}
