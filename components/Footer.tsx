export function Footer() {
    return (
        <footer id="footer" className="bg-dark-900 text-white py-16">
            <div className="container mx-auto px-6 flex flex-col items-center text-center">
                <h2 className="text-3xl font-display mb-8">Muntsha Design</h2>
                <div className="flex flex-col items-center gap-4 mb-12 text-zinc-400 font-light tracking-wide">
                    <p className="flex items-center gap-2">
                        <span className="text-gold-600 uppercase text-xs font-medium tracking-widest">Phone</span>
                        <a href="tel:+971553447303" className="hover:text-white transition-colors">+971 55 344 7303</a>
                    </p>
                    <p className="flex items-center gap-2">
                        <span className="text-gold-600 uppercase text-xs font-medium tracking-widest">Email</span>
                        <a href="mailto:muntshaghayyour@gmail.com" className="hover:text-white transition-colors">muntshaghayyour@gmail.com</a>
                    </p>
                </div>
                <p className="text-sm text-zinc-600">
                    © {new Date().getFullYear()} Muntsha Interior Design. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
