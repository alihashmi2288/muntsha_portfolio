"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/JVT-VILLA/LIVINGROOM/DSC03703.JPG"
                    alt="Luxury Living Room Design"
                    fill
                    className="object-cover"
                    priority
                    quality={90}
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/40" /> {/* Overlay for text readability */}
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center"
                >
                    <span className="text-sm md:text-base tracking-[0.3em] uppercase mb-4 text-gold-200">
                        Interior Design Portfolio
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium tracking-tight mb-6 leading-tight">
                        Muntsha <br />
                        <span className="italic text-gold-300">Design</span>
                    </h1>
                    <p className="max-w-xl mx-auto text-lg md:text-xl text-zinc-200 font-light leading-relaxed mb-10">
                        Where luxury becomes an atmosphere. Curating spaces of modern
                        elegance, timeless comfort, and refined taste.
                    </p>

                    <motion.a
                        href="#projects"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-white text-dark-900 font-medium text-sm tracking-widest uppercase hover:bg-gold-50 transition-colors"
                    >
                        View Projects
                    </motion.a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <span className="text-xs tracking-widest uppercase">Scroll</span>
            </motion.div>
        </section>
    );
}
