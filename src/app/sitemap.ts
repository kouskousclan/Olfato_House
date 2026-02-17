import { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    // Fetch all perfumes with their SKUs and update timestamps
    const { data: perfumes } = await supabase
        .from('perfumes')
        .select('SKU, updated_at')

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://olfato.com'

    return [
        // Homepage
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        // Collection section (same as homepage)
        {
            url: `${baseUrl}/#collection`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        // All product pages
        ...(perfumes || []).map((perfume) => ({
            url: `${baseUrl}/product/${perfume.SKU}`,
            lastModified: perfume.updated_at ? new Date(perfume.updated_at) : new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        })),
        // Admin routes (optional, can be excluded from public sitemap)
        // Uncomment if you want search engines to know about admin login
        // {
        //   url: `${baseUrl}/login`,
        //   lastModified: new Date(),
        //   changeFrequency: 'monthly',
        //   priority: 0.3,
        // },
    ]
}
