import Link from 'next/link';
import { Search, ShoppingBag, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
    return (
        <nav className="fixed top-0 w-full bg-luxury-white/90 backdrop-blur-md z-50 border-b border-luxury-gold/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="font-serif text-3xl font-bold tracking-widest text-luxury-black hover:text-luxury-gold transition-colors duration-300">
                            OlfatO
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:ml-6 md:flex md:space-x-10">
                        {['Homme', 'Femme', 'Unisex', 'Oriental'].map((item) => (
                            <Link
                                key={item}
                                href="#"
                                className="group relative text-luxury-black/60 hover:text-luxury-black text-sm uppercase tracking-widest font-medium transition-colors duration-300"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        ))}
                    </div>

                    {/* Icons */}
                    <div className="flex items-center space-x-6">
                        <button className="text-luxury-black/60 hover:text-luxury-gold transition-colors duration-300">
                            <Search className="h-5 w-5" strokeWidth={1.2} />
                        </button>
                        <button className="text-luxury-black/60 hover:text-luxury-gold transition-colors duration-300">
                            <User className="h-5 w-5" strokeWidth={1.2} />
                        </button>
                        <button className="text-luxury-black/60 hover:text-luxury-gold transition-colors duration-300 relative group">
                            <ShoppingBag className="h-5 w-5" strokeWidth={1.2} />
                            <span className="absolute -top-1 -right-1 h-2 w-2 bg-luxury-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
