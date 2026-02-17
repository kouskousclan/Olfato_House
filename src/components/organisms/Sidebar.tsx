'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, ShoppingBag, Image, Settings, LogOut } from 'lucide-react'
import { signOut } from 'next-auth/react' // Use NextAuth signOut
import { Button } from '@/components/atoms/Button'

const navItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Catalogue', href: '/admin/catalogue', icon: ShoppingBag },
    { name: 'Media', href: '/admin/media', icon: Image },
    { name: 'Paramètres', href: '/admin/settings', icon: Settings },
]

export function Sidebar() {
    const pathname = usePathname()

    const handleLogout = async () => {
        await signOut({ callbackUrl: '/login' })
    }

    return (
        <aside className="w-64 bg-white dark:bg-[#0a0a0a] border-r border-gray-200 dark:border-[#1a1a1a] flex flex-col h-screen fixed left-0 top-0 z-50 transition-colors duration-300">
            <div className="p-8 border-b border-gray-200 dark:border-[#1a1a1a]">
                <h1 className="font-serif text-2xl text-luxury-gold tracking-wider">OlfatO<span className="text-gray-400 dark:text-white text-xs block tracking-[0.3em] mt-1 font-sans opacity-50">ADMIN</span></h1>
            </div>

            <nav className="flex-1 px-4 py-8 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-sm transition-all duration-200 group ${isActive
                                ? 'bg-gray-100 dark:bg-[#1a1a1a] text-luxury-gold border-l-2 border-luxury-gold'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1a1a1a] hover:text-luxury-black dark:hover:text-white'
                                }`}
                        >
                            <item.icon size={20} className={isActive ? 'text-luxury-gold' : 'text-gray-400 group-hover:text-luxury-black dark:group-hover:text-white'} />
                            <span className="text-sm uppercase tracking-wide font-medium">{item.name}</span>
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-gray-200 dark:border-[#1a1a1a]">
                <Button
                    variant="ghost"
                    onClick={handleLogout}
                    className="flex items-center justify-start space-x-3 px-4 py-3 w-full text-left text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-transparent transition-colors"
                >
                    <LogOut size={20} />
                    <span className="text-sm uppercase tracking-wide font-medium">Déconnexion</span>
                </Button>
            </div>
        </aside>
    )
}
