'use client'

import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts'

interface OlfactoryRadarProps {
    profile?: Record<string, number>
}

// Default axes order for a balanced chart
const DEFAULT_AXES = ["Floral", "Boisé", "Frais", "Épicé", "Sucré", "Oriental"]

export function OlfactoryRadar({ profile }: OlfactoryRadarProps) {
    if (!profile || Object.keys(profile).length === 0) return null

    // Normalize data: ensure all axes exist, default to 0 if missing
    const data = DEFAULT_AXES.map((axis) => ({
        subject: axis,
        A: profile[axis] || 0,
        fullMark: 100,
    }))

    return (
        <div className="w-full h-[300px] relative">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                    <PolarGrid stroke="#e5e5e5" strokeOpacity={0.5} />
                    <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fill: '#666', fontSize: 10, fontFamily: 'var(--font-serif)' }}
                    />
                    <Radar
                        name="Profil"
                        dataKey="A"
                        stroke="#D4AF37"
                        strokeWidth={2}
                        fill="#D4AF37"
                        fillOpacity={0.15}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    )
}
