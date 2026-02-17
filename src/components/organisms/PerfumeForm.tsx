'use client'

import { useState, useEffect } from 'react'
import { X, Save } from 'lucide-react'
import { Perfume, Category } from '@/data/perfumes'
import ReactMarkdown from 'react-markdown'
import { ImageUpload } from '@/components/molecules/ImageUpload'
import { createPerfume, updatePerfume } from '@/app/actions/perfumes'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Badge } from '@/components/atoms/Badge'
// Note: I might not have Switch installed. I should check or use simple button toggle. 
// I'll stick to simple button toggle for now if Switch is not installed.
// Or install Switch. Switch is nice for "Featured".
// Let's use Button toggle like before or install switch.
// I'll stick to the previous button toggle style for now to avoid extra install unless I install it.

interface PerfumeFormProps {
    isOpen: boolean
    onClose: () => void
    perfume?: Perfume | null
    onSuccess: () => void
}

const CATEGORIES: Category[] = ["Homme", "Femme", "Unisex", "Oriental"]

export function PerfumeForm({ isOpen, onClose, perfume, onSuccess }: PerfumeFormProps) {
    const [loading, setLoading] = useState(false)
    const [showPreview, setShowPreview] = useState(false)

    const [formData, setFormData] = useState<Partial<Perfume>>({
        "Nom du Parfum": '',
        Inspiration: '',
        Genre: 'Unisex',
        price: 0,
        SKU: '',
        description_fr: '',
        description_en: '',
        description_ar: '',
        stock_status: 'en_stock',
        is_featured: false
    })

    useEffect(() => {
        if (perfume) {
            setFormData(perfume)
        } else {
            setFormData({
                "Nom du Parfum": '',
                Inspiration: '',
                Genre: 'Unisex',
                price: 0,
                SKU: '',
                description_fr: '',
                image_url: '',
                stock_status: 'en_stock',
                is_featured: false
            })
        }
    }, [perfume, isOpen])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            let result
            if (perfume?.id) {
                result = await updatePerfume(perfume.id, formData)
            } else {
                result = await createPerfume(formData)
            }

            if (!result.success) {
                throw new Error(result.error || 'Operation failed')
            }

            onSuccess()
            onClose()
        } catch (err) {
            console.error('Error saving perfume:', err)
            alert("Une erreur est survenue lors de l'enregistrement.")
        } finally {
            setLoading(false)
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

            <div className="absolute inset-y-0 right-0 max-w-2xl w-full bg-[#1a1a1a] shadow-2xl transform transition-transform duration-300 ease-in-out border-l border-gray-800 flex flex-col h-full animate-in slide-in-from-right">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-800 bg-[#121212]">
                    <h2 className="text-xl font-serif text-white">
                        {perfume ? 'Modifier le Parfum' : 'Ajouter un Parfum'}
                    </h2>
                    <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-400 hover:text-white">
                        <X size={24} />
                    </Button>
                </div>

                {/* Content - Scrollable */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <form id="perfume-form" onSubmit={handleSubmit} className="space-y-6">

                        {/* Basic Info */}
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label className="text-xs uppercase tracking-wider text-gray-400">Nom du Parfum</Label>
                                <Input
                                    value={formData["Nom du Parfum"] || ''}
                                    onChange={(e) => setFormData({ ...formData, "Nom du Parfum": e.target.value })}
                                    className="bg-[#0a0a0a] border-gray-800 text-white focus-visible:ring-luxury-gold"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs uppercase tracking-wider text-gray-400">SKU (Référence)</Label>
                                <Input
                                    value={formData.SKU || ''}
                                    onChange={(e) => setFormData({ ...formData, SKU: e.target.value })}
                                    className="bg-[#0a0a0a] border-gray-800 text-white font-mono focus-visible:ring-luxury-gold"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs uppercase tracking-wider text-gray-400">Inspiration (Sous-titre)</Label>
                            <Input
                                value={formData.Inspiration || ''}
                                onChange={(e) => setFormData({ ...formData, Inspiration: e.target.value })}
                                className="bg-[#0a0a0a] border-gray-800 text-white focus-visible:ring-luxury-gold"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label className="text-xs uppercase tracking-wider text-gray-400">Genre</Label>
                                <Select
                                    value={formData.Genre || 'Unisex'}
                                    onValueChange={(val) => setFormData({ ...formData, Genre: val as Category })}
                                >
                                    <SelectTrigger className="bg-[#0a0a0a] border-gray-800 text-white">
                                        <SelectValue placeholder="Genre" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#1a1a1a] border-gray-800 text-white">
                                        {CATEGORIES.map(cat => (
                                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs uppercase tracking-wider text-gray-400">Prix (MAD)</Label>
                                <Input
                                    type="number"
                                    value={formData.price || 0}
                                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                    className="bg-[#0a0a0a] border-gray-800 text-white focus-visible:ring-luxury-gold"
                                    min="0"
                                    step="0.01"
                                    required
                                />
                            </div>
                        </div>

                        {/* Image URL & Upload */}
                        <div className="space-y-4">
                            <Label className="text-xs uppercase tracking-wider text-gray-400">Image du Produit</Label>

                            <ImageUpload
                                sku={formData.SKU || ''}
                                currentImage={formData.image_url}
                                onImageUploaded={(url) => setFormData({ ...formData, image_url: url })}
                            />

                            <div className="flex gap-2 items-center">
                                <span className="text-xs text-gray-500 whitespace-nowrap">Ou via URL :</span>
                                <Input
                                    type="url"
                                    value={formData.image_url || ''}
                                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                    className="bg-[#0a0a0a] border-gray-800 text-white text-xs focus-visible:ring-luxury-gold"
                                    placeholder="https://..."
                                />
                            </div>
                        </div>

                        {/* Stock & Featured */}
                        <div className="grid grid-cols-2 gap-6 bg-[#121212] p-4 rounded-sm border border-gray-800">
                            <div className="space-y-2">
                                <Label className="text-xs uppercase tracking-wider text-gray-400">État du Stock</Label>
                                <Select
                                    value={formData.stock_status || 'en_stock'}
                                    onValueChange={(val) => setFormData({ ...formData, stock_status: val as any })}
                                >
                                    <SelectTrigger className={`bg-[#0a0a0a] border-gray-800 ${formData.stock_status === 'rupture' ? 'text-red-400 border-red-900/50' :
                                        formData.stock_status === 'limite' ? 'text-yellow-400 border-yellow-900/50' : 'text-green-400 border-green-900/50'
                                        }`}>
                                        <SelectValue placeholder="Stock" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#1a1a1a] border-gray-800 text-white">
                                        <SelectItem value="en_stock">En Stock</SelectItem>
                                        <SelectItem value="limite">Stock Limité</SelectItem>
                                        <SelectItem value="rupture">Rupture de Stock</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex items-center justify-between space-x-4">
                                <div className="space-y-1">
                                    <Label className="text-xs uppercase tracking-wider text-gray-400">Mis en Avant</Label>
                                    <p className="text-[10px] text-gray-500">Afficher sur l'accueil</p>
                                </div>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={() => setFormData({ ...formData, is_featured: !formData.is_featured })}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors p-0 hover:bg-transparent ${formData.is_featured ? 'bg-luxury-gold' : 'bg-gray-700'}`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.is_featured ? 'translate-x-[1.4rem]' : 'translate-x-1'}`}
                                    />
                                </Button>
                            </div>
                        </div>

                        {/* Description Fields */}
                        <div className="space-y-8">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <Label className="text-xs uppercase tracking-wider text-gray-400">Description (Français) - Markdown</Label>
                                    <div className="flex space-x-2 text-[10px] uppercase font-semibold text-gray-500 bg-[#0a0a0a] p-1 rounded-sm border border-gray-800">
                                        <button
                                            type="button"
                                            onClick={() => setShowPreview(false)}
                                            className={`px-3 py-1 rounded-sm transition-colors ${!showPreview ? 'bg-gray-800 text-white' : 'hover:text-gray-300'}`}
                                        >
                                            Éditeur
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setShowPreview(true)}
                                            className={`px-3 py-1 rounded-sm transition-colors ${showPreview ? 'bg-luxury-gold text-black' : 'hover:text-gray-300'}`}
                                        >
                                            Aperçu
                                        </button>
                                    </div>
                                </div>

                                {showPreview ? (
                                    <div className="w-full bg-[#0a0a0a] border border-gray-800 text-gray-300 px-6 py-4 min-h-[150px] prose prose-invert prose-sm max-w-none prose-p:text-sm prose-headings:font-serif prose-a:text-luxury-gold rounded-md">
                                        <ReactMarkdown>
                                            {formData.description_fr || '*Aucune description.*'}
                                        </ReactMarkdown>
                                    </div>
                                ) : (
                                    <Textarea
                                        value={formData.description_fr || ''}
                                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, description_fr: e.target.value })}
                                        className="bg-[#0a0a0a] border-gray-800 text-white min-h-[150px] font-mono focus-visible:ring-luxury-gold"
                                        placeholder="# Titre\n\nVotre description en **gras** ou *italique*..."
                                    />
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label className="text-xs uppercase tracking-wider text-gray-400">Description (English)</Label>
                                <Textarea
                                    value={formData.description_en || ''}
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, description_en: e.target.value })}
                                    className="bg-[#0a0a0a] border-gray-800 text-white min-h-[100px] focus-visible:ring-luxury-gold"
                                    placeholder="Describe the perfume's story..."
                                />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-xs uppercase tracking-wider text-gray-400">Description (Arabe)</Label>
                                <Textarea
                                    value={formData.description_ar || ''}
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, description_ar: e.target.value })}
                                    dir="rtl"
                                    className="bg-[#0a0a0a] border-gray-800 text-white min-h-[100px] focus-visible:ring-luxury-gold"
                                    placeholder="وصف العطر..."
                                />
                            </div>
                        </div>

                        {/* Olfactory Profile */}
                        <div className="space-y-4 bg-[#121212] p-6 rounded-sm border border-gray-800">
                            <div className="flex justify-between items-center">
                                <h3 className="text-sm uppercase tracking-wider font-semibold text-luxury-gold">Profil Olfactif</h3>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        const currentProfile = formData.olfactory_profile || {}
                                        setFormData({
                                            ...formData,
                                            olfactory_profile: { ...currentProfile, "Nouvelle Note": 50 }
                                        })
                                    }}
                                    className="text-xs border-gray-700 hover:border-white h-7"
                                >
                                    + Ajouter une note
                                </Button>
                            </div>

                            <div className="space-y-6">
                                {Object.entries(formData.olfactory_profile || {}).map(([note, value], index) => (
                                    <div key={index} className="flex items-center gap-4">
                                        <Input
                                            value={note}
                                            onChange={(e) => {
                                                const newProfile = { ...formData.olfactory_profile }
                                                const val = newProfile[note]
                                                delete newProfile[note]
                                                newProfile[e.target.value] = val
                                                setFormData({ ...formData, olfactory_profile: newProfile })
                                            }}
                                            className="w-1/3 bg-transparent border-b border-gray-700 rounded-none border-t-0 border-x-0 focus-visible:ring-0 focus-visible:border-luxury-gold px-0 h-8"
                                            placeholder="Nom (ex: Boisé)"
                                        />
                                        <input
                                            type="range"
                                            min="0"
                                            max="100"
                                            value={value}
                                            onChange={(e) => {
                                                setFormData({
                                                    ...formData,
                                                    olfactory_profile: {
                                                        ...formData.olfactory_profile,
                                                        [note]: parseInt(e.target.value)
                                                    }
                                                })
                                            }}
                                            className="flex-1 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-luxury-gold"
                                        />
                                        <span className="w-12 text-right text-xs text-gray-400 font-mono">{value}%</span>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => {
                                                const newProfile = { ...formData.olfactory_profile }
                                                delete newProfile[note]
                                                setFormData({ ...formData, olfactory_profile: newProfile })
                                            }}
                                            className="text-gray-600 hover:text-red-500 h-8 w-8"
                                        >
                                            <X size={14} />
                                        </Button>
                                    </div>
                                ))}
                                {Object.keys(formData.olfactory_profile || {}).length === 0 && (
                                    <p className="text-xs text-gray-600 italic text-center py-4">Aucune note olfactive définie.</p>
                                )}
                            </div>
                        </div>

                    </form>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-gray-800 bg-[#121212] flex justify-end space-x-4">
                    <Button variant="ghost" onClick={onClose} className="text-gray-400 hover:text-white">
                        Annuler
                    </Button>
                    <Button
                        type="submit"
                        form="perfume-form"
                        disabled={loading}
                        className="bg-luxury-gold hover:bg-white text-black font-semibold tracking-widest uppercase transition-all"
                    >
                        {loading ? (
                            <span>Enregistrement...</span>
                        ) : (
                            <>
                                <Save size={16} className="mr-2" />
                                <span>Enregistrer</span>
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </div>
    )
}
