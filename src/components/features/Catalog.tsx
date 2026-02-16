"use client";

import { useState } from "react";
import { SearchBar } from "@/components/ui/SearchBar";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductCard } from "@/components/product/ProductCard";
import { Perfume, Category } from "@/data/perfumes";

interface CatalogProps {
    initialPerfumes: Perfume[];
}

export function Catalog({ initialPerfumes }: CatalogProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState<Category | "All">("All");

    const filteredPerfumes = initialPerfumes.filter((perfume) => {
        const matchesCategory = activeCategory === "All" || perfume.Genre === activeCategory;
        const matchesSearch = perfume["Nom du Parfum"].toLowerCase().includes(searchQuery.toLowerCase()) ||
            perfume.Inspiration.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <section className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full id='collection'">
            <div className="mb-20 text-center">
                <h2 className="font-serif text-4xl md:text-5xl text-luxury-black mb-8 animate-fade-in">Nos Créations</h2>
                <div className="w-16 h-[2px] bg-luxury-gold mx-auto mb-12"></div>
                <SearchBar onSearch={setSearchQuery} />
            </div>

            <FilterTabs
                categories={["All", "Homme", "Femme", "Unisex", "Oriental"]}
                activeCategory={activeCategory}
                onSelect={setActiveCategory}
            />

            <ProductGrid>
                {filteredPerfumes.length > 0 ? (
                    filteredPerfumes.map((perfume) => (
                        <ProductCard key={perfume.id} perfume={perfume} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-20">
                        <p className="text-luxury-black/50 text-xl font-light italic">Aucun parfum ne correspond à votre recherche.</p>
                    </div>
                )}
            </ProductGrid>
        </section>
    );
}
