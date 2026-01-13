"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

export function VideoShowcase() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const audioRef = useRef<HTMLAudioElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMuted, setIsMuted] = useState(true);
    const [hasInteracted, setHasInteracted] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

    useEffect(() => {
        // Auto-play when in view logic.
        // We rely on 'autoplay muted' for the video.
        if (videoRef.current) {
            videoRef.current.play().catch(() => {
                // Autoplay prevented
            });
        }
    }, []);

    const toggleMute = () => {
        setHasInteracted(true);
        if (videoRef.current && audioRef.current) {
            const newMutedState = !videoRef.current.muted;

            // Toggle Video Mute
            videoRef.current.muted = newMutedState;
            setIsMuted(newMutedState);

            // Toggle Audio Track
            if (!newMutedState) {
                // Unmuting: Play music
                audioRef.current.volume = 0.5; // Set volume to 50%
                audioRef.current.play().catch((err) => console.error("Audio play failed:", err));
            } else {
                // Muting: Pause music
                audioRef.current.pause();
            }
        }
    };

    return (
        <section ref={containerRef} className="relative w-full h-[60vh] md:h-[80vh] bg-black overflow-hidden flex items-center justify-center my-0">
            {/* Background Audio Track */}
            <audio ref={audioRef} src="/music.mp3" loop />

            {/* Parallax Video Container */}
            <motion.div
                style={{ y, opacity }}
                className="absolute inset-0 w-full h-[120%] -top-[10%]"
            >
                <video
                    ref={videoRef}
                    src="/JVT-VILLA/FULL OVERVIEW/project-overview.mp4"
                    className="w-full h-full object-cover opacity-90"
                    playsInline
                    autoPlay
                    muted
                    loop
                />
                <div className="absolute inset-0 bg-black/20" />
            </motion.div>

            {/* Content Overlay */}
            <div className="relative z-10 container mx-auto px-6 h-full flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <span className="text-gold-400 tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4 block drop-shadow-md">
                        Cinematic Tour
                    </span>
                    <h2 className="text-4xl md:text-6xl font-display text-white mb-8 drop-shadow-lg">
                        Experience the <span className="italic text-gold-200">Atmosphere</span>
                    </h2>

                    <button
                        onClick={toggleMute}
                        className={cn(
                            "group flex items-center gap-3 px-6 py-3 rounded-full border border-white/30 bg-black/30 backdrop-blur-md hover:bg-white/10 transition-all duration-300 cursor-pointer",
                            hasInteracted ? "bg-black/50" : "animate-pulse border-white/60"
                        )}
                    >
                        {isMuted ? (
                            <>
                                <VolumeX className="text-white" size={20} />
                                <span className="text-white text-sm tracking-widest uppercase">Unmute & Play Music</span>
                            </>
                        ) : (
                            <>
                                <Volume2 className="text-white" size={20} />
                                <span className="text-white text-sm tracking-widest uppercase">Sound On</span>
                            </>
                        )}
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
