"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const { toggleCart, items } = useCart();
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled
                    ? "bg-white/80 backdrop-blur-lg border-b border-gray-100 py-4 shadow-sm"
                    : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">

                    {/* Logo */}
                    <Link href="/" className="group relative">
                        <span className="text-2xl md:text-3xl font-black tracking-tighter uppercase italic relative z-10">
                            Custom Kicks
                        </span>
                        <span className="absolute -bottom-1 left-0 w-0 h-2 bg-[rgb(var(--accent))] transition-all group-hover:w-full opacity-50 -rotate-1"></span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="#collection" className="text-sm font-bold hover:text-[rgb(var(--accent))] transition-colors">
                            Collection
                        </Link>
                        <Link href="#design-lab" className="text-sm font-bold hover:text-[rgb(var(--accent))] transition-colors">
                            Design Lab
                        </Link>
                        <Link href="#team" className="text-sm font-bold hover:text-[rgb(var(--accent))] transition-colors">
                            Team
                        </Link>

                        <button
                            onClick={toggleCart}
                            className="relative p-3 bg-gray-100 hover:bg-black hover:text-white rounded-full transition-all duration-300 group"
                        >
                            <ShoppingBag size={20} className="group-hover:scale-110 transition-transform" />
                            {itemCount > 0 && (
                                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-[rgb(var(--accent))] rounded-full ring-2 ring-white">
                                    {itemCount}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="md:hidden flex items-center gap-4">
                        <button
                            onClick={toggleCart}
                            className="relative p-2"
                        >
                            <ShoppingBag size={24} />
                            {itemCount > 0 && (
                                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-[rgb(var(--accent))] rounded-full">
                                    {itemCount}
                                </span>
                            )}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-gray-800"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-4">
                            <Link href="#collection" onClick={() => setIsOpen(false)} className="block text-lg font-bold">Collection</Link>
                            <Link href="#design-lab" onClick={() => setIsOpen(false)} className="block text-lg font-bold">Design Lab</Link>
                            <Link href="#team" onClick={() => setIsOpen(false)} className="block text-lg font-bold">Team</Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
