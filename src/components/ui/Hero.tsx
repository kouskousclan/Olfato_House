export function Hero() {
    return (
        <div className="relative h-[80vh] w-full flex items-center justify-center bg-luxury-black overflow-hidden">
            {/* Abstract Background Element */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-luxury-gold via-luxury-black to-luxury-black"></div>

            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl text-luxury-white mb-8 tracking-tight">
                    L'Essence <br /> du <span className="text-luxury-gold italic">Luxe</span>
                </h1>
                <p className="text-luxury-white/70 text-lg md:text-xl font-light tracking-widest mb-12 max-w-2xl mx-auto uppercase">
                    Une symphonie de notes rares et précieuses.
                </p>
                <button className="group bg-transparent border border-luxury-gold/50 text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black px-10 py-4 uppercase tracking-[0.2em] text-xs font-bold transition-all duration-500 ease-out">
                    Découvrir
                </button>
            </div>
        </div>
    );
}
