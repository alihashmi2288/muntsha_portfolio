"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#footer" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
                scrolled
                    ? "bg-white/90 backdrop-blur-md shadow-sm py-4 dark:bg-black/90"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link
                    href="/"
                    className={cn(
                        "text-2xl font-display font-semibold tracking-wide transition-colors",
                        scrolled ? "text-dark-900 dark:text-white" : "text-white"
                    )}
                >
                    MUNTSHA
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium uppercase tracking-widest hover:text-gold-500 transition-colors",
                                scrolled ? "text-dark-800 dark:text-zinc-300" : "text-white/90"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="#footer"
                        className={cn(
                            "px-6 py-2 rounded-full border text-sm font-medium uppercase tracking-wider transition-all",
                            scrolled
                                ? "border-dark-900 text-dark-900 hover:bg-dark-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
                                : "border-white text-white hover:bg-white hover:text-black"
                        )}
                    >
                        Inquire
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={cn(
                        "md:hidden p-2",
                        scrolled ? "text-dark-900 dark:text-white" : "text-white"
                    )}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-white dark:bg-black shadow-lg py-8 px-6 flex flex-col space-y-6 md:hidden animate-fade-in border-t border-zinc-100 dark:border-zinc-800">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg font-display text-dark-900 dark:text-white hover:text-gold-500"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
}
