'use client'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Perfume } from "@/data/perfumes"

interface ProductSpecsProps {
    product: Perfume
}

export function ProductSpecs({ product }: ProductSpecsProps) {
    return (
        <div className="w-full">
            <Accordion type="single" collapsible className="w-full">

                {/* Item 1: Description / Story */}
                <AccordionItem value="story">
                    <AccordionTrigger className="font-serif text-lg text-luxury-black">Histoire & Inspiration</AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed font-light">
                        {product.description_fr || product.Inspiration || "Une création unique."}
                    </AccordionContent>
                </AccordionItem>

                {/* Item 2: Notes & Ingredients */}
                <AccordionItem value="notes">
                    <AccordionTrigger className="font-serif text-lg text-luxury-black">Notes Olfactives</AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-4 text-sm text-gray-600">
                            <div className="grid grid-cols-[100px_1fr] gap-2">
                                <span className="font-bold text-gray-900 border-r border-gray-200 pr-2">Tête</span>
                                <span className="italic">Agrumes, Bergamote, Néroli</span>
                            </div>
                            <div className="grid grid-cols-[100px_1fr] gap-2">
                                <span className="font-bold text-gray-900 border-r border-gray-200 pr-2">Cœur</span>
                                <span className="italic">Jasmin, Rose, Épices</span>
                            </div>
                            <div className="grid grid-cols-[100px_1fr] gap-2">
                                <span className="font-bold text-gray-900 border-r border-gray-200 pr-2">Fond</span>
                                <span className="italic">Ambre, Musc, Bois de Santal</span>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Item 3: Composition / Profile */}
                <AccordionItem value="details">
                    <AccordionTrigger className="font-serif text-lg text-luxury-black">Détails Techniques</AccordionTrigger>
                    <AccordionContent className="text-gray-600 space-y-2">
                        <p><strong className="text-gray-900">Genre:</strong> {product.Genre}</p>
                        <p><strong className="text-gray-900">Concentration:</strong> Eau de Parfum Intense</p>
                        <p><strong className="text-gray-900">Origine:</strong> Grasse, France</p>
                        <p><strong className="text-gray-900">SKU:</strong> {product.sku}</p>
                    </AccordionContent>
                </AccordionItem>

                {/* Item 4: Shipping */}
                <AccordionItem value="shipping">
                    <AccordionTrigger className="font-serif text-lg text-luxury-black">Livraison & Retours</AccordionTrigger>
                    <AccordionContent className="text-gray-600 space-y-2 text-sm">
                        <p>• Expédition sous 24h ouvrables.</p>
                        <p>• Livraison gratuite partout au Maroc.</p>
                        <p>• Retour accepté sous 30 jours (produit non ouvert).</p>
                    </AccordionContent>
                </AccordionItem>

            </Accordion>
        </div>
    )
}
