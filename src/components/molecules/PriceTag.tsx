interface PriceTagProps {
    price: number | string
    currency?: string
    className?: string
    size?: 'sm' | 'md' | 'lg' | 'xl'
}

export function PriceTag({ price, currency = 'MAD', className = '', size = 'md' }: PriceTagProps) {
    const sizeClasses = {
        sm: 'text-sm',
        md: 'text-lg',
        lg: 'text-2xl',
        xl: 'text-3xl'
    }

    return (
        <span className={`font-mono text-luxury-black dark:text-white font-medium ${sizeClasses[size]} ${className}`}>
            {Number(price).toFixed(2)} <span className="text-luxury-gold text-xs align-top">{currency}</span>
        </span>
    )
}
