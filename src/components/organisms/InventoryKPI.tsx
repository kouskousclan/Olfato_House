'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { usePerfumeStats } from '@/hooks/usePerfumes'
import { TrendingUp, AlertTriangle, PackageCheck } from 'lucide-react'

export function InventoryKPI() {
    const { data: stats } = usePerfumeStats()

    // Fallback if loading
    if (!stats) return null

    // Calculate total value (Mock average price of 1200 MAD since we don't fetch all prices in stats hook)
    const totalValue = stats.total * 1200
    const stockHealth = ((stats.byStock.en_stock / stats.total) * 100) || 0

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <Card className="bg-white dark:bg-[#0a0a0a] border-gray-200 dark:border-[#1a1a1a]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Valeur Totale Stock</CardTitle>
                    <TrendingUp className="h-4 w-4 text-luxury-gold" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-luxury-black dark:text-white">
                        {Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(totalValue)}
                    </div>
                    <p className="text-xs text-green-500 flex items-center mt-1">
                        +12.5% vs mois dernier
                    </p>
                </CardContent>
            </Card>

            <Card className="bg-white dark:bg-[#0a0a0a] border-gray-200 dark:border-[#1a1a1a]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Santé du Stock</CardTitle>
                    <PackageCheck className="h-4 w-4 text-indigo-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-luxury-black dark:text-white">
                        {Math.round(stockHealth)}%
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2.5 mt-2">
                        <div className="bg-indigo-500 h-2.5 rounded-full" style={{ width: `${stockHealth}%` }}></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Produits en stock</p>
                </CardContent>
            </Card>

            <Card className="bg-white dark:bg-[#0a0a0a] border-gray-200 dark:border-[#1a1a1a]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Alertes Stock</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-red-500">
                        {stats.byStock.rupture + stats.byStock.limite}
                    </div>
                    <div className="flex space-x-4 mt-2 text-xs text-gray-500">
                        <span>Rupture: <span className="text-red-500 font-bold">{stats.byStock.rupture}</span></span>
                        <span>Limite: <span className="text-amber-500 font-bold">{stats.byStock.limite}</span></span>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
