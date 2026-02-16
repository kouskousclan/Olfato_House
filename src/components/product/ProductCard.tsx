import Image from "next/image";
import { Perfume } from "@/data/perfumes";

interface ProductCardProps {
    perfume: Perfume;
}

export function ProductCard({ perfume }: ProductCardProps) {
    return (
        <div className="group relative">
            <div className="aspect-[3/4] w-full relative overflow-hidden bg-[#f5f5f5] mb-6">
                <Image
                    src={perfume.image_url || "https://placehold.co/600x800"} // Fallback image
                    alt={perfume["Nom du Parfum"]}
                    fill
                    className="object-cover opacity-90 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Quick Add Button */}
                <button className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-4 group-hover:translate-y-0 bg-luxury-white text-luxury-black border border-luxury-white hover:border-luxury-gold px-8 py-3 text-xs uppercase tracking-widest shadow-xl transition-all duration-500 opacity-0 group-hover:opacity-100 hover:bg-luxury-gold hover:text-white">
                    Add to Cart
                </button>

                {/* Category Badge */}
                <span className="absolute top-4 left-4 bg-luxury-white/80 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-widest text-luxury-black/70">
                    {perfume.Genre}
                </span>
            </div>

            <div className="text-center px-4">
                <h3 className="text-luxury-gold text-xs uppercase tracking-[0.2em] mb-2">{perfume.Inspiration}</h3>
                <h2 className="text-luxury-black font-serif text-2xl mb-2 group-hover:text-luxury-gold transition-colors duration-300">{perfume["Nom du Parfum"]}</h2>
                <p className="text-luxury-black/60 font-light text-sm tracking-wide">${perfume.price}</p>
                {/* Optional: Show SKU if needed, mostly internal though */}
                {/* <p className="text-[10px] text-gray-400 mt-2">{perfume.SKU}</p> */}
            </div>
        </div>
    );
}
