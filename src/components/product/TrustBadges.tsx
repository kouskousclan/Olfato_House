'use client'

import { ShieldCheck, Truck, RotateCcw, Award } from 'lucide-react'

export function TrustBadges() {
    return (
        <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-100 my-8">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-luxury-gold/10 rounded-full text-luxury-gold">
                    <ShieldCheck size={20} />
                </div>
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-900">Authentique</p>
                    <p className="text-[10px] text-gray-500">Garantie 100% Original</p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className="p-2 bg-luxury-gold/10 rounded-full text-luxury-gold">
                    <Truck size={20} />
                </div>
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-900">Livraison</p>
                    <p className="text-[10px] text-gray-500">Gratuite partout au Maroc</p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className="p-2 bg-luxury-gold/10 rounded-full text-luxury-gold">
                    <RotateCcw size={20} />
                </div>
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-900">Retour</p>
                    <p className="text-[10px] text-gray-500">30 Jours Satisfait ou Remboursé</p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className="p-2 bg-luxury-gold/10 rounded-full text-luxury-gold">
                    <Award size={20} />
                </div>
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-900">Qualité</p>
                    <p className="text-[10px] text-gray-500">Parfums de Niche</p>
                </div>
            </div>
        </div>
    )
}
