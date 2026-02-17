'use client'

import { useState } from 'react'
import { Edit2, Trash2, Filter } from 'lucide-react'
import { Perfume, Category } from '@/data/perfumes'
import { SearchInput } from '@/components/molecules/SearchInput'
import { PriceTag } from '@/components/molecules/PriceTag'
import { StockBadge } from '@/components/molecules/StockBadge'
import { Badge } from '@/components/atoms/Badge'
import { Button } from '@/components/atoms/Button'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

interface DataTableProps {
    perfumes: Perfume[]
    onEdit: (perfume: Perfume) => void
    onDelete: (id: string) => void
}

export function DataTable({ perfumes, onEdit, onDelete }: DataTableProps) {
    const [searchQuery, setSearchQuery] = useState('')
    const [filterGenre, setFilterGenre] = useState<Category | 'All'>('All')

    const filteredData = perfumes.filter((item) => {
        const matchesSearch =
            (item.name || item["Nom du Parfum"] || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
            (item.sku || item.SKU || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
            (item.inspiration || item.Inspiration || '').toLowerCase().includes(searchQuery.toLowerCase())

        const matchesGenre = filterGenre === 'All' ||
            item.Genre === filterGenre ||
            item.genre === filterGenre

        return matchesSearch && matchesGenre
    })

    return (
        <div className="space-y-6">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-[#1a1a1a] p-4 rounded-sm border border-gray-800">
                <SearchInput
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder="Rechercher par Nom, SKU, Inspiration..."
                    className="w-full sm:w-96"
                />

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                    <Filter className="text-gray-500" size={18} />
                    <Select value={filterGenre} onValueChange={(value) => setFilterGenre(value as Category | 'All')}>
                        <SelectTrigger className="w-[180px] bg-[#0a0a0a] border-gray-800 text-white">
                            <SelectValue placeholder="Genre" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1a1a1a] border-gray-800 text-white">
                            <SelectItem value="All">Tous les Genres</SelectItem>
                            <SelectItem value="Homme">Homme</SelectItem>
                            <SelectItem value="Femme">Femme</SelectItem>
                            <SelectItem value="Unisex">Unisex</SelectItem>
                            <SelectItem value="Oriental">Oriental</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Table */}
            <div className="bg-[#1a1a1a] border border-gray-800 rounded-sm overflow-hidden text-sm">
                <Table>
                    <TableHeader className="bg-[#121212]">
                        <TableRow className="hover:bg-[#121212] border-gray-800">
                            <TableHead className="text-gray-500 uppercase tracking-wider">Image</TableHead>
                            <TableHead className="text-gray-500 uppercase tracking-wider">SKU / Nom</TableHead>
                            <TableHead className="text-gray-500 uppercase tracking-wider">Inspiration</TableHead>
                            <TableHead className="text-gray-500 uppercase tracking-wider">Genre</TableHead>
                            <TableHead className="text-gray-500 uppercase tracking-wider">Prix</TableHead>
                            <TableHead className="text-gray-500 uppercase tracking-wider">Stock</TableHead>
                            <TableHead className="text-right text-gray-500 uppercase tracking-wider">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredData.length > 0 ? (
                            filteredData.map((item) => (
                                <TableRow key={item.id} className="group hover:bg-[#0a0a0a] border-gray-800 transition-colors">
                                    <TableCell>
                                        <div className="w-12 h-16 bg-gray-800 rounded-sm overflow-hidden relative">
                                            {item.image_url ? (
                                                <img src={item.image_url} alt={item["Nom du Parfum"]} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs text-center p-1">No Img</div>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <p className="text-gray-500 text-xs font-mono mb-1">{item.SKU}</p>
                                        <p className="text-white font-medium group-hover:text-luxury-gold transition-colors">{item["Nom du Parfum"]}</p>
                                    </TableCell>
                                    <TableCell className="text-gray-400 max-w-xs truncate">
                                        {item.Inspiration}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col gap-1">
                                            <Badge variant="outline" className={`w-fit text-[10px] uppercase tracking-wide border ${item.Genre === 'Oriental' ? 'bg-amber-900/20 text-amber-500 border-amber-900/30' :
                                                item.Genre === 'Femme' ? 'bg-pink-900/20 text-pink-500 border-pink-900/30' :
                                                    item.Genre === 'Homme' ? 'bg-blue-900/20 text-blue-500 border-blue-900/30' :
                                                        'bg-gray-800 text-gray-300 border-gray-700'
                                                }`}>
                                                {item.Genre}
                                            </Badge>
                                            {item.is_featured && (
                                                <Badge variant="outline" className="w-fit text-[9px] uppercase tracking-wide border bg-luxury-gold/10 text-luxury-gold border-luxury-gold/30">
                                                    Vedette
                                                </Badge>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <PriceTag price={item.price || 0} size="sm" className="text-white" />
                                    </TableCell>
                                    <TableCell>
                                        <StockBadge status={item.stock_status || 'en_stock'} />
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => onEdit(item)}
                                                className="text-gray-400 hover:text-luxury-gold hover:bg-[#121212]"
                                                title="Modifier"
                                            >
                                                <Edit2 size={16} />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => {
                                                    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce parfum ?')) {
                                                        onDelete(item.id)
                                                    }
                                                }}
                                                className="text-gray-400 hover:text-red-500 hover:bg-[#121212]"
                                                title="Supprimer"
                                            >
                                                <Trash2 size={16} />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={7} className="h-24 text-center text-gray-500 italic">
                                    Aucun parfum trouvé matching vos critères.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="text-xs text-gray-500 text-right">
                Total: {filteredData.length} parfums
            </div>
        </div>
    )
}
