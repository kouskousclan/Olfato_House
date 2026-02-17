'use client'

import { useState } from 'react'
import { Upload, X, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import Image from 'next/image'
import { Button } from '@/components/atoms/Button'

interface ImageUploadProps {
    sku: string
    currentImage?: string
    onImageUploaded: (url: string) => void
}

export function ImageUpload({ sku, currentImage, onImageUploaded }: ImageUploadProps) {
    const [uploading, setUploading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const supabase = createClient()

    const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setUploading(true)
            setError(null)

            if (!event.target.files || event.target.files.length === 0) {
                return
            }

            const file = event.target.files[0]
            const fileExt = file.name.split('.').pop()
            const fileName = `${sku}-${Math.random().toString(36).substring(7)}.${fileExt}`
            const filePath = `${fileName}`

            // Upload the file
            const { error: uploadError } = await supabase.storage
                .from('perfumes')
                .upload(filePath, file)

            if (uploadError) {
                throw uploadError
            }

            // Get Public URL
            const { data } = supabase.storage
                .from('perfumes')
                .getPublicUrl(filePath)

            onImageUploaded(data.publicUrl)
        } catch (error: any) {
            console.error('Error uploading image:', error)
            setError('Erreur lors du téléchargement de l\'image.')
        } finally {
            setUploading(false)
        }
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-center w-full">
                {currentImage ? (
                    <div className="relative w-full h-64 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 group">
                        <Image
                            src={currentImage}
                            alt="Previsualisation"
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                onClick={() => onImageUploaded('')}
                                className="flex items-center gap-2"
                            >
                                <X size={16} />
                                Supprimer
                            </Button>
                        </div>
                    </div>
                ) : (
                    <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 dark:border-gray-700 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            {uploading ? (
                                <Loader2 className="w-10 h-10 text-luxury-gold animate-spin mb-3" />
                            ) : (
                                <Upload className="w-10 h-10 text-gray-400 mb-3" />
                            )}
                            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                                <span className="font-semibold">Cliquez pour upload</span> ou glissez-déposez
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG (MAX. 2MB)</p>
                        </div>
                        <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleUpload}
                            disabled={uploading || !sku}
                        />
                    </label>
                )}
            </div>
            {error && (
                <p className="text-sm text-red-500 text-center">{error}</p>
            )}
            {!sku && !currentImage && (
                <p className="text-xs text-amber-500 text-center">
                    Veuillez entrer un SKU pour activer l'upload.
                </p>
            )}
        </div>
    )
}
