"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

interface Project {
    id: string;
    category: string;
    image: string;
    title: string;
}

const projects: Project[] = [
    {
        id: "living",
        category: "Living Room",
        image: "/JVT-VILLA/LIVINGROOM/DSC03703.JPG",
        title: "Modern Solace",
    },
    {
        id: "dining",
        category: "Dining Room",
        image: "/JVT-VILLA/DININGROOM/DSC03692.jpg",
        title: "Gathering Space",
    },
    {
        id: "bedroom",
        category: "Bedroom",
        image: "/JVT-VILLA/BEDROOMS/DSC03723.JPG",
        title: "Serene Retreat",
    },
    {
        id: "entrance",
        category: "Entrance",
        image: "/JVT-VILLA/ENTERANCE/DSC03695.JPG",
        title: "Grand Entryway",
    },
    {
        id: "kitchen",
        category: "Kitchen",
        image: "/JVT-VILLA/KITCHEN/kitchenfinal.JPG",
        title: "Culinary Haven",
    },
    {
        id: "washroom",
        category: "Washroom",
        image: "/JVT-VILLA/WASHROOMS/DSC03735.JPG",
        title: "Spa & Wellness",
    },
];

export function ProjectGallery() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <section id="projects" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="mb-16 text-center">
                    <span className="text-gold-600 tracking-widest uppercase text-sm font-medium">Portfolio</span>
                    <h2 className="text-4xl md:text-5xl font-display mt-4 text-dark-900">Selected Works</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group cursor-pointer"
                            onClick={() => setSelectedProject(project)}
                        >
                            <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full">
                                        <ZoomIn className="text-white" size={24} />
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4 text-center">
                                <h3 className="text-xl font-display text-dark-900">{project.title}</h3>
                                <p className="text-sm text-gold-600 uppercase tracking-wider mt-1">{project.category}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 md:p-8"
                        onClick={() => setSelectedProject(null)}
                    >
                        <button
                            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
                            onClick={() => setSelectedProject(null)}
                        >
                            <X size={32} />
                        </button>
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-5xl h-[80vh] md:h-[90vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={selectedProject.image}
                                alt={selectedProject.title}
                                fill
                                className="object-contain"
                            />
                            <div className="absolute bottom-4 left-0 right-0 text-center text-white/80 pointer-events-none">
                                <h3 className="text-2xl font-display">{selectedProject.title}</h3>
                                <p className="text-sm font-light uppercase tracking-widest">{selectedProject.category}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
