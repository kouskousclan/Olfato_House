'use client'

import { Navbar } from "@/components/organisms/Navbar"
import { Hero } from "@/components/ui/Hero"
import { Catalog } from "@/components/features/Catalog"
import { Footer } from "@/components/organisms/Footer"
import { ScrollToTop } from "@/components/ui/ScrollToTop"
import { usePerfumes } from "@/hooks/usePerfumes"

export default function Home() {
  // Fetch perfumes using React Query
  const { data: perfumes = [], isLoading, error } = usePerfumes({
    limit: 500, // Load all perfumes with caching
  })

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900">
      <Navbar />
      <Hero />

      {error && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-800 dark:text-red-200">
              Erreur lors du chargement des produits. Veuillez réessayer.
            </p>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-luxury-gold mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Chargement...</p>
          </div>
        </div>
      ) : (
        <Catalog initialPerfumes={perfumes} />
      )}

      <Footer />
      <ScrollToTop />
    </div>
  )
}
