import { Search } from 'lucide-react';

interface SearchBarProps {
    onSearch: (query: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
    return (
        <div className="relative max-w-md w-full mx-auto group">
            <input
                type="text"
                placeholder="Rechercher un parfum..."
                onChange={(e) => onSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-transparent border-b border-luxury-black/10 focus:border-luxury-gold outline-none text-luxury-black placeholder-luxury-black/30 transition-all duration-300 font-light tracking-wide text-lg"
            />
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-5 text-luxury-black/30 group-focus-within:text-luxury-gold transition-colors duration-300" strokeWidth={1.5} />
        </div>
    );
}
