'use client'

import { useState } from 'react'
import { Star, MessageCircle, ShoppingBag, Eye, Check } from 'lucide-react'
import { Info } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { TrustBadges } from './TrustBadges'
import { cn } from '@/lib/utils'
import { Perfume } from '@/data/perfumes'

interface ProductInfoProps {
    product: Perfume
}

export function ProductInfo({ product }: ProductInfoProps) {
    const [quantity, setQuantity] = useState(1)

    // Mock social proof data
    const viewers = Math.floor(Math.random() * (12 - 3 + 1)) + 3 // Random between 3 and 12

    const whatsappMessage = `Bonjour, je souhaite commander le parfum ${product.name} (Ref: ${product.sku}).`
    const whatsappLink = `https://wa.me/212600000000?text=${encodeURIComponent(whatsappMessage)}`

    // Generate price installments (Mock Klarna/Afterpay)
    const installmentPrice = (Number(product.price) / 4).toFixed(2)

    return (
        <div className="flex flex-col h-full">
            {/* Header / Social Proof */}
            <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                    <span className="inline-block px-3 py-1 text-[10px] uppercase tracking-[0.2em] border border-gray-900/10 rounded-full text-gray-500">
                        {product.genre}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <span className="text-gray-400 ml-1 font-normal">(4.9/5)</span>
                    </div>
                </div>

                <h1 className="font-serif text-4xl lg:text-6xl text-luxury-black mb-2 leading-[1.1]">
                    {product.name}
                </h1>
                <p className="text-luxury-gold text-lg lg:text-xl font-serif italic font-light">
                    {product.inspiration}
                </p>
            </div>

            {/* Price & Scarcity */}
            <div className="mb-8 p-4 bg-gray-50 rounded-sm border border-gray-100">
                <div className="flex items-end gap-4 mb-2">
                    <p className="text-3xl font-mono font-medium text-gray-900">
                        {Number(product.price).toFixed(2)} <span className="text-base text-gray-500">MAD</span>
                    </p>
                    {/* Optional Strikethrough for sale */}
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                    <span className="bg-gray-200 px-1 rounded">4x</span>
                    <span>Paiement en 4 fois de <strong>{installmentPrice} MAD</strong> sans frais.</span>
                </div>

                {/* Scarcity Indicator */}
                <div className="flex items-center gap-2 text-xs text-red-500 animate-pulse">
                    <Eye size={14} />
                    <span className="font-medium">{viewers} personnes consultent cet article.</span>
                </div>
            </div>

            {/* Selectors (Mock for now since schema is limited) */}
            <div className="mb-8 space-y-4">
                <div>
                    <div className="flex justify-between text-xs uppercase tracking-widest mb-2">
                        <span className="text-gray-500">Taille</span>
                        <span className="text-luxury-gold cursor-pointer underline">Guide des tailles</span>
                    </div>
                    <div className="flex gap-2">
                        <button className="h-10 px-6 border-2 border-black bg-black text-white text-sm font-medium">100ml</button>
                        <button className="h-10 px-6 border border-gray-200 text-gray-400 text-sm font-medium line-through cursor-not-allowed">50ml</button>
                    </div>
                </div>
            </div>

            {/* CTA Actions */}
            <div className="space-y-3 mb-8">
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full flex items-center justify-center gap-3 bg-black text-white px-8 py-4 transition-all hover:bg-luxury-gold hover:text-black shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                    <span className="uppercase tracking-widest text-sm font-bold">Commander via WhatsApp</span>
                    <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                </a>

                <p className="text-center text-[10px] text-gray-400 uppercase tracking-wider flex items-center justify-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Stock Limité • Expédié sous 24h
                </p>
            </div>

            {/* Trust Badges */}
            <TrustBadges />

            {/* Technical Accordions Placeholder (Description Section essentially) */}
            <div className="prose prose-sm text-gray-600 mb-8">
                <h3 className="text-luxury-black font-serif text-lg mb-2">Le mot du Parfumeur</h3>
                <p>{product.description_fr || product.description_en || "Une fragrance d'exception."}</p>
            </div>

        </div>
    )
}
