'use client'

import { useState } from 'react'
import { Share2, Facebook, Twitter, Link as LinkIcon, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface ShareButtonsProps {
    url: string
    title: string
    description?: string
}

export function ShareButtons({ url, title, description }: ShareButtonsProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [copied, setCopied] = useState(false)

    const shareUrl = typeof window !== 'undefined' ? window.location.origin + url : url

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(shareUrl)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            console.error('Failed to copy:', err)
        }
    }

    const shareOnFacebook = () => {
        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
        window.open(facebookUrl, '_blank', 'width=600,height=400')
    }

    const shareOnTwitter = () => {
        const text = `${title}${description ? ' - ' + description : ''}`
        const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`
        window.open(twitterUrl, '_blank', 'width=600,height=400')
    }

    return (
        <div className="relative">
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Partager"
            >
                <Share2 size={18} />
                <span className="text-sm font-medium">Partager</span>
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full mt-2 right-0 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-2 z-50 min-w-[200px]"
                    >
                        <button
                            onClick={shareOnFacebook}
                            className="flex items-center gap-3 w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors"
                        >
                            <Facebook size={18} className="text-blue-600" />
                            <span className="text-sm">Facebook</span>
                        </button>

                        <button
                            onClick={shareOnTwitter}
                            className="flex items-center gap-3 w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors"
                        >
                            <Twitter size={18} className="text-sky-500" />
                            <span className="text-sm">Twitter</span>
                        </button>

                        <button
                            onClick={handleCopyLink}
                            className="flex items-center gap-3 w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors"
                        >
                            {copied ? (
                                <>
                                    <Check size={18} className="text-green-600" />
                                    <span className="text-sm text-green-600">Lien copié !</span>
                                </>
                            ) : (
                                <>
                                    <LinkIcon size={18} className="text-gray-600" />
                                    <span className="text-sm">Copier le lien</span>
                                </>
                            )}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
