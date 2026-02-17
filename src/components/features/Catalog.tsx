"use client";

import { useState, useMemo, useDeferredValue } from "react";
import { SearchInput } from "@/components/molecules/SearchInput";
import { FilterTabs } from "@/components/organisms/FilterTabs";
import { ProductGrid } from "@/components/organisms/ProductGrid";
import { ProductCard } from "@/components/organisms/ProductCard";
import { Perfume, Category } from "@/data/perfumes";
import { Button } from "@/components/atoms/Button";

interface CatalogProps {
    initialPerfumes: Perfume[];
}

export function Catalog({ initialPerfumes }: CatalogProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
    const [visibleCount, setVisibleCount] = useState(12);

    // Defer search query to prevent blocking UI during typing
    const deferredSearchQuery = useDeferredValue(searchQuery);

    // Memoize expensive filtering operation
    const filteredPerfumes = useMemo(() => {
        return initialPerfumes.filter((perfume) => {
            const matchesCategory = activeCategory === "All" ||
                perfume.Genre === activeCategory ||
                perfume.genre === activeCategory;
            const matchesSearch =
                (perfume.name || perfume["Nom du Parfum"] || '').toLowerCase().includes(deferredSearchQuery.toLowerCase()) ||
                (perfume.inspiration || perfume.Inspiration || '').toLowerCase().includes(deferredSearchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [initialPerfumes, activeCategory, deferredSearchQuery]);

    // Reset visible count when filters change
    const handleCategoryChange = (category: Category | "All") => {
        setActiveCategory(category);
        setVisibleCount(12);
    };

    const handleSearchChange = (query: string) => {
        setSearchQuery(query);
        setVisibleCount(12);
    };

    const visiblePerfumes = filteredPerfumes.slice(0, visibleCount);

    return (
        <section id="collection" className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
            <div className="mb-20 text-center">
                <h2 className="font-serif text-4xl md:text-5xl text-luxury-black dark:text-luxury-white mb-8 animate-fade-in">Nos Créations</h2>
                <div className="w-16 h-[2px] bg-luxury-gold mx-auto mb-12"></div>
                <SearchInput
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Rechercher une fragrance..."
                />
            </div>

            <FilterTabs
                categories={["All", "Homme", "Femme", "Unisex", "Oriental"]}
                activeCategory={activeCategory}
                onSelect={handleCategoryChange}
            />

            <ProductGrid>
                {visiblePerfumes.length > 0 ? (
                    visiblePerfumes.map((perfume) => (
                        <ProductCard key={perfume.id} perfume={perfume} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-20">
                        <p className="text-luxury-black/50 dark:text-luxury-white/50 text-xl font-light italic">Aucun parfum ne correspond à votre recherche.</p>
                    </div>
                )}
            </ProductGrid>

            {/* Load More Button */}
            {visibleCount < filteredPerfumes.length && (
                <div className="mt-16 text-center">
                    <Button
                        variant="outline"
                        onClick={() => setVisibleCount(prev => prev + 12)}
                        className="bg-transparent border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-white px-8 py-3 text-xs uppercase tracking-widest transition-all duration-300"
                    >
                        Voir Plus
                    </Button>
                    <p className="text-xs text-gray-400 mt-4">
                        Affichage de {visiblePerfumes.length} sur {filteredPerfumes.length} produits
                    </p>
                </div>
            )}
        </section>
    );
}
