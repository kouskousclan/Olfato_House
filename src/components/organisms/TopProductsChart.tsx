'use client'

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface TopProduct {
    name: string;
    views: number;
}

export function TopProductsChart({ data }: { data: TopProduct[] }) {
    if (data.length === 0) {
        return (
            <div className="h-64 flex items-center justify-center text-gray-500 italic">
                Pas assez de données de vues.
            </div>
        )
    }

    return (
        <div className="h-80 w-full bg-[#1a1a1a] p-4 rounded-sm border border-gray-800">
            <h3 className="text-sm uppercase tracking-wider text-gray-400 font-medium mb-4">Produits Populaires</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    layout="vertical"
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                    <XAxis type="number" hide />
                    <YAxis
                        dataKey="name"
                        type="category"
                        width={100}
                        tick={{ fill: '#9CA3AF', fontSize: 10 }}
                        interval={0}
                    />
                    <Tooltip
                        cursor={{ fill: 'transparent' }}
                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '4px' }}
                        itemStyle={{ color: '#D4AF37' }}
                    />
                    <Bar dataKey="views" radius={[0, 4, 4, 0]} barSize={20}>
                        {
                            data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? '#D4AF37' : '#D4AF3780'} />
                            ))
                        }
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
