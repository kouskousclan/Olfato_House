'use client'

import { Package, Globe, Tag, AlertTriangle, Eye, Loader2 } from 'lucide-react'
import { StatCard } from '@/components/molecules/StatCard'
import { GenreChart } from '@/components/organisms/GenreChart'
import { TopProductsChart } from '@/components/organisms/TopProductsChart'
import { SalesChart } from '@/components/organisms/SalesChart'
import { InventoryKPI } from '@/components/organisms/InventoryKPI'
import { usePerfumes, usePerfumeStats } from '@/hooks/usePerfumes'
import { useRealtimePerfumes } from '@/hooks/useRealtimePerfumes'
import { Perfume } from '@/data/perfumes'

export default function AdminDashboard() {
    // Enable Realtime Updates
    useRealtimePerfumes()

    // Fetch all perfumes for detailed calculations
    const { data: perfumes = [], isLoading: perfumesLoading } = usePerfumes({ limit: 1000 })

    // Fetch basic stats
    const { data: stats, isLoading: statsLoading } = usePerfumeStats()

    const isLoading = perfumesLoading || statsLoading

    // Calculate additional dashboard metrics
    const dashboardData = !isLoading && perfumes.length > 0 ? {
        total: perfumes.length,

        // Oriental count/percent
        orientalCount: perfumes.filter((p: Perfume) => p.genre === 'Oriental' || p.Genre === 'Oriental').length,
        orientalPercent: Math.round((perfumes.filter((p: Perfume) => p.genre === 'Oriental' || p.Genre === 'Oriental').length / perfumes.length) * 100),

        // Top brand by inspiration
        topBrand: (() => {
            const brands: Record<string, number> = {}
            perfumes.forEach((p: Perfume) => {
                const brand = p.inspiration || p.Inspiration || 'Unknown'
                brands[brand] = (brands[brand] || 0) + 1
            })
            const topEntry = Object.entries(brands).sort((a, b) => b[1] - a[1])[0]
            return topEntry ? `${topEntry[0]} (${topEntry[1]})` : 'Aucune'
        })(),

        // Missing images
        missingImages: perfumes.filter((p: Perfume) => !p.image_url).length,

        // Genre chart data
        genreData: Object.entries(stats?.byGenre || {}).map(([name, value]) => ({
            name,
            value
        })),

        // Top products by views
        topProducts: perfumes
            .sort((a: Perfume, b: Perfume) => (b.views_count || 0) - (a.views_count || 0))
            .slice(0, 5)
            .map((p: Perfume) => ({
                name: p.name || p["Nom du Parfum"] || 'Unknown',
                views: p.views_count || 0
            })),

        // Stock alerts
        stockAlerts: perfumes.filter((p: Perfume) => p.stock_status && p.stock_status !== 'en_stock').length
    } : null

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-luxury-gold mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">Chargement du dashboard...</p>
                </div>
            </div>
        )
    }

    if (!dashboardData) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <p className="text-gray-600 dark:text-gray-400">Aucune donnée disponible</p>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                    Dashboard OlfatO
                </h1>

                {/* Advanced KPI Cards */}
                <InventoryKPI />

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-8">
                    <StatCard
                        title="Produits Totaux"
                        value={dashboardData.total.toString()}
                        icon={Package}
                    />
                    <StatCard
                        title="Inspirations Orientales"
                        value={`${dashboardData.orientalPercent}%`}
                        subtext={`${dashboardData.orientalCount} produits`}
                        icon={Globe}
                    />
                    <StatCard
                        title="Top Inspiration"
                        value={dashboardData.topBrand}
                        icon={Tag}
                    />
                    <StatCard
                        title="Images Manquantes"
                        value={dashboardData.missingImages.toString()}
                        icon={AlertTriangle}
                        color={dashboardData.missingImages > 0 ? 'bg-red-500' : 'bg-green-500'}
                    />
                </div>

                {/* Charts Section 1 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <GenreChart data={dashboardData.genreData as any} />
                    <TopProductsChart data={dashboardData.topProducts} />
                </div>

                {/* Advanced Sales Chart */}
                <div className="mb-8">
                    <SalesChart />
                </div>

                {/* Stock Alerts */}
                {dashboardData.stockAlerts > 0 && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-8">
                        <div className="flex items-center">
                            <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mr-2" />
                            <p className="text-red-800 dark:text-red-200 font-medium">
                                {dashboardData.stockAlerts} produit(s) en rupture ou stock limité
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
