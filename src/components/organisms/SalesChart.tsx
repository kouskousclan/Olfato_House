'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Mock data since we don't have a Sales table yet
const chartdata = [
    {
        date: 'Jan 23',
        "Vues": 167,
        "Ventes": 145,
    },
    {
        date: 'Feb 23',
        "Vues": 340,
        "Ventes": 240,
    },
    {
        date: 'Mar 23',
        "Vues": 240,
        "Ventes": 130,
    },
    {
        date: 'Apr 23',
        "Vues": 590,
        "Ventes": 320,
    },
    {
        date: 'May 23',
        "Vues": 720,
        "Ventes": 450,
    },
    {
        date: 'Jun 23',
        "Vues": 850,
        "Ventes": 520,
    },
];

export function SalesChart() {
    return (
        <Card className="mt-6 bg-white dark:bg-[#0a0a0a] border-gray-200 dark:border-[#1a1a1a]">
            <CardHeader>
                <CardTitle className="text-luxury-gold font-serif tracking-wide">Performance Commerciale</CardTitle>
                <CardDescription>Comparaison Vues vs Ventes (6 derniers mois)</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={chartdata}
                            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient id="colorVues" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#D4Af37" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#D4Af37" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorVentes" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#121212', borderColor: '#333' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" opacity={0.2} />
                            <Area type="monotone" dataKey="Vues" stroke="#D4Af37" fillOpacity={1} fill="url(#colorVues)" />
                            <Area type="monotone" dataKey="Ventes" stroke="#4F46E5" fillOpacity={1} fill="url(#colorVentes)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
