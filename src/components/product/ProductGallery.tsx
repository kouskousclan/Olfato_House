'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play, Maximize2 } from 'lucide-react'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

interface ProductGalleryProps {
    images: string[]
    videoUrl?: string
    productName: string
}

export function ProductGallery({ images, videoUrl, productName }: ProductGalleryProps) {
    const [activeindex, setActiveIndex] = useState(0)
    const [isHovering, setIsHovering] = useState(false)

    // Fallback if no images
    const displayImages = images.length > 0 ? images : ['/placeholder-perfume.jpg']

    return (
        <div className="flex flex-col gap-4 h-full">
            {/* Main Stage */}
            <div
                className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-[70vh] bg-[#f8f8f8] overflow-hidden group cursor-zoom-in"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
            >
                <Image
                    src={displayImages[activeindex]}
                    alt={`${productName} - Vue ${activeindex + 1}`}
                    fill
                    className={cn(
                        "object-cover transition-transform duration-700 ease-out will-change-transform",
                        isHovering ? "scale-110" : "scale-100"
                    )}
                    priority
                />

                {/* 3D/Video Badge */}
                {videoUrl && (
                    <div className="absolute top-4 right-4 z-10">
                        <Dialog>
                            <DialogTrigger asChild>
                                <button className="flex items-center gap-2 bg-white/90 backdrop-blur text-xs font-bold uppercase tracking-widest px-3 py-2 rounded-full shadow-sm hover:bg-luxury-gold hover:text-white transition-colors">
                                    <Play size={12} fill="currentColor" />
                                    <span>Vidéo</span>
                                </button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[800px] p-0 overflow-hidden bg-black border-none">
                                <div className="relative aspect-video">
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={videoUrl}
                                        title={`${productName} Video`}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                )}

                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>

            {/* Thumbnails Grid (Masonry-like feel) */}
            <div className="grid grid-cols-4 gap-2 lg:gap-4">
                {displayImages.map((img, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className={cn(
                            "relative aspect-square overflow-hidden bg-[#f8f8f8] transition-all",
                            activeindex === idx ? "ring-2 ring-luxury-gold ring-offset-2" : "opacity-70 hover:opacity-100"
                        )}
                    >
                        <Image
                            src={img}
                            alt={`Thumbnail ${idx + 1}`}
                            fill
                            className="object-cover"
                        />
                    </button>
                ))}
            </div>
        </div>
    )
}
