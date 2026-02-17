import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] text-white px-6">
            <h1 className="font-serif text-9xl text-luxury-gold opacity-20 mb-4 select-none">404</h1>
            <h2 className="font-serif text-3xl mb-6 text-center">Essence Introuvable</h2>
            <p className="text-gray-400 text-center max-w-md mb-12 font-light leading-relaxed">
                Le parfum que vous recherchez semble s'être évaporé. Il a peut-être été reformulé ou retiré de notre collection.
            </p>

            <Link
                href="/"
                className="flex items-center gap-3 px-8 py-3 border border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-black transition-all uppercase tracking-widest text-xs font-bold"
            >
                <ArrowLeft size={16} />
                <span>Retour au Catalogue</span>
            </Link>
        </div>
    )
}
