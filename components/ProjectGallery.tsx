"use client";

import Image from "next/image";
import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight, Play } from "lucide-react";

interface Project {
    id: string;
    category: string;
    coverImage: string;
    gallery: string[];
    title: string;
}

const projects: Project[] = [
    {
        id: "living",
        category: "Living Room",
        coverImage: "/JVT-VILLA/LIVINGROOM/DSC03703.JPG",
        gallery: [
            "/JVT-VILLA/LIVINGROOM/DSC03703.JPG",
            "/JVT-VILLA/LIVINGROOM/WhatsApp Image 2026-01-13 at 5.51.11 PM.jpeg"
        ],
        title: "Modern Solace",
    },
    {
        id: "dining",
        category: "Dining Room",
        coverImage: "/JVT-VILLA/DININGROOM/DSC03692.jpg",
        gallery: [
            "/JVT-VILLA/DININGROOM/DSC03692.jpg",
            "/JVT-VILLA/DININGROOM/DSC03700.JPG",
            "/JVT-VILLA/DININGROOM/DSC03703.JPG"
        ],
        title: "Gathering Space",
    },
    {
        id: "bedroom",
        category: "Bedroom",
        coverImage: "/JVT-VILLA/BEDROOMS/DSC03723.JPG",
        gallery: [
            "/JVT-VILLA/BEDROOMS/DSC03723.JPG",
            "/JVT-VILLA/BEDROOMS/DSC03726.JPG",
            "/JVT-VILLA/BEDROOMS/DSC03740.JPG"
        ],
        title: "Serene Retreat",
    },
    {
        id: "garden",
        category: "Garden & Outdoors",
        coverImage: "/JVT-VILLA/GARDEN/garden.mp4",
        gallery: [
            "/JVT-VILLA/GARDEN/garden.mp4"
        ],
        title: "Nature's Harmony",
    },
    {
        id: "entrance",
        category: "Entrance",
        coverImage: "/JVT-VILLA/ENTERANCE/DSC03695.JPG",
        gallery: [
            "/JVT-VILLA/ENTERANCE/DSC03695.JPG",
            "/JVT-VILLA/ENTERANCE/DSC03716.JPG",
        ],
        title: "Grand Entryway",
    },
    {
        id: "kitchen",
        category: "Kitchen",
        coverImage: "/JVT-VILLA/KITCHEN/kitchenfinal.JPG",
        gallery: [
            "/JVT-VILLA/KITCHEN/kitchenfinal.JPG",
            "/JVT-VILLA/KITCHEN/DSC03781.JPG",
            "/JVT-VILLA/KITCHEN/linkedin cover.jpg"
        ],
        title: "Culinary Haven",
    },
    {
        id: "washroom",
        category: "Washroom",
        coverImage: "/JVT-VILLA/WASHROOMS/DSC03735.JPG",
        gallery: [
            "/JVT-VILLA/WASHROOMS/DSC03735.JPG",
            "/JVT-VILLA/WASHROOMS/DSC03738.JPG",
            "/JVT-VILLA/WASHROOMS/DSC03748.JPG"
        ],
        title: "Spa & Wellness",
    },
    {
        id: "pool",
        category: "Pool & Outdoor Living",
        coverImage: "/JVT-VILLA/POOL/DSC03674.JPG",
        gallery: [
            "/JVT-VILLA/POOL/DSC03674.JPG",
            "/JVT-VILLA/POOL/DSC03676.JPG",
            "/JVT-VILLA/POOL/DSC03680.JPG"
        ],
        title: "Oasis Retreat",
    },
    {
        id: "staircase",
        category: "Staircase",
        coverImage: "/JVT-VILLA/STAIR CASE/DSC03721.JPG",
        gallery: [
            "/JVT-VILLA/STAIR CASE/DSC03721.JPG",
            "/JVT-VILLA/STAIR CASE/DSC03719.JPG"
        ],
        title: "Sculptural Ascent",
    },
];

function GalleryVideo({ src }: { src: string }) {
    const [shouldLoad, setShouldLoad] = useState(false);
    const ref = useCallback((node: HTMLDivElement) => {
        if (!node) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setShouldLoad(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "200px" }
        );
        observer.observe(node);
    }, []);

    return (
        <div ref={ref} className="w-full h-full relative">
            {shouldLoad ? (
                <>
                    <video
                        src={src}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        muted
                        loop
                        playsInline
                        autoPlay
                    />
                    <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity">
                        <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                            <Play className="text-white fill-white" size={20} />
                        </div>
                    </div>
                </>
            ) : (
                <div className="w-full h-full bg-zinc-200 animate-pulse" />
            )}
        </div>
    );
}

export function ProjectGallery() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const openProject = (project: Project) => {
        setSelectedProject(project);
        setCurrentImageIndex(0);
    };

    const closeProject = () => {
        setSelectedProject(null);
        setCurrentImageIndex(0);
    };

    const nextImage = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (!selectedProject) return;
        setCurrentImageIndex((prev) =>
            prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
        );
    }, [selectedProject]);

    const prevImage = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (!selectedProject) return;
        setCurrentImageIndex((prev) =>
            prev === 0 ? selectedProject.gallery.length - 1 : prev - 1
        );
    }, [selectedProject]);

    // Keyboard navigation
    useEffect(() => {
        if (!selectedProject) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") nextImage();
            if (e.key === "ArrowLeft") prevImage();
            if (e.key === "Escape") closeProject();
            if (e.key === " ") nextImage();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedProject, nextImage, prevImage, closeProject]);

    const isVideo = (url: string) => url.toLowerCase().endsWith(".mp4");

    return (
        <section id="projects" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="mb-16 text-center">
                    <span className="text-gold-600 tracking-widest uppercase text-sm font-medium">Portfolio</span>
                    <h2 className="text-4xl md:text-5xl font-display mt-4 text-dark-900">Selected Works</h2>
                    <p className="max-w-3xl mx-auto mt-6 text-gray-600 leading-relaxed text-lg">
                        The villa I designed in JVT District 8 is a fully upgraded, contemporary home that reflects both refined aesthetics and thoughtful functionality. Spanning 660 square meters with a generous 7104.18‑square‑foot plot, the residence offers expansive living anchored by five elegant bedrooms and six well-appointed bathrooms. The interior has been elevated through meticulous detailing, while the outdoor spaces feature a dedicated barbecue area and a serene private pool that enhance the villa’s lifestyle appeal. This project represents a meaningful milestone for me, shaped and strengthened through the professional guidance of experienced mentors who supported the design journey.
                    </p>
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
                            onClick={() => openProject(project)}
                        >
                            <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
                                {isVideo(project.coverImage) ? (
                                    <GalleryVideo src={project.coverImage} />
                                ) : (
                                    <Image
                                        src={project.coverImage}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                )}

                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                    {!isVideo(project.coverImage) && (
                                        <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full">
                                            <ZoomIn className="text-white" size={24} />
                                        </div>
                                    )}
                                </div>

                                {/* Count badge */}
                                {project.gallery.length > 1 && !isVideo(project.coverImage) && (
                                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity font-medium tracking-wide">
                                        {project.gallery.length} Items
                                    </div>
                                )}
                            </div>
                            <div className="mt-4 text-center">
                                <h3 className="text-xl font-display text-dark-900">{project.title}</h3>
                                <p className="text-sm text-yellow-700 uppercase tracking-wider mt-1 font-medium">{project.category}</p>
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
                        className="fixed inset-0 z-[100] bg-black/98 flex items-center justify-center"
                        onClick={closeProject}
                    >
                        {/* Close Button */}
                        <button
                            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-[110] p-2 hover:bg-white/10 rounded-full"
                            onClick={closeProject}
                            aria-label="Close gallery"
                        >
                            <X size={32} />
                        </button>

                        {/* Navigation Buttons */}
                        {selectedProject.gallery.length > 1 && (
                            <>
                                <button
                                    className="absolute left-2 md:left-8 text-white/50 hover:text-white hover:bg-white/10 p-3 rounded-full transition-all z-[110]"
                                    onClick={prevImage}
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft size={40} className="md:w-12 md:h-12" />
                                </button>
                                <button
                                    className="absolute right-2 md:right-8 text-white/50 hover:text-white hover:bg-white/10 p-3 rounded-full transition-all z-[110]"
                                    onClick={nextImage}
                                    aria-label="Next image"
                                >
                                    <ChevronRight size={40} className="md:w-12 md:h-12" />
                                </button>
                            </>
                        )}

                        {/* Main Content Container */}
                        <div
                            className="relative w-full h-[85vh] max-w-7xl px-4 md:px-20 flex items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentImageIndex}
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="relative w-full h-full flex items-center justify-center"
                                >
                                    {isVideo(selectedProject.gallery[currentImageIndex]) ? (
                                        <video
                                            src={selectedProject.gallery[currentImageIndex]}
                                            className="w-full h-full object-contain max-h-[85vh] focus:outline-none"
                                            controls
                                            autoPlay
                                            playsInline
                                        />
                                    ) : (
                                        <Image
                                            src={selectedProject.gallery[currentImageIndex]}
                                            alt={`${selectedProject.title} - View ${currentImageIndex + 1}`}
                                            fill
                                            className="object-contain"
                                            priority
                                            quality={95}
                                            sizes="90vw"
                                        />
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Footer Info */}
                        {/* Footer Info with Gradient */}
                        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none z-[105]" />
                        <div className="absolute bottom-12 left-0 right-0 text-center text-white pointer-events-none z-[110] px-4 pb-4">
                            <h3 className="text-3xl font-display tracking-tight text-white/95 drop-shadow-md">{selectedProject.title}</h3>
                            <p className="text-sm font-light uppercase tracking-widest text-gold-400 mt-2 drop-shadow-sm">{selectedProject.category}</p>
                            {selectedProject.gallery.length > 1 && (
                                <div className="mt-3 text-xs text-white/50 tracking-widest font-mono">
                                    {currentImageIndex + 1} / {selectedProject.gallery.length}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
