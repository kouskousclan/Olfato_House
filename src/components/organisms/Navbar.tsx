'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { User, Menu, X, Moon, Sun } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '@/contexts/ThemeContext'
import { Button } from '@/components/atoms/Button'

export function Navbar() {
    const { theme, toggleTheme } = useTheme()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setMobileMenuOpen(false)
            }
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
    }, [mobileMenuOpen])

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-luxury-white/95 dark:bg-luxury-dark-bg/95 backdrop-blur-md shadow-sm'
                    : 'bg-luxury-white dark:bg-luxury-dark-bg'
                    }`}
                role="navigation"
                aria-label="Navigation principale"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link
                            href="/"
                            className="font-serif text-2xl md:text-3xl text-luxury-black dark:text-luxury-white hover:text-luxury-gold transition-colors duration-300"
                            aria-label="OlfatO House - Accueil"
                        >
                            OlfatO
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8">
                            <Link
                                href="/#collection"
                                className="text-sm uppercase tracking-widest hover:text-luxury-gold transition-colors duration-300"
                            >
                                Collection
                            </Link>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={toggleTheme}
                                className="text-luxury-black dark:text-luxury-white hover:text-luxury-gold"
                                aria-label={theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'}
                            >
                                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            </Button>
                            <Link
                                href="/admin"
                                className="text-sm uppercase tracking-widest hover:text-luxury-gold transition-colors duration-300 flex items-center gap-2"
                                aria-label="Espace administrateur"
                            >
                                <User size={18} />
                                Admin
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden text-luxury-black hover:text-luxury-gold"
                            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-menu"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
                            aria-hidden="true"
                        />

                        {/* Menu Panel */}
                        <motion.div
                            id="mobile-menu"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-20 right-0 bottom-0 w-64 bg-luxury-white dark:bg-luxury-dark-surface shadow-2xl z-50 md:hidden border-l border-gray-100 dark:border-gray-800"
                            role="dialog"
                            aria-label="Menu mobile"
                        >
                            <nav className="flex flex-col p-6 gap-6" role="menu">
                                <Link
                                    href="/#collection"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-lg uppercase tracking-wider hover:text-luxury-gold transition-colors py-3 border-b border-gray-100 dark:border-gray-800"
                                    role="menuitem"
                                >
                                    Collection
                                </Link>
                                <button
                                    onClick={toggleTheme}
                                    className="text-lg uppercase tracking-wider hover:text-luxury-gold transition-colors py-3 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3 w-full text-left"
                                    role="menuitem"
                                >
                                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                                    {theme === 'dark' ? 'Mode Clair' : 'Mode Sombre'}
                                </button>
                                <Link
                                    href="/admin"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-lg uppercase tracking-wider hover:text-luxury-gold transition-colors py-3 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3"
                                    role="menuitem"
                                >
                                    <User size={20} />
                                    Admin
                                </Link>
                            </nav>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}
