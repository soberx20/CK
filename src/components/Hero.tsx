"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
            {/* Dynamic Background Splashes */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/5 left-10 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
                <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-left py-20"
                >
                    <span className="inline-block px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full mb-6 shadow-lg">
                        Hand-Painted in Pakistan
                    </span>
                    <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter mb-6 leading-[0.9]">
                        OUR CANVAS <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-500">
                            ON YOUR FEET.
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed font-medium">
                        Standard sneakers are boring. We turn them into walking masterpieces.
                        Designed by students, for those who dare to stand out.
                    </p>
                    <div className="flex gap-4">
                        <a
                            href="#collection"
                            className="bg-black text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-xl"
                        >
                            Shop Collection
                        </a>
                        <a
                            href="#design-lab"
                            className="px-8 py-4 rounded-xl font-bold border-2 border-black hover:bg-black hover:text-white transition-all shadow-md hover:shadow-xl"
                        >
                            Create Custom
                        </a>
                    </div>
                </motion.div>

                {/* Floating Sneaker Visuals */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="relative h-[500px] w-full hidden md:block"
                >
                    {/* Main Shoe */}
                    <motion.img
                        src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop"
                        alt="Custom Painted Sneaker"
                        className="absolute top-1/2 left-1/2 w-[550px] h-auto object-cover rounded-[3rem] shadow-2xl z-20 border-4 border-white"
                        style={{ x: "-50%", y: "-50%", rotate: "-15deg" }}
                        animate={{
                            y: ["-50%", "-60%", "-50%"],
                            rotate: ["-15deg", "-10deg", "-15deg"]
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 6,
                            ease: "easeInOut"
                        }}
                    />

                    {/* Secondary Floating Elements */}
                    <motion.div
                        className="absolute top-0 right-20 w-32 h-32 bg-yellow-300 rounded-full z-10 opacity-80 blur-xl"
                        animate={{ y: [0, 30, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute bottom-20 left-20 w-24 h-24 bg-cyan-400 rounded-full z-10 opacity-80 blur-xl"
                        animate={{ y: [0, -30, 0] }}
                        transition={{ duration: 5, repeat: Infinity }}
                    />
                </motion.div>
            </div>
        </section>
    );
}
