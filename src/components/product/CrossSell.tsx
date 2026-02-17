'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Button } from '@/components/atoms/Button'

export function CrossSell() {
    return (
        <div className="py-12 bg-[#fafafa]">
            <div className="max-w-4xl mx-auto px-6">
                <h3 className="font-serif text-2xl text-center mb-8 text-luxury-black">Fréquemment acheté ensemble</h3>

                <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-white p-6 rounded-sm shadow-sm border border-gray-100">
                    {/* Main Product (Placeholder) */}
                    <div className="flex flex-col items-center">
                        <div className="w-32 h-32 bg-gray-100 relative mb-2">
                            {/* <Image src="/path/to/current.jpg" fill className="object-cover" /> */}
                            <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-400">Ce Produit</div>
                        </div>
                        <p className="font-serif text-sm">Parfum Actuel</p>
                        <p className="font-mono text-xs text-gray-500">1200 MAD</p>
                    </div>

                    <div className="text-gray-300">
                        <Plus size={24} />
                    </div>

                    {/* Suggested Product */}
                    <div className="flex flex-col items-center">
                        <div className="w-32 h-32 bg-gray-100 relative mb-2">
                            <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-400">Coffret Découverte</div>
                        </div>
                        <p className="font-serif text-sm">Coffret Découverte</p>
                        <p className="font-mono text-xs text-gray-500">300 MAD</p>
                    </div>

                    <div className="text-gray-300 hidden md:block">
                        =
                    </div>

                    {/* Bundle Action */}
                    <div className="flex flex-col items-center gap-2">
                        <p className="font-mono text-lg font-bold text-luxury-black">1500 MAD</p>
                        <Button className="w-full bg-black text-white hover:bg-luxury-gold">
                            Ajouter le lot
                        </Button>
                        <p className="text-[10px] text-green-600">Économisez 5% sur le lot</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
