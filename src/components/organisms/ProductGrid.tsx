'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface ProductGridProps {
    children: ReactNode
}

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
}

export function ProductGrid({ children }: ProductGridProps) {
    return (
        <motion.div
            id="product-grid"
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
        >
            {children}
        </motion.div>
    )
}
