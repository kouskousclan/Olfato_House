export function Footer() {
    return (
        <footer className="bg-luxury-black dark:bg-luxury-dark-surface text-luxury-white py-20 border-t border-luxury-gold/10 mt-auto transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="font-serif text-4xl mb-10 tracking-widest text-luxury-gold dark:text-luxury-gold">OlfatO</h2>

                <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-12 mb-12 text-xs uppercase tracking-[0.2em] text-luxury-white/60 dark:text-gray-400">
                    <a href="#" className="hover:text-luxury-gold dark:hover:text-luxury-gold transition-colors duration-300">Notre Maison</a>
                    <a href="#" className="hover:text-luxury-gold dark:hover:text-luxury-gold transition-colors duration-300">Collections</a>
                    <a href="#" className="hover:text-luxury-gold dark:hover:text-luxury-gold transition-colors duration-300">Boutiques</a>
                    <a href="#" className="hover:text-luxury-gold dark:hover:text-luxury-gold transition-colors duration-300">Contact</a>
                </div>

                <p className="text-luxury-white/20 dark:text-gray-600 text-[10px] font-light tracking-wider uppercase">
                    &copy; {new Date().getFullYear()} OlfatO Parfumerie. L'élégance intemporelle.
                </p>
            </div>
        </footer>
    );
}
