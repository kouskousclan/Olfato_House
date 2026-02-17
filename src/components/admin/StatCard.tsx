import { LucideIcon, Activity } from 'lucide-react'

interface StatCardProps {
    title: string
    value: string | number
    subtext?: string
    icon: LucideIcon
    color?: string // Tailwind color class for icon bg, default to gold
}

export function StatCard({ title, value, subtext, icon: Icon, color = 'bg-luxury-gold' }: StatCardProps) {
    return (
        <div className="bg-[#1a1a1a] p-6 rounded-sm shadow-sm border-l-4 border-luxury-gold hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 font-medium mb-1">{title}</p>
                    <h3 className="text-3xl font-serif text-white font-bold">{value}</h3>
                </div>
                <div className={`p-2 ${color}/10 rounded-full`}>
                    <Icon className="text-luxury-gold" size={24} />
                </div>
            </div>
            {subtext && (
                <p className="text-xs text-gray-500 font-medium relative z-10">
                    {subtext}
                </p>
            )}

            {/* Background decoration */}
            <Icon className="absolute -bottom-4 -right-4 text-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform rotate-12" size={80} />
        </div>
    )
}
