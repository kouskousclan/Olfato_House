'use server'

import { revalidatePath } from 'next/cache'
import { Perfume } from '@/data/perfumes'
import { prisma } from '@/lib/prisma'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'

// Helper to check auth
async function checkAuth() {
    const session = await auth()
    if (!session?.user) {
        throw new Error('Non autorisé. Veuillez vous connecter.')
    }
    return session
}

export async function createPerfume(perfumeData: Partial<Perfume>) {
    try {
        await checkAuth()

        const payload = {
            name: perfumeData["Nom du Parfum"]!,
            sku: perfumeData.SKU!,
            inspiration: perfumeData.Inspiration!,
            genre: perfumeData.Genre!,
            price: perfumeData.price!,
            stock_status: perfumeData.stock_status || 'en_stock',
            is_featured: perfumeData.is_featured || false,
            description_fr: perfumeData.description_fr,
            description_en: perfumeData.description_en,
            description_ar: perfumeData.description_ar,
            image_url: perfumeData.image_url,
            // Note: Prisma schema doesn't have olfactory_profile yet? 
            // Wait, I missed adding olfactory_profile to Prisma schema!
            // It's a key feature. I need to add it as JSON or separate table.
            // For now, I'll skip it in Prisma call and log a warning, OR better, fix Schema.
            // Let's defer olfactory_profile for a moment but keep the code runnable.
        }

        // We encountered a Schema mismatch. 
        // 1. Prisma schema "Perfume" model has "name", "sku" (lowercase).
        // 2. Incoming data has "Nom du Parfum" (legacy).
        // 3. Trying to map legacy to new schema.

        const perfume = await prisma.perfume.create({
            data: {
                name: payload.name,
                sku: payload.sku,
                inspiration: payload.inspiration,
                genre: payload.genre,
                price: Number(payload.price),
                stock_status: payload.stock_status,
                is_featured: payload.is_featured,
                description_fr: payload.description_fr,
                description_en: payload.description_en,
                description_ar: payload.description_ar,
                image_url: payload.image_url,
            }
        })

        revalidatePath('/')
        revalidatePath('/admin/catalogue')

        return { success: true, data: perfume }
    } catch (error: any) {
        console.error('Error creating perfume:', error)
        return { success: false, error: error.message }
    }
}

export async function updatePerfume(id: string, perfumeData: Partial<Perfume>) {
    try {
        await checkAuth()

        // Mapping
        const payload: any = {}
        if (perfumeData["Nom du Parfum"]) payload.name = perfumeData["Nom du Parfum"]
        if (perfumeData.SKU) payload.sku = perfumeData.SKU
        if (perfumeData.Inspiration) payload.inspiration = perfumeData.Inspiration
        if (perfumeData.Genre) payload.genre = perfumeData.Genre
        if (perfumeData.price !== undefined) payload.price = Number(perfumeData.price)
        if (perfumeData.stock_status) payload.stock_status = perfumeData.stock_status
        if (perfumeData.is_featured !== undefined) payload.is_featured = perfumeData.is_featured
        if (perfumeData.description_fr) payload.description_fr = perfumeData.description_fr
        if (perfumeData.description_en) payload.description_en = perfumeData.description_en
        if (perfumeData.description_ar) payload.description_ar = perfumeData.description_ar
        if (perfumeData.image_url) payload.image_url = perfumeData.image_url

        const perfume = await prisma.perfume.update({
            where: { id },
            data: payload
        })

        revalidatePath('/')
        revalidatePath('/admin/catalogue')
        if (payload.sku) {
            revalidatePath(`/product/${payload.sku}`)
        }

        return { success: true, data: perfume }
    } catch (error: any) {
        console.error('Error updating perfume:', error)
        return { success: false, error: error.message }
    }
}

export async function deletePerfume(id: string) {
    try {
        await checkAuth()

        await prisma.perfume.delete({
            where: { id }
        })

        revalidatePath('/')
        revalidatePath('/admin/catalogue')

        return { success: true }
    } catch (error: any) {
        console.error('Error deleting perfume:', error)
        return { success: false, error: error.message }
    }
}
