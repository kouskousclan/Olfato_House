import { Search } from 'lucide-react'
import { Input } from '@/components/atoms/Input'

interface SearchInputProps {
    value?: string
    onChange: (value: string) => void
    placeholder?: string
    className?: string
}

export function SearchInput({ value, onChange, placeholder = "Rechercher...", className }: SearchInputProps) {
    return (
        <div className={`relative max-w-md w-full mx-auto group ${className}`}>
            <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-luxury-gold transition-colors"
                size={16}
            />
            <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="pl-10 bg-white/5 border-gray-800 text-luxury-black dark:text-white focus-visible:ring-luxury-gold"
            />
        </div>
    )
}
