export function Footer() {
    return (
        <footer id="footer" className="bg-dark-900 text-white py-16">
            <div className="container mx-auto px-6 flex flex-col items-center text-center">
                <h2 className="text-3xl font-display mb-8">Muntsha Design</h2>
                <div className="flex flex-col md:flex-row gap-8 mb-12 text-zinc-400 font-light">
                    
                    <p>phone number : 0300-1234567</p>
                    <a href="mailto:muntshaghayyour@gmail.com" className="hover:text-gold-400 transition-colors">Email</a>
                </div>
                <p className="text-sm text-zinc-600">
                    © {new Date().getFullYear()} Muntsha Interior Design. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
