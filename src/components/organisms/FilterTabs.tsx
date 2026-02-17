import { motion } from 'framer-motion';
import { Category } from '@/data/perfumes';

interface FilterTabsProps {
    categories: (Category | "All")[];
    activeCategory: Category | "All";
    onSelect: (category: Category | "All") => void;
}

export function FilterTabs({ categories, activeCategory, onSelect }: FilterTabsProps) {
    return (
        <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelect(category)}
                    className={`relative px-6 py-2 text-sm uppercase tracking-widest transition-colors duration-300 font-medium ${activeCategory === category
                        ? 'text-luxury-gold'
                        : 'text-luxury-black/60 dark:text-luxury-white/60 hover:text-luxury-black dark:hover:text-luxury-white'
                        }`}
                >
                    {activeCategory === category && (
                        <motion.div
                            layoutId="activeTab"
                            className="absolute inset-0 bg-luxury-gold/5 border border-luxury-gold/20 rounded-sm"
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                    )}
                    <span className="relative z-10">{category}</span>
                </button>
            ))}
        </div>
    );
}
