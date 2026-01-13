"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function AboutSection() {
    return (
        <section id="about" className="py-24 md:py-32 bg-stone-50 overflow-hidden">
            <div className="container mx-auto px-6">
                {/* Intro Text */}
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-display mb-8 text-dark-900"
                    >
                        A World of Modern Luxury — <br />
                        <span className="italic text-gold-600">Designed with Vision</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-zinc-600 leading-relaxed"
                    >
                        Welcome to a home where luxury becomes an atmosphere. Every corner of
                        this space has been shaped with intention: marble floors that flow like
                        sculpture, gold‑lined cabinetry that catches the light, and crystal
                        chandeliers that transform the room into a warm, glowing masterpiece.
                    </motion.p>
                </div>

                {/* Two Column Layout: Image + Personal Story */}
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative h-[600px] w-full"
                    >
                        {/* Using Entrance or a Detail shot here would be good. For now, using Living Room alternate or Bedroom */}
                        {/* Assuming there's a good portrait shot or vertical detail. I'll use a placeholder from JVT for now */}
                        <Image
                            src="/JVT-VILLA/LIVINGROOM/DSC03703.JPG"
                            alt="Interior Detail"
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        />
                        {/* Decorative Frame */}
                        <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold-300 -z-10" />
                    </motion.div>

                    {/* Text Side - About Me */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl font-display text-gold-700 uppercase tracking-widest">About Me</h3>
                        <div className="space-y-6 text-zinc-700 leading-relaxed font-light">
                            <p>
                                I’m <span className="font-medium text-dark-900">Muntsha</span> — a high‑school student with a bold passion for interior design and a commitment to excellence. This luxury home is the result of my vision, discipline, and dedication.
                            </p>
                            <p>
                                With guidance from industry professionals, I took the lead in every stage of the project:
                            </p>
                            <ul className="space-y-4 ml-4 border-l-2 border-gold-200 pl-6">
                                <li>Selection of premium materials that elevate the space.</li>
                                <li>Strategic budget management and planning.</li>
                                <li>Overseeing construction for flawless execution.</li>
                                <li>Curating the aesthetic with a designer’s eye for detail.</li>
                            </ul>
                            <p className="font-display italic text-xl text-dark-800 pt-4">
                                "Design is more than a skill for me — it’s a language."
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
