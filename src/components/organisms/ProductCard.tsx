'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Perfume } from '@/data/perfumes'
import { Badge } from '@/components/atoms/Badge'
import { PriceTag } from '@/components/molecules/PriceTag'
import { StockBadge } from '@/components/molecules/StockBadge'

interface ProductCardProps {
    perfume: Perfume
}

export function ProductCard({ perfume }: ProductCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group cursor-pointer"
        >
            <Link href={`/product/${perfume.sku || perfume.SKU}`} className="block">
                {/* Image Container */}
                <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-gray-100 dark:bg-gray-800 rounded-sm">
                    {perfume.image_url ? (
                        <Image
                            src={perfume.image_url}
                            alt={perfume.name || perfume["Nom du Parfum"] || 'Parfum'}
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 dark:brightness-90"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                            No Image
                        </div>
                    )}

                    {/* Hover Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center pb-6"
                    >
                        <span className="text-white text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            Découvrir
                        </span>
                    </motion.div>

                    {/* Badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
                        {perfume.is_featured && (
                            <Badge className="bg-luxury-gold hover:bg-luxury-gold text-white shadow-lg">
                                Vedette
                            </Badge>
                        )}
                        {/* Only show stock badge if not 'en_stock' or if we want to be explicit */}
                        {perfume.stock_status !== 'en_stock' && (
                            <StockBadge status={perfume.stock_status || 'en_stock'} />
                        )}
                    </div>
                </div>

                {/* Product Info */}
                <div className="text-center px-2">
                    <h3 className="font-serif text-lg text-luxury-black dark:text-gray-100 mb-2 group-hover:text-luxury-gold dark:group-hover:text-luxury-gold transition-colors duration-300">
                        {perfume.name || perfume["Nom du Parfum"]}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2 italic">
                        {perfume.inspiration || perfume.Inspiration}
                    </p>
                    <div className="flex items-center justify-center gap-3">
                        <PriceTag price={perfume.price || 0} size="md" />
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider border-l border-gray-300 pl-3 ml-1">
                            {perfume.genre || perfume.Genre}
                        </span>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}
