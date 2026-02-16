import { cn } from "@/lib/utils";
import { Category } from "@/data/perfumes";

interface FilterTabsProps {
    categories: (Category | "All")[];
    activeCategory: Category | "All";
    onSelect: (category: Category | "All") => void;
}

export function FilterTabs({ categories, activeCategory, onSelect }: FilterTabsProps) {
    return (
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-16 border-b border-luxury-gold/20 pb-4">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelect(category)}
                    className={cn(
                        "text-sm uppercase tracking-widest pb-4 -mb-4 transition-all duration-300 border-b-2",
                        activeCategory === category
                            ? "border-luxury-gold text-luxury-black font-semibold"
                            : "border-transparent text-luxury-black/50 hover:text-luxury-black"
                    )}
                >
                    {category}
                </button>
            ))}
        </div>
    );
}
