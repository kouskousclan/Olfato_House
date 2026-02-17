import { Badge } from '@/components/atoms/Badge'

export type StockStatus = 'en_stock' | 'rupture' | 'limite'

interface StockBadgeProps {
    status: StockStatus | string
    className?: string
}

export function StockBadge({ status, className = '' }: StockBadgeProps) {
    const config = {
        en_stock: { label: 'En Stock', variant: 'default' as const, color: 'bg-green-500/10 text-green-500 hover:bg-green-500/20' },
        rupture: { label: 'Rupture', variant: 'destructive' as const, color: 'bg-red-500/10 text-red-500 hover:bg-red-500/20' },
        limite: { label: 'Limité', variant: 'secondary' as const, color: 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20' }
    }

    const current = config[status as StockStatus] || config.en_stock

    return (
        <Badge
            variant="outline"
            className={`${current.color} border-0 uppercase tracking-wider text-[10px] font-bold px-2 py-0.5 ${className}`}
        >
            {current.label}
        </Badge>
    )
}
