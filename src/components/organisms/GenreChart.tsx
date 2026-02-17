'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Category } from '@/data/perfumes';

interface GenreDistribution {
    name: Category;
    value: number;
}

const COLORS = ['#D4AF37', '#E5E7EB', '#4B5563', '#9CA3AF']; // Gold, White, Gray, LightGray

export function GenreChart({ data }: { data: GenreDistribution[] }) {
    if (data.length === 0) {
        return (
            <div className="h-64 flex items-center justify-center text-gray-500 italic">
                Pas assez de données pour afficher le graphique.
            </div>
        )
    }

    return (
        <div className="h-80 w-full bg-[#1a1a1a] p-4 rounded-sm border border-gray-800">
            <h3 className="text-sm uppercase tracking-wider text-gray-400 font-medium mb-4">Distribution par Genre</h3>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '4px' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        formatter={(value) => <span style={{ color: '#9CA3AF', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
