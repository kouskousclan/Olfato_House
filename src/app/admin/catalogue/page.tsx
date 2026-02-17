'use client'

import { useState, useEffect } from 'react'
import { Plus, Download } from 'lucide-react'
import { DataTable } from '@/components/organisms/DataTable'
import { PerfumeForm } from '@/components/organisms/PerfumeForm'
import { createClient } from '@/lib/supabase/client'
import { Perfume } from '@/data/perfumes'
import { exportPerfumesToCSV } from '@/lib/exportUtils'

export default function CataloguePage() {
    const [perfumes, setPerfumes] = useState<Perfume[]>([])
    const [loading, setLoading] = useState(true)
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [editingPerfume, setEditingPerfume] = useState<Perfume | null>(null)

    const supabase = createClient()

    const fetchPerfumes = async () => {
        setLoading(true)
        const { data, error } = await supabase
            .from('perfumes')
            .select('*')
            .order('created_at', { ascending: false }) // Assuming created_at exists, usually standard

        if (error) {
            console.error('Error fetching perfumes:', error)
        } else {
            setPerfumes(data as Perfume[])
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchPerfumes()
    }, [])

    const handleEdit = (perfume: Perfume) => {
        setEditingPerfume(perfume)
        setIsFormOpen(true)
    }

    const handleDelete = async (id: string) => {
        const { error } = await supabase
            .from('perfumes')
            .delete()
            .eq('id', id)

        if (error) {
            console.error('Error deleting perfume:', error)
            alert('Erreur lors de la suppression.')
        } else {
            fetchPerfumes()
        }
    }

    const handleFormSuccess = () => {
        fetchPerfumes()
        setIsFormOpen(false)
        setEditingPerfume(null)
    }

    const handleFormClose = () => {
        setIsFormOpen(false)
        setEditingPerfume(null)
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-serif text-white mb-2">Catalogue</h1>
                    <p className="text-gray-400 text-sm">Gérez votre collection de parfums.</p>
                </div>
                <button
                    onClick={() => {
                        setEditingPerfume(null)
                        setIsFormOpen(true)
                    }}
                    className="flex items-center space-x-2 bg-luxury-gold hover:bg-white text-black px-6 py-3 text-sm uppercase tracking-widest font-semibold transition-all shadow-lg hover:shadow-xl"
                >
                    <Plus size={18} />
                    <span>Ajouter</span>
                </button>
            </div>

            {/* Action Bar */}
            <div className="flex justify-end mb-6">
                <button
                    onClick={() => exportPerfumesToCSV(perfumes)}
                    className="text-gray-400 hover:text-luxury-gold text-xs uppercase tracking-wider flex items-center gap-2 border border-gray-700 px-4 py-2 rounded-sm hover:border-luxury-gold transition-colors"
                    disabled={perfumes.length === 0}
                >
                    <Download size={14} />
                    Exporter CSV
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-luxury-gold"></div>
                </div>
            ) : (
                <DataTable
                    perfumes={perfumes}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}

            {/* Slide-over Form */}
            {isFormOpen && (
                <div className="relative z-50">
                    <PerfumeForm
                        isOpen={isFormOpen}
                        onClose={handleFormClose}
                        perfume={editingPerfume}
                        onSuccess={handleFormSuccess}
                    />
                </div>
            )}
        </div>
    )
}
