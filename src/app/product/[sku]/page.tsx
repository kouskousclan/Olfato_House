import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { createClient, createStaticClient } from '@/lib/supabase/server'
import { Perfume } from '@/data/perfumes'
import { Navbar } from "@/components/organisms/Navbar"
import { Footer } from "@/components/organisms/Footer"
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductInfo } from '@/components/product/ProductInfo'
import { ProductSpecs } from '@/components/product/ProductSpecs'
import { ReviewsSection } from '@/components/product/ReviewsSection'
import { CrossSell } from '@/components/product/CrossSell'

interface PageProps {
    params: Promise<{ sku: string }>
}

// ISR: Revalidate product pages every 2 hours
export const revalidate = 7200;

export async function generateStaticParams() {
    const supabase = await createStaticClient()
    const { data: perfumes } = await supabase.from('perfumes').select('sku')

    return (perfumes || []).map((perfume) => ({
        sku: perfume.sku, // Ensure case matches DB response
    }))
}

async function getProduct(sku: string) {
    const supabase = await createClient()

    // Decode URI component just in case
    const decodedSku = decodeURIComponent(sku)

    // 1. Try exact match (most reliable)
    let { data: perfume, error } = await supabase
        .from('perfumes')
        .select('*')
        .eq('sku', decodedSku)
        .single()

    if (error || !perfume) {
        console.error(`Product not found with SKU: ${decodedSku} `, error)
        return null
    }

    return perfume as Perfume
}

export async function generateMetadata({ params }: PageProps) {
    const { sku } = await params
    const product = await getProduct(sku)

    if (!product) {
        return {
            title: 'Parfum Non Trouvé | OlfatO House',
        }
    }

    return {
        title: `${product["Nom du Parfum"] || product.name} | OlfatO House`,
        description: product.Inspiration || product.inspiration,
        openGraph: {
            title: `${product["Nom du Parfum"] || product.name} - ${product.Inspiration || product.inspiration} `,
            description: product.description_fr,
            images: product.image_url ? [{ url: product.image_url, width: 800, height: 1200 }] : [],
            type: 'website',
        },
    }
}

export default async function ProductPage({ params }: PageProps) {
    const { sku } = await params
    const product = await getProduct(sku)

    if (!product) {
        notFound()
    }

    // Prepare images array (Mocking multiple images from single one for now)
    const images = product.image_url
        ? [product.image_url, product.image_url, product.image_url, product.image_url] // Mock gallery
        : []

    // JSON-LD Structured Data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product["Nom du Parfum"] || product.name,
        description: product.description_fr || product.Inspiration,
        image: product.image_url,
        brand: {
            '@type': 'Brand',
            name: 'OlfatO House',
        },
        offers: {
            '@type': 'Offer',
            price: product.price,
            priceCurrency: 'MAD',
            availability: product.stock_status === 'en_stock'
                ? 'https://schema.org/InStock'
                : product.stock_status === 'limite'
                    ? 'https://schema.org/LimitedAvailability'
                    : 'https://schema.org/OutOfStock',
        },
        sku: product.sku,
        category: product.genre || product.Genre,
    }

    return (
        <main className="min-h-screen bg-luxury-white text-luxury-black relative selection:bg-luxury-gold selection:text-white">
            <Navbar />

            {/* JSON-LD Script */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Back Button - Absolute Top Left (Floating) */}
            <div className="fixed top-24 left-6 z-40 mix-blend-difference text-white lg:text-black lg:mix-blend-normal">
                <Link
                    href="/#collection"
                    className="flex items-center gap-2 text-xs uppercase tracking-widest hover:text-luxury-gold transition-colors group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="hidden lg:inline">Retour</span>
                </Link>
            </div>

            <div className="flex flex-col lg:flex-row min-h-screen">

                {/* Left Column: Gallery (Desktop Sticky) */}
                <div className="w-full lg:w-3/5 lg:h-screen lg:sticky lg:top-0 bg-[#f8f8f8]">
                    <ProductGallery
                        images={images}
                        productName={product.name || product["Nom du Parfum"] || 'Parfum'}
                    // videoUrl="https://www.youtube.com/embed/..." // Add real video if available
                    />
                </div>

                {/* Right Column: Content & Buy Box */}
                <div className="w-full lg:w-2/5 min-h-screen bg-luxury-white relative z-10">
                    <div className="px-6 py-8 lg:py-12 lg:px-12 max-w-xl mx-auto">

                        <ProductInfo product={product} />

                        <div className="mt-8 border-t border-gray-100 pt-8">
                            <ProductSpecs product={product} />
                        </div>

                    </div>
                </div>

            </div>

            {/* Conversion Stack Below Fold */}
            <ReviewsSection />
            <CrossSell />

            <Footer />

        </main>
    )
}
