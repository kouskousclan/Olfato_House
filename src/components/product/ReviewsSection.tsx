'use client'

import { Star, ThumbsUp, Camera } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function ReviewsSection() {
    return (
        <div className="py-16 border-t border-gray-100">
            <div className="max-w-4xl mx-auto px-6">

                <h2 className="font-serif text-3xl text-luxury-black text-center mb-12">Avis Clients</h2>

                <div className="grid md:grid-cols-[300px_1fr] gap-12 mb-16">
                    {/* Summary */}
                    <div className="bg-[#fafafa] p-6 rounded-sm h-fit">
                        <div className="text-center mb-6">
                            <div className="text-5xl font-serif text-luxury-black mb-2">4.9</div>
                            <div className="flex justify-center gap-1 text-luxury-gold mb-2">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-sm text-gray-500">Basé sur 124 avis</p>
                        </div>

                        <div className="space-y-3 mb-6">
                            {[5, 4, 3, 2, 1].map(stars => (
                                <div key={stars} className="flex items-center gap-2 text-xs">
                                    <span className="w-3">{stars}</span>
                                    <Star size={10} className="text-gray-400" />
                                    <Progress value={stars === 5 ? 85 : stars === 4 ? 10 : 5} className="h-1.5" />
                                </div>
                            ))}
                        </div>

                        <Button variant="outline" className="w-full">Écrire un avis</Button>
                    </div>

                    {/* Review List */}
                    <div className="space-y-8">
                        {/* Mock Review 1 */}
                        <div className="border-b border-gray-100 pb-8">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarFallback>JD</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-bold text-sm text-gray-900">Sarah B.</p>
                                        <div className="flex text-luxury-gold text-[10px]">
                                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={10} fill="currentColor" />)}
                                        </div>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400">Il y a 2 jours</span>
                            </div>
                            <p className="text-gray-600 text-sm mb-4">
                                "Absolument magnifique. La tenue est incroyable (plus de 8h sur ma peau). Le packaging est digne des grandes maisons de luxe. Je recommande vivement pour les amateurs de oud."
                            </p>

                            {/* Photo Attachment Mock */}
                            <div className="flex gap-2 mb-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-md"></div>
                            </div>

                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="font-medium text-green-600 flex items-center gap-1">
                                    <span className="bg-green-600 w-1.5 h-1.5 rounded-full"></span>
                                    Achat Vérifié
                                </span>
                                <button className="flex items-center gap-1 hover:text-luxury-black">
                                    <ThumbsUp size={12} /> Utile (12)
                                </button>
                            </div>
                        </div>

                        {/* Mock Review 2 */}
                        <div className="border-b border-gray-100 pb-8">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarFallback>MA</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-bold text-sm text-gray-900">Mehdi A.</p>
                                        <div className="flex text-luxury-gold text-[10px]">
                                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={10} fill="currentColor" />)}
                                        </div>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400">Il y a 1 semaine</span>
                            </div>
                            <p className="text-gray-600 text-sm mb-4">
                                "Service client au top. Livraison rapide à Casa. Le parfum est exactement comme décrit, puissant et élégant."
                            </p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="font-medium text-green-600 flex items-center gap-1">
                                    <span className="bg-green-600 w-1.5 h-1.5 rounded-full"></span>
                                    Achat Vérifié
                                </span>
                                <button className="flex items-center gap-1 hover:text-luxury-black">
                                    <ThumbsUp size={12} /> Utile (8)
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}
